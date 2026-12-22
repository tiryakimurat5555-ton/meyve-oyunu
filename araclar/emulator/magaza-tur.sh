#!/bin/bash
# Mağaza ekran görüntüleri (22 Aralık 2026): deneme paketi EXPO_PUBLIC_MAGAZA_TUR=1 ile 6 dilde kendi turunu oynar;
# bu betik o anki adımın adıyla sürekli görüntü alır → ham/<dil>/<adım>_NNN.jpg
# Kullanım: magaza-tur.sh android <apk> <enxboy> <yoğunluk> | magaza-tur.sh ios <app> <max|ipad>
set -u
TUR="$1"; PAKET="$2"; PKG=com.murat5561.prismorchard; OUT=ham; mkdir -p "$OUT"; KAYIT="$OUT/kayit.txt"; : > "$KAYIT"
not() { echo "$(date +%H:%M:%S) $*" | tee -a "$KAYIT"; }
if [ "$TUR" = android ]; then
  adb install -r "$PAKET" > /dev/null
  adb shell settings put system screen_off_timeout 1800000; adb shell svc power stayon true
  adb shell settings put global hide_error_dialogs 1
  adb shell pm disable-user --user 0 com.google.android.apps.nexuslauncher > /dev/null 2>&1
  adb shell settings put global sysui_demo_allowed 1
  dm() { adb shell am broadcast -a com.android.systemui.demo -e command "$@" > /dev/null 2>&1; }
  dm enter; dm clock -e hhmm 0941; dm battery -e level 100 -e plugged false
  dm network -e wifi show -e level 4 -e fully true; dm network -e mobile hide; dm notifications -e visible false
  [ -n "${3:-}" ] && { adb shell wm size "$3"; adb shell wm density "$4"; sleep 4; adb shell wm size; adb shell wm density; }
  adb logcat -G 4M; adb logcat -c
  adb logcat -s ReactNativeJS:V > /tmp/js.txt 2>/dev/null &
  adb shell monkey -p "$PKG" -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1
  adim() { grep -a -o 'TURADIM .*' /tmp/js.txt | tail -1 | tr -d "\r'" | cut -d' ' -f2; }
  cek() { adb exec-out screencap -p > "$1" 2>/dev/null; }
else
  RT=$(xcrun simctl list runtimes | grep -o 'com.apple.CoreSimulator.SimRuntime.iOS-[0-9-]*' | sort -V | tail -1)
  tipBul() { for d in "$@"; do t=$(xcrun simctl list devicetypes | grep -E "^$d \(" | tail -1 | grep -o 'com.apple.CoreSimulator.SimDeviceType[^)]*'); [ -n "$t" ] && { echo "$t"; return; }; done; }
  case $3 in
    max) TIP=$(tipBul "iPhone 17 Pro Max" "iPhone 16 Pro Max") ;;
    ipad) TIP=$(tipBul "iPad Pro 13-inch \(M5\)" "iPad Pro 13-inch \(M4\)" "iPad Air 13-inch \(M3\)") ;;
  esac
  U=$(xcrun simctl create magaza "$TIP" "$RT"); not "$TIP $RT $U"
  xcrun simctl boot "$U"; xcrun simctl bootstatus "$U" -b > /dev/null 2>&1; sleep 60
  xcrun simctl status_bar "$U" override --time 9:41 --batteryState charged --batteryLevel 100 --wifiBars 3 --cellularBars 4 --cellularMode active
  xcrun simctl install "$U" "$PAKET"; xcrun simctl launch "$U" "$PKG" > /dev/null
  C=$(xcrun simctl get_app_container "$U" "$PKG" data)
  adim() { M=$(find "$C/Library" -name manifest.json 2>/dev/null | head -1); [ -n "$M" ] && python3 -c "import json,sys;print(json.load(open(sys.argv[1])).get('deneme-adim') or '')" "$M" 2>/dev/null; }
  cek() { xcrun simctl io "$U" screenshot --type=png "$1" > /dev/null 2>&1; }
fi
n=0; son=""; bas=$(date +%s); sonDegisim=$bas
while :; do
  v=$(adim)
  if [ "$v" != "$son" ]; then son="$v"; n=0; sonDegisim=$(date +%s); not "$v"; fi
  [ "$v" = bitti ] && break
  if [ $(( $(date +%s) - sonDegisim )) -gt 400 ]; then not "TAKILDI ($v)"; cek "$OUT/takildi.png"; break; fi
  # 'x' ara adım: yavaş cihazda gecikmeli gelen kareler için önceki adımın adıyla sürer
  case "$v" in ''|x) ad=${onceki:-} ;; *) ad=$v; onceki=$v ;; esac
  [ -z "$ad" ] && { sleep 0.5; continue; }
  n=$((n+1)); [ "$v" = x ] && { [ $n -gt 4 ] && { sleep 0.4; continue; }; ek=z; } || ek=
  dil=${ad%%_*}; mkdir -p "$OUT/$dil"; cek "$(printf '%s/%s/%s%s_%03d.png' "$OUT" "$dil" "${ad#*_}" "$ek" $n)"
done
exit 0
