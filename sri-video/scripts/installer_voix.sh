#!/usr/bin/env bash
# Nécessaire uniquement pour régénérer la voix (environ 350 Mo).
set -euo pipefail
cd "$(dirname "$0")/.."
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
mkdir -p modeles
curl -fL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2 | tar xj -C modeles
.venv/bin/python -c "import nltk; nltk.download('stopwords')"
