#!/bin/bash
# Oyunu (App.js) tarayicida denemek icin paketler. Kullanim: bash araclar/web-deneme/yap.sh <cikis-klasoru>
# React /opt/npm-tools/node_modules altindan alinir (bu ortamda npm erisimi yok). Animasyonlar aninda biter.
set -e
KOK="$(cd "$(dirname "$0")/../.." && pwd)"
CIKIS="${1:-/tmp/meyve-web}"
mkdir -p "$CIKIS"
T="$KOK/araclar/web-deneme"
NODE_PATH=/opt/npm-tools/node_modules /opt/npm-tools/node_modules/.bin/esbuild "$T/giris.js" \
  --bundle --outfile="$CIKIS/paket.js" --format=iife --jsx=transform \
  --define:process.env.NODE_ENV='"development"' \
  --define:process.env.EXPO_PUBLIC_DENEME='""' --define:process.env.EXPO_PUBLIC_DENEME_TUR='""' --define:process.env.EXPO_PUBLIC_DENEME_SEVIYELER='""' --define:process.env.EXPO_PUBLIC_MAGAZA='""' --define:process.env.EXPO_PUBLIC_YAVAS='""' --define:process.env.EXPO_PUBLIC_MAGAZA_TUR='""' --define:process.env.EXPO_PUBLIC_TUR_KAT='""' --define:process.env.EXPO_PUBLIC_TUR_SAHNE='""' \
  --alias:react-native="$T/rn-taklit.js" \
  --alias:expo-audio="$T/expo-taklit.js" \
  --alias:expo-haptics="$T/expo-taklit.js" \
  --alias:expo-font="$T/expo-taklit.js" \
  --alias:expo-updates="$T/expo-taklit.js" \
  --alias:expo-status-bar="$T/expo-taklit.js" \
  --alias:react-native-safe-area-context="$T/expo-taklit.js" \
  --alias:@react-native-async-storage/async-storage="$T/expo-taklit.js" \
  --alias:expo-modules-core="$T/expo-taklit.js" \
  --alias:expo-apple-authentication="$T/expo-taklit.js" \
  --alias:expo-web-browser="$T/expo-taklit.js" \
  --alias:expo-auth-session/providers/google="$T/expo-taklit.js" \
  --alias:react-native-google-mobile-ads="$T/expo-taklit.js" \
  --alias:expo-tracking-transparency="$T/expo-taklit.js" \
  --alias:expo-store-review="$T/expo-taklit.js" \
  --alias:react-native-view-shot="$T/expo-taklit.js" \
  --loader:.js=jsx --loader:.wav=file --loader:.m4a=file --loader:.png=file --loader:.jpg=file --loader:.webp=file --loader:.ttf=file --asset-names=[name] --log-level=warning
cat > "$CIKIS/index.html" <<'H'
<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=390">
<style>@font-face{font-family:PrismBahce;src:url(PrismBahce.ttf)}html,body,#kok{margin:0;height:100%;font-family:-apple-system,Helvetica,Arial,sans-serif}</style></head>
<body><div id="kok"></div><script src="paket.js"></script></body></html>
H
echo "$CIKIS/index.html"
