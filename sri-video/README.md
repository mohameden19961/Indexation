# Techniques d'indexation et de référencement web : la vidéo

Vidéo de 15 min, 1920 × 1080, 30 images/s, voix off française, 9 chapitres, sous-titres.
Cours DWM3, SUPNUM.

## Rendre la vidéo

Il faut Node 20 ou plus, et ffmpeg. L'audio est déjà fourni dans `build/`.

```bash
npm install
npm run render          # -> dist/indexation-referencement-1080p.mp4 et .srt
```

Contrôler une image sans tout rendre (temps en secondes) :

```bash
npm run image -- 540 640.5      # -> build/images/t540.png, t640.5.png
```

## Version en arabe égyptien

Mêmes images et même contenu, seule la voix change (`src/narration.ar-EG.txt`).
Les fichiers arabes portent le suffixe `.ar` et ne remplacent jamais les fichiers français.

```bash
# seulement pour régénérer la voix (compter 30 min sans carte graphique) :
pip install git+https://github.com/k2-fsa/OmniVoice.git voicetut-tts soundfile
python scripts/voix.py --langue ar --vitesse 1.12   # -> build/audio.ar.wav
node rendu.mjs --ar     # -> dist/indexation-referencement-1080p-arabe-egyptien.mp4
```

## Modifier

| Pour changer | Fichier | Puis lancer |
|---|---|---|
| Le texte de la voix | `src/narration.txt` | `.venv/bin/python scripts/voix.py --vitesse 0.95`, puis `npm run render` |
| Les documents ou la requête | `scripts/calculs.py` | `.venv/bin/python scripts/calculs.py`, puis adapter la narration et les scènes |
| Les animations | `src/scenes1.mjs` (intro à 3), `scenes2.mjs` (4 à 6), `scenes3.mjs` (7 et 8) | `npm run render` |
| Couleurs, polices, primitives | `src/lib.mjs` | `npm run render` |

Avant de toucher à la voix ou aux calculs : `./scripts/installer_voix.sh`.
Le script `voix.py` ajuste les silences pour tomber sur 15:00 exactement (`--duree` pour changer).

Dans `narration.txt`, un repère comme `{idf}` se place devant un mot. Les scènes s'y accrochent avec
`P('idf')`, donc les animations suivent la voix même si le texte change.

## Exactitude

`scripts/calculs.py` prétraite le corpus avec NLTK (`RegexpTokenizer`, stopwords, `SnowballStemmer`)
et calcule TF, IDF, normes et cosinus en log base 10. Les scènes lisent `data/calculs.json`.
Les nombres prononcés sont écrits en toutes lettres dans la narration : à relire si le corpus change.

## Crédits

Voix égyptienne de synthèse : VoiceTut-TTS, voix « Hanan » (Apache 2.0).
Voix de synthèse : Kokoro v1.0, voix `ff_siwis` (Apache 2.0), via sherpa-onnx.
Polices : Space Grotesk, Inter, JetBrains Mono (OFL), DejaVu Sans. Fond sonore généré par `voix.py`.
