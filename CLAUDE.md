# Sous le Capot (chaîne « on démonte un objet ») — contexte pour Claude (à lire en premier)

Nouvelle chaîne (27.11.2026), même propriétaire qu'Énigmo et le Pays de Tous (ne rien mélanger). Tutoiement, réponses COURTES en français, il lit sur téléphone.

## Format
Vidéos verticales 1080×1920 d'environ 2 min. Un objet célèbre posé sur un établi est démonté couche par couche pour répondre à UNE grosse question (« Pourquoi personne n'arrive à copier X ? »).
Inspiration de genre seulement (vidéo de référence montrée le 27.11 : carte graphique démontée, 3D façon dessin animé). On ne copie ni le nom, ni le logo, ni le décor exact : notre tapis est VERT, notre palette et nos objets sont à nous.
- Accroche < 6 s : objet en mouvement + question + « sauf que ».
- Un plan toutes les 2–3 s ; un seul décor principal (l'établi) + des « voyages » courts (usine, coffre, labo).
- Comparaisons concrètes (objets du quotidien) + étiquettes de chiffres énormes.
- Sous-titres mot à mot, centrés, dans la zone visible (x 60–960, y 130–1600).
- Fin : retour à l'objet entier + question en commentaire.

## Fabrication
- IMAGES (27.11 : le rendu three.js a été jugé « vraiment moche » → abandonné) : TOUTES les images sont faites avec Higgsfield, nano_banana_2, 9:16, 2k (2 crédits), style « 3D cartoon cel-shaded, contours noirs fins, lumière chaude », TOUJOURS avec l'image de référence de style (job d36bd133-…, essai basket) en image_references ; établi en bois + tapis VERT + panneau perforé. ~40 images par vidéo (1 plan / 2–3 s) + 5 plans animés seedance_2_5 (omni_reference, start_image = l'image, 5 s, 720p, sans son, 35 crédits). Formule « qualitative » ≈ 260 crédits/vidéo, validée le 27.11. Annoncer le coût avant de générer.
- Pas de texte ni logo dans les images générées (on écrit nous-mêmes par-dessus). Éviter les images qui ressemblent au logo d'une autre marque.
- Téléchargement : hôte d8j0ntlcm91z4.cloudfront.net autorisé (accord de l'utilisateur le 27.11) → videos/<v>/images/NN.png, clips/vNN.mp4 extraits en vNN/%04d.jpg (30 i/s).
- Montage : videos/<v>/plans_images.py (prompts + temps calés sur mots.json) → montage.py (plans, textes « pop/gros/tag », bruitages) → `cd studio && node monte.js <v> sortie.mp4 [--test t1,t2 --cadre]` (montage.html : Ken Burns, sous-titres mot à mot, puis mix.py : voix + sons/ CC0).
- Ancien moteur three.js (scene.html, render.js, proto/) : abandonné, gardé pour mémoire.
- Voix : ElevenLabs, voix ERIC (cjVigY5qzO86Huf0OWal, choisie le 27.11) (secret ELEVENLABS_API_KEY de CE dépôt ; les voix Higgsfield ont été jugées mauvaises le 27.11). Workflows voix_essais.yml (aperçus gratuits → voix_essais/) puis voix.yml (video, voix_id, owner). Calage Whisper. Jamais de voix chuchotée.
- Marque : marque/ (logo_800.png, banniere_2560x1440.png, source logo.html, `node marque/rendre.js`).
- Il VALIDE le script avant toute fabrication. Ne jamais publier sans son accord.
- Faits : vérifier chaque chiffre ; dire « la légende dit » quand ce n'est pas prouvé.
- Secrets uniquement dans les secrets GitHub, jamais dans le dépôt ni le chat.
