"""Voix d'une vidéo : ../videos/<dossier>/script.md → voix.mp3 + mots.json (temps de chaque mot).
Texte dit = tout sauf la 1re ligne (# titre), les lignes [entre crochets] (images) et (entre parenthèses) (notes).
ElevenLabs (secret ELEVENLABS_API_KEY du dépôt Video-magasin), puis calage faster-whisper (align.py).
python voix.py 01_coca"""
import os, sys, json, urllib.request, urllib.error
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from align import transcribe, align

# À remplir quand l'utilisateur a choisi sa voix (voir voix_essais/liste.md).
VOIX = {'voice_id': os.environ.get('VOIX_ID') or 'cjVigY5qzO86Huf0OWal', 'public_owner_id': os.environ.get('VOIX_OWNER', ''), 'model_id': 'eleven_v4',
        'stability': 0.5, 'similarity_boost': 0.75, 'speed': 1.08, 'style': 0.15}
H = lambda k: {'xi-api-key': k, 'Content-Type': 'application/json'}

def texte_dit(script):
    l = script.split('\n')[1:]
    return '\n'.join(x for x in l if x.strip() and not x.strip().startswith(('[', '('))).strip()

def tts(texte, out_mp3):
    key = os.environ.get('ELEVENLABS_API_KEY') or sys.exit('ELEVENLABS_API_KEY manquante (secrets GitHub du dépôt Video-magasin).')
    if not VOIX['voice_id']: sys.exit('Aucune voix choisie (VOIX_ID).')
    if VOIX['public_owner_id']:  # voix de la bibliothèque : l'ajouter à « Mes voix » (sans effet si déjà ajoutée)
        try:
            r = urllib.request.Request(f"https://api.elevenlabs.io/v1/voices/add/{VOIX['public_owner_id']}/{VOIX['voice_id']}", data=json.dumps({'new_name': 'Sous le Capot'}).encode(), method='POST', headers=H(key))
            urllib.request.urlopen(r, timeout=60)
        except urllib.error.HTTPError as e: print('ajout bibliothèque :', e.code, e.read().decode()[:200])
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{VOIX['voice_id']}?output_format=mp3_44100_128"
    body = {'text': texte, 'model_id': VOIX['model_id'], 'voice_settings': {k: VOIX[k] for k in ('stability', 'similarity_boost', 'style', 'speed')}}
    req = urllib.request.Request(url, data=json.dumps(body).encode(), method='POST', headers={**H(key), 'Accept': 'audio/mpeg'})
    try:
        with urllib.request.urlopen(req, timeout=300) as r: open(out_mp3, 'wb').write(r.read())
    except urllib.error.HTTPError as e:
        sys.exit(f'ElevenLabs a refusé ({e.code}) : {e.read().decode()[:500]}')

if __name__ == '__main__':
    d = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'videos', sys.argv[1])
    texte = texte_dit(open(os.path.join(d, 'script.md')).read())
    print(len(texte), 'caractères')
    mp3 = os.path.join(d, 'voix.mp3'); tts(texte, mp3); print('voix.mp3 écrite')
    toks, q = align(texte, transcribe(mp3))
    json.dump(toks, open(os.path.join(d, 'mots.json'), 'w'), ensure_ascii=False, indent=0)
    print(f'mots.json : {len(toks)} mots, calage {q:.0%}, fin à {toks[-1]["e"]:.1f} s')
