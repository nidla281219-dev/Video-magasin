"""Échantillons de voix ElevenLabs (gratuit : aperçus de la bibliothèque, aucun crédit).
Cherche des voix d'homme françaises de type narration/documentaire, télécharge leur aperçu
→ voix_essais/NN_nom.mp3 + voix_essais/liste.md.  python voix_essais.py"""
import os, sys, json, urllib.request, urllib.parse
key = os.environ.get('ELEVENLABS_API_KEY') or sys.exit('ELEVENLABS_API_KEY manquante (secrets GitHub du dépôt Video-magasin).')
H = {'xi-api-key': key}
def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=H), timeout=60) as r: return json.loads(r.read())
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'voix_essais'); os.makedirs(out, exist_ok=True)
vus, choix = set(), []
for uc in ['narrative_story', 'informative_educational', 'social_media', '']:
    q = {'page_size': 30, 'language': 'fr', 'gender': 'male', 'sort': 'usage_character_count_1y'}
    if uc: q['use_cases'] = uc
    for v in get('https://api.elevenlabs.io/v1/shared-voices?' + urllib.parse.urlencode(q)).get('voices', []):
        if v['voice_id'] in vus or not v.get('preview_url'): continue
        vus.add(v['voice_id']); choix.append((uc, v))
        if sum(1 for c in choix if c[0] == uc) >= 3: break
choix = choix[:10]
lignes = ['# Voix ElevenLabs à écouter', '', '| n° | nom | type | accent | voice_id | public_owner_id |', '|---|---|---|---|---|---|']
for i, (uc, v) in enumerate(choix, 1):
    nom = ''.join(c for c in v['name'] if c.isalnum())[:20] or 'voix'
    urllib.request.urlretrieve(v['preview_url'], os.path.join(out, f'{i:02d}_{nom}.mp3'))
    lignes.append(f"| {i} | {v['name']} | {uc or v.get('use_case','')} | {v.get('accent','')} | {v['voice_id']} | {v.get('public_owner_id','')} |")
    print(i, v['name'], v.get('accent'), v.get('use_case'))
open(os.path.join(out, 'liste.md'), 'w').write('\n'.join(lignes) + '\n')
