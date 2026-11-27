"""Construit montage.json (plans + textes + bruitages) pour 02_basket, calé sur mots.json."""
import json, os
from PIL import Image
import numpy as np
D = os.path.dirname(os.path.abspath(__file__))
P = json.load(open(os.path.join(D, 'plans_images.json')))
# recadrage : enlève les bandes blanches unies en haut/bas
def boite(f):
    a = np.asarray(Image.open(f).convert('L').resize((192, 344)), dtype=float)
    plat = (a.std(1) < 6) & (a.mean(1) > 225)
    h = len(plat); y0 = 0
    while y0 < h // 3 and plat[y0]: y0 += 1
    y1 = h
    while y1 > 2 * h // 3 and plat[y1 - 1]: y1 -= 1
    return [0, y0 / h, 1, y1 / h]
VID = {0: ('v00', 1.0), 3: ('v03', 2.0), 16: ('v16', 1.9), 23: ('v23', 1.0), 37: ('v37', 2.0)}  # n° image → (clip, vitesse)
fin = 89.0 + 1.2
plans = []
for i, p in enumerate(P):
    t1 = P[i + 1]['t'] if i + 1 < len(P) else fin
    s = {'t0': p['t'], 't1': t1, 'img': f'images/{i:02d}.png', 'box': boite(os.path.join(D, 'images', f'{i:02d}.png')),
         'mv': ['in', 'out', 'gauche', 'droite'][i % 4]}
    if i in VID and os.path.isdir(os.path.join(D, VID[i][0])):
        s['vid'] = VID[i][0]; s['vit'] = VID[i][1]; s['nb'] = len(os.listdir(os.path.join(D, VID[i][0])))
    if i == 15: s['img'] = 'images/21.png'; s['box'] = boite(os.path.join(D, 'images', '21.png'))  # la 15 ressemble à une autre marque
    plans.append(s)
# coupe : la vidéo du cutter dure jusqu'à 10.4, la semelle commence à 10.4
plans[3]['t1'] = 10.4; plans[4]['t0'] = 10.4
# textes : (début, fin, type, texte)  type = pop (gros titre) | gros (chiffre énorme jaune) | tag (étiquette)
T = [
 (0.05, 2.45, 'gros', '100 $'),
 (2.5, 5.6, 'tag', "À L'USINE : 25 $"),
 (5.7, 8.0, 'pop', 'OÙ PASSENT\nLES *75 $* ?'),
 (8.1, 9.2, 'pop', 'ON LA\nCOUPE'),
 (9.3, 11.3, 'tag', 'SEMELLE'), (11.4, 14.6, 'tag', 'MOUSSE + BULLE'), (14.7, 16.4, 'tag', 'SEMELLE INTÉRIEURE'),
 (16.5, 17.4, 'tag', 'TIGE EN TISSU'), (17.5, 19.0, 'tag', 'LACETS'),
 (19.1, 20.2, 'pop', 'MADE IN\n*ASIE*'), (20.3, 22.1, 'tag', 'VIETNAM'),
 (22.2, 23.1, 'tag', 'MATIÈRES'), (23.2, 23.8, 'tag', 'MACHINES'), (23.9, 25.2, 'tag', 'OUVRIERS'), (25.3, 26.5, 'tag', 'BÉNÉFICE USINE'),
 (26.6, 28.4, 'gros', '25 $'),
 (28.5, 33.5, 'pop', 'LE *BATEAU*'), (33.6, 35.1, 'gros', '1 $'),
 (35.2, 38.6, 'pop', 'CHEZ\n*NIKE*'), (38.7, 40.5, 'gros', '50 $'), (41.9, 43.7, 'tag', 'NIKE GARDE 21 $'),
 (43.8, 45.1, 'pop', '*SAUF QUE…*'), (45.2, 46.0, 'tag', 'DESIGNERS'), (46.1, 46.9, 'tag', 'LABOS'), (47.0, 48.4, 'tag', 'BUREAUX'), (48.5, 49.6, 'pop', 'LA *PUB*'),
 (49.9, 53.8, 'gros', '4 MILLIARDS $\n/ AN'),
 (55.2, 59.7, 'pop', 'BÉNÉFICE NIKE :\n*4 À 5 $*'),
 (59.8, 62.1, 'pop', 'ET LES\n*50 $* ?'), (62.2, 63.0, 'tag', 'LOYER'), (63.1, 63.8, 'tag', 'VENDEURS'), (63.9, 65.1, 'tag', 'STOCKS'), (65.2, 67.0, 'tag', 'QUELQUES $'),
 (67.1, 69.8, 'pop', 'POURQUOI PAS\n*MOINS CHER* ?'), (69.9, 72.6, 'pop', 'PAS LE\n*CAOUTCHOUC*'),
 (72.7, 74.0, 'gros', 'LE LOGO'), (74.0, 76.9, 'tag', '1985'), (77.0, 80.0, 'gros', '+100 MILLIONS $'),
 (80.1, 84.6, 'pop', 'ET *TOI* ?'), (84.7, 90.2, 'pop', 'ABONNE-TOI'),
]
textes = [{'t0': a, 't1': b, 'type': k, 'txt': s} for a, b, k, s in T]
sons = [{'t': max(0, p['t0'] - .08), 'f': 'little_whoosh_3_9681.wav' if i % 2 else 'swipe_whoosh_b7ae.wav', 'v': .22} for i, p in enumerate(plans) if i]
for x in textes:
    if x['type'] == 'gros': sons.append({'t': x['t0'], 'f': 'cinematic_impact_2e29.wav', 'v': .35})
    else: sons.append({'t': x['t0'], 'f': 'pop_01_b715.wav', 'v': .55})
for t in (33.6, 57.8, 65.2): sons.append({'t': t, 'f': 'ding_bf1d.wav', 'v': .3})
json.dump({'dur': fin, 'plans': plans, 'textes': textes, 'sons': sons}, open(os.path.join(D, 'montage.json'), 'w'), ensure_ascii=False, indent=0)
print(len(plans), 'plans,', len(textes), 'textes,', len(sons), 'sons')
