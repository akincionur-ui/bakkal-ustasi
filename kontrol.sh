#!/bin/sh
# Her sürümden önce çalıştır: derle, sözdizimi kontrolü, duman testi.
set -e
cd "$(dirname "$0")"
python3 build.py
sed -n '/^<script>$/,/^<\/script>$/p' index.html | sed '1d;$d' > /tmp/oyun.js
node --check /tmp/oyun.js
python3 tests/smoke.py
echo "HER ŞEY TAMAM"
