#!/usr/bin/env bash
# Suara alternatif (Gemini-TTS, Google Cloud). Pakai: tts-gemini.sh <naskah.txt> <prefix-keluaran, mis. tts/final>
# Keluaran sama dengan tts-omni.sh: <prefix>.mp3, words.json, <prefix>.paras.json. Detail: references/suara.md.
# env opsional: VOICE (Zubenelgenubi), MODEL, STYLE, TEMPO (1.0), GAP (0.28), WHISPER (small), PY (python dengan faster-whisper).
set -e
here=$(cd "$(dirname "$0")" && pwd)
R=$(git -C "$here" rev-parse --show-toplevel)
PY=${PY:-$R/.venv-voice/bin/python}
[[ -x $PY ]] || { echo "Python dengan faster-whisper belum ada. Jalankan setup-voice.sh atau set PY=<python>."; exit 1; }
exec "$PY" "$here/gemini_tts.py" "$@"
