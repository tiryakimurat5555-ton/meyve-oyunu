#!/bin/bash
# Bahçem sayfasını docs/bahce altına derler (GitHub Pages). three.js pakete gömülür; oyunun bağımlılığı değildir.
set -e
cd "$(dirname "$0")/.."
Y=${TMPDIR:-/tmp}/bahce-yapi; mkdir -p $Y; [ -d $Y/node_modules/three ] || (cd $Y && npm init -y >/dev/null && npm i three@0.180.0 esbuild >/dev/null)
rm -rf $Y/src; cp -r bahce $Y/src
(cd $Y && npx esbuild src/ana.js --bundle --minify --charset=utf8 --target=safari15 --outfile=bahce.js --legal-comments=eof)
S=$(md5sum $Y/bahce.js | cut -c1-8); cp $Y/bahce.js docs/bahce/bahce.js
sed "s/\"bahce.js\"/\"bahce.js?$S\"/" bahce/index.html > docs/bahce/index.html
cp bahce/sw.js docs/bahce/
cp assets/font/PrismBahce.ttf docs/bahce/
