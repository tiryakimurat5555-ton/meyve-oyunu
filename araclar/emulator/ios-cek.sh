#!/bin/bash
# iPhone simülatöründe (küçük + büyük) deneme paketini kurar. Paket kendi turunu oynar (EXPO_PUBLIC_DENEME_TUR=1)
# ve her adımda AsyncStorage'a 'deneme-adim' yazar; bu betik kaydı izleyip ekran görüntüsü alır → ekran/
set -u
APP="$1"
PKG=com.murat5561.prismorchard
OUT=ekran
mkdir -p "$OUT"
KAYIT="$OUT/kayit.txt"
: > "$KAYIT"
not() { echo "$(date +%H:%M:%S) $*" | tee -a "$KAYIT"; }
RT=$(xcrun simctl list runtimes | grep -o 'com.apple.CoreSimulator.SimRuntime.iOS-[0-9-]*' | sort -V | tail -1)
not "çalışma ortamı $RT"
xcrun simctl list devicetypes | grep -i iphone >> "$KAYIT"
tipBul() { for d in "$@"; do t=$(xcrun simctl list devicetypes | grep -E "^$d \(" | tail -1 | grep -o 'com.apple.CoreSimulator.SimDeviceType[^)]*'); [ -n "$t" ] && { echo "$t"; return; }; done; }

for K in ${CIHAZLAR:-se max}; do
  case $K in
    se) TIP=$(tipBul "iPhone SE \(3rd generation\)" "iPhone 16e" "iPhone 17e" "iPhone 13 mini") ;;
    max) TIP=$(tipBul "iPhone 17 Pro Max" "iPhone 16 Pro Max" "iPhone 15 Pro Max") ;;
    ipad) TIP=$(tipBul "iPad Pro 13-inch \(M5\)" "iPad Pro 13-inch \(M4\)" "iPad Air 13-inch \(M3\)" "iPad Air 13-inch \(M2\)" "iPad \(A16\)") ;;
    ipadk) TIP=$(tipBul "iPad mini \(A17 Pro\)" "iPad \(A16\)" "iPad \(10th generation\)") ;;
  esac
  [ -z "$TIP" ] && { not "CİHAZ YOK: $K"; continue; }
  U=$(xcrun simctl create "deneme-$K" "$TIP" "$RT" 2>&1) || { not "OLUŞTURULAMADI $K: $U"; continue; }
  not "$K: $TIP $U"
  xcrun simctl boot "$U"; xcrun simctl bootstatus "$U" -b > /dev/null 2>&1
  xcrun simctl install "$U" "$APP" || { not "KURULAMADI"; continue; }
  xcrun simctl launch "$U" "$PKG" > /dev/null
  sleep 1.5; xcrun simctl io "$U" screenshot "$OUT/${K}_000_acilis.png" > /dev/null 2>&1
  C=$(xcrun simctl get_app_container "$U" "$PKG" data)
  son=""; bas=$(date +%s)
  while :; do
    M=$(find "$C/Library" -name manifest.json 2>/dev/null | head -1)
    v=""
    [ -n "$M" ] && v=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1])).get('deneme-adim') or '')" "$M" 2>/dev/null)
    if [ -n "$v" ] && [ "$v" != "$son" ]; then
      son="$v"
      [ "$v" = "bitti" ] && break
      ad=${v#*:}
      case "$ad" in x*) ;; *) xcrun simctl io "$U" screenshot "$OUT/${K}_${ad}.png" > /dev/null 2>&1 ;; esac
    fi
    [ $(( $(date +%s) - bas )) -gt 2400 ] && { not "ZAMAN AŞIMI $K (son adım $son)"; xcrun simctl io "$U" screenshot "$OUT/${K}_zz_son.png" > /dev/null 2>&1; break; }
    sleep 0.5
  done
  xcrun simctl spawn "$U" log show --last 30m --predicate "messageType == error AND process CONTAINS[c] \"orchard\"" 2>/dev/null | tail -100 > "$OUT/${K}_hatalar.txt"
  xcrun simctl shutdown "$U"
  not "$K bitti (son $son)"
done
exit 0
