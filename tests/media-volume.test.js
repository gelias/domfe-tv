import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {mediaVolume, sceneMediaContext, DEFAULT_VIDEO_VOLUME} from '../src/core/media-volume.js';
import {createVideoScene} from '../src/scenes/video.js';
import {AudioManager} from '../src/core/audio-manager.js';
import {validateConfig} from '../src/core/config-loader.js';
class MediaNode extends EventTarget {
 constructor(tag) { super(); this.children=[]; this.dataset={}; this.log=[]; this.volume=1; }
 append(...nodes) { this.children.push(...nodes); }
 setAttribute() {}
 set src(value) { this.log.push({src:value,volume:this.volume}); }
 pause() { this.paused=true; }
 play() { this.paused=false; return Promise.resolve(); }
 removeAttribute() {}
 load() {}
}
test('ganho chega ao vídeo antes de src e persiste em pausa, mute e retomada', async t=>{
 const original=globalThis.document; globalThis.document={createElement:tag=>new MediaNode(tag)};
 t.after(()=>{globalThis.document=original;});
 let completed=0;
 const context=sceneMediaContext({video:{volume:.071}},{complete:()=>completed++},false);
 const controller=createVideoScene({src:'local.mp4'},context);
 const video=controller.element.children[0].children[0];
 assert.equal(video.volume,.071); assert.equal(video.log[0].volume,.071);
 controller.pause();controller.setMuted(true);await controller.resume();controller.setMuted(false);
 assert.equal(video.volume,.071);assert.equal(video.muted,false);
 video.dispatchEvent(new Event('ended'));assert.equal(completed,1);
 await controller.dispose();video.dispatchEvent(new Event('error'));assert.equal(completed,1);
});
test('configuração antiga não deixa vídeo em 100%',t=>{
 const original=globalThis.document;globalThis.document={createElement:tag=>new MediaNode(tag)};
 t.after(()=>{globalThis.document=original;});
 const controller=createVideoScene({src:'local.mp4'},sceneMediaContext({},{complete(){}},false));
 assert.equal(controller.element.children[0].children[0].volume,DEFAULT_VIDEO_VOLUME);
 controller.dispose();
});
test('trilha retorna ao ganho configurado após o vídeo',async()=>{
 const audio=new MediaNode('audio');const manager=new AudioManager(audio,{volume:.22,fadeMs:0});
 await manager.fadeIn();assert.equal(audio.volume,.22);
 await manager.fadeOutAndPause();assert.equal(audio.volume,0);assert.equal(audio.paused,true);
 await manager.fadeIn();assert.equal(audio.volume,.22);assert.equal(audio.paused,false);
});
test('volumes inválidos impedem iniciar a programação',()=>{
 for(const kind of ['music','video'])for(const value of [-1,1.1,NaN,Infinity,'0.2']){
  assert.throws(()=>validateConfig({[kind]:{volume:value}},[{type:'video',src:'local.mp4'}]),/Volume/);
 }
 assert.equal(mediaVolume({video:{volume:0}},'video'),0);
});
test('aplicação encaminha contexto calibrado à fábrica de cenas',async()=>{
 const app=await readFile(new URL('../src/app.js',import.meta.url),'utf8');
 assert.match(app,/createScene\(item, sceneMediaContext\(settings, context, muted\)\)/);
});

test('ganhos de produção mantêm as mídias medidas a menos de 1 LU de diferença',async()=>{
 const settings=JSON.parse(await readFile(new URL('../config/settings.json',import.meta.url),'utf8'));
 // Medição integral EBU R128 em 28/11/2026; repetir scripts/check-audio-levels.py ao trocar arquivos.
 const musicLufs=-19.0+20*Math.log10(mediaVolume(settings,'music'));
 const videoLufs=-11.3+20*Math.log10(mediaVolume(settings,'video'));
 assert.ok(Math.abs(musicLufs-videoLufs)<=1,`Trilha ${musicLufs} LUFS; vídeo ${videoLufs} LUFS`);
});
