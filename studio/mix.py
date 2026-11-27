"""Mixage : voix.mp3 + bruitages de montage.json (+ musique de fond si videos/<v>/musique.mp3) → wav.  python mix.py <video> <de> <a> <sortie.wav>"""
import json, os, sys, subprocess, numpy as np
v, de, fin, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
R = 44100; root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); d = os.path.join(root, 'videos', v)
def lit(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(R), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
N = int((fin - de) * R); mix = np.zeros(N, np.float32)
voix = lit(os.path.join(d, 'voix.mp3'))[int(de * R):][:N]; mix[:len(voix)] += voix
M = json.load(open(os.path.join(d, 'montage.json'))); cache = {}
for s in M['sons']:
    if not (de <= s['t'] < fin): continue
    x = cache.setdefault(s['f'], lit(os.path.join(root, 'sons', s['f'])))
    i = int((s['t'] - de) * R); x = x[:N - i] * s['v']; mix[i:i + len(x)] += x
mu = os.path.join(d, 'musique.mp3')
if os.path.exists(mu):
    m = lit(mu); m = np.tile(m, N // len(m) + 1)[:N] * 0.10; mix += m
mix /= max(1.0, np.abs(mix).max() / 0.95)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(R), '-ac', '1', '-i', '-', '-ac', '2', out], input=(mix * 32767).astype(np.int16).tobytes(), check=True)
