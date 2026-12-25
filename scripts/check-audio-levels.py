"""Mede os arquivos integrais com o ganho usado pela TV. Requer FFmpeg."""
import argparse, json, re, subprocess
from pathlib import Path
parser = argparse.ArgumentParser()
parser.add_argument('--ffmpeg', default='ffmpeg')
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
settings = json.loads((root / 'config/settings.json').read_text())
levels = {}
for kind, filename in [('music','assets/audio/instrumental.mp3'),('video','assets/video/evangelho-no-lar.mp4')]:
    volume = settings[kind]['volume']
    result = subprocess.run([args.ffmpeg,'-hide_banner','-nostats','-i',str(root / filename),'-vn','-af',f'volume={volume},ebur128=framelog=verbose','-f','null','-'], capture_output=True, text=True, check=True)
    matches = re.findall(r'I:\s*([-\d.]+) LUFS', result.stderr)
    if not matches:
        raise RuntimeError(f'Não foi possível medir {filename}')
    levels[kind] = float(matches[-1])
    print(f'{kind}: {levels[kind]:.1f} LUFS (ganho {volume})')
difference = abs(levels['music'] - levels['video'])
print(f'Diferença: {difference:.1f} LU; limite: 1 LU')
if difference > 1:
    raise SystemExit('ERRO: recalibre os volumes antes da transmissão.')
