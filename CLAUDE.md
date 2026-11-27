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
- Images : moteur three.js façon dessin animé (MeshToon + contours noirs), rendu image par image avec Playwright (même principe que pays-de-tous/studio/render.js). Prototype : proto/.
- Higgsfield (validé par l'utilisateur le 27.11) : seulement pour quelques plans compliqués, en gardant le style dessin animé. 886 crédits au 27.11 : annoncer le coût avant de générer.
- Voix : ElevenLabs, voix ERIC (cjVigY5qzO86Huf0OWal, choisie le 27.11) (secret ELEVENLABS_API_KEY de CE dépôt ; les voix Higgsfield ont été jugées mauvaises le 27.11). Workflows voix_essais.yml (aperçus gratuits → voix_essais/) puis voix.yml (video, voix_id, owner). Calage Whisper. Jamais de voix chuchotée.
- Marque : marque/ (logo_800.png, banniere_2560x1440.png, source logo.html, `node marque/rendre.js`).
- Il VALIDE le script avant toute fabrication. Ne jamais publier sans son accord.
- Faits : vérifier chaque chiffre ; dire « la légende dit » quand ce n'est pas prouvé.
- Secrets uniquement dans les secrets GitHub, jamais dans le dépôt ni le chat.
