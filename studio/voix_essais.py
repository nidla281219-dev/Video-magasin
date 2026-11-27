"""Échantillons de voix ElevenLabs à écouter → voix_essais/NN_nom.mp3 + voix_essais/liste.md.
1) aperçus gratuits de la bibliothèque (voix d'homme françaises) ; 2) si la clé n'y a pas accès : la phrase d'accroche
lue par des voix connues (coûte ~150 caractères par voix).  python voix_essais.py"""
import os, sys, json, urllib.request, urllib.parse, urllib.error
key = (os.environ.get('ELEVENLABS_API_KEY') or '').strip() or sys.exit('ELEVENLABS_API_KEY manquante (secrets GitHub du dépôt Video-magasin).')
H = {'xi-api-key': key}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'voix_essais'); os.makedirs(out, exist_ok=True)
lignes = ['# Voix ElevenLabs à écouter', '', '| n° | nom | infos | voice_id | public_owner_id |', '|---|---|---|---|---|']
def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=H), timeout=60) as r: return json.loads(r.read())
n = 0
try:
    vus = set()
    for uc in ['narrative_story', 'informative_educational', 'social_media']:
        q = {'page_size': 30, 'language': 'fr', 'gender': 'male', 'sort': 'usage_character_count_1y', 'use_cases': uc}
        k = 0
        for v in get('https://api.elevenlabs.io/v1/shared-voices?' + urllib.parse.urlencode(q)).get('voices', []):
            if v['voice_id'] in vus or not v.get('preview_url') or k >= 3: continue
            vus.add(v['voice_id']); k += 1; n += 1
            nom = ''.join(c for c in v['name'] if c.isalnum())[:20] or 'voix'
            urllib.request.urlretrieve(v['preview_url'], os.path.join(out, f'{n:02d}_{nom}.mp3'))
            lignes.append(f"| {n} | {v['name']} | {uc}, {v.get('accent','')}, {v.get('age','')} | {v['voice_id']} | {v.get('public_owner_id','')} |")
            print(n, v['name'])
except urllib.error.HTTPError as e:
    print('bibliothèque refusée :', e.code, e.read().decode()[:300])
if n == 0:
    TXT = "Le Coca-Cola, c'est presque que de l'eau et du sucre. Sauf que depuis 1886, personne n'a réussi à le remplacer. Même pas Coca-Cola."
    VOIX = {'Leo (voix du Pays de Tous)': 'AfbuxQ9DVtS4azaxN1W7', 'Brian': 'nPczCjzI2devNBz1zQrb', 'Daniel': 'onwK4e9ZLuTAKh1C3mcY',
            'George': 'JBFqnCBsd6RMkjVDRZzb', 'Adam': 'pNInz6obpgDQGcFmaJgB', 'Liam': 'TX3LPaxmHKxFdv7VOQHJ', 'Eric': 'cjVigY5qzO86Huf0OWal'}
    try:  # voix déjà dans le compte (ex. voix ajoutées pour Énigmo)
        for v in get('https://api.elevenlabs.io/v1/voices').get('voices', []):
            if v.get('category') != 'premade' and (v.get('labels') or {}).get('gender', 'male') == 'male': VOIX.setdefault(v['name'], v['voice_id'])
    except urllib.error.HTTPError as e: print('liste du compte refusée :', e.code)
    for nom, vid in list(VOIX.items())[:10]:
        body = {'text': TXT, 'model_id': 'eleven_v4', 'voice_settings': {'stability': 0.5, 'similarity_boost': 0.75, 'style': 0.15, 'speed': 1.08}}
        r = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128', data=json.dumps(body).encode(), method='POST', headers={**H, 'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(r, timeout=180) as x: data = x.read()
        except urllib.error.HTTPError as e:
            print(nom, 'refusé :', e.code, e.read().decode()[:300]); continue
        n += 1; f = ''.join(c for c in nom.split()[0] if c.isalnum())
        open(os.path.join(out, f'{n:02d}_{f}.mp3'), 'wb').write(data)
        lignes.append(f'| {n} | {nom} | phrase d\'accroche | {vid} | |'); print(n, nom)
open(os.path.join(out, 'liste.md'), 'w').write('\n'.join(lignes) + '\n')
if n == 0: sys.exit('Aucune voix obtenue : la clé est refusée par ElevenLabs (vérifier la valeur du secret).')
