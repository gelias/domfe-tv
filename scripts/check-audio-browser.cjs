const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.DOMFE_CHROME ? {executablePath:process.env.DOMFE_CHROME}:{}),args:['--autoplay-policy=no-user-gesture-required']});
 const page=await browser.newPage({viewport:{width:1920,height:1080}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.route('**/config/playlist.json',async route=>{const response=await route.fetch();const p=await response.json();for(const item of p)if(item.type!=='video')item.duration=.15;await route.fulfill({json:p});});
 await page.route('**/config/settings.json',async route=>{const response=await route.fetch();const s=await response.json();s.transitionMs=0;s.music.fadeMs=0;await route.fulfill({json:s});});
 await page.addInitScript(()=>{window.audioChecks={visits:[],ended:false};document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO'){const v=e.target;audioChecks.videoVolume=v.volume;audioChecks.musicPaused=document.querySelector('#backgroundAudio').paused;v.playbackRate=16;v.addEventListener('ended',()=>audioChecks.ended=true,{once:true});}},true);new MutationObserver(()=>{const scene=document.querySelector('.scene.is-active');if(scene&&audioChecks.visits.at(-1)!==scene)audioChecks.visits.push(scene);}).observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});});
 await page.goto(process.env.DOMFE_TEST_URL || 'http://127.0.0.1:8765/');await page.locator('#startButton:enabled').click();
 await page.waitForFunction(()=>document.querySelector('#backgroundAudio').volume===.22);
 await page.waitForFunction(()=>audioChecks.ended,null,{timeout:60000});
 await page.waitForFunction(()=>audioChecks.visits.filter(s=>s.dataset.type==='vinheta').length>=2,null,{timeout:15000});
 const result=await page.evaluate(()=>({videoVolume:audioChecks.videoVolume,musicPaused:audioChecks.musicPaused,ended:audioChecks.ended,scenes:audioChecks.visits.length,musicVolume:document.querySelector('#backgroundAudio').volume,viewport:[innerWidth,innerHeight]}));
 assert.equal(result.videoVolume,.088);assert.equal(result.musicPaused,true);assert.equal(result.musicVolume,.22);assert.deepEqual(errors,[]);console.log(JSON.stringify({result,errors}));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
