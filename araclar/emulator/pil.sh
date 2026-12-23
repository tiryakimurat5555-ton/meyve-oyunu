#!/bin/bash
# Pil ölçümü: her APK'da ana ekran / seviye boş / bot 60'ar sn; iş parçacığı başına işlemci yüzdesi + çizilen kare. Çıktı: pil/
set -u
PKG=com.murat5561.prismorchard
mkdir -p pil
adb root > /dev/null 2>&1; sleep 4; adb wait-for-device
adb shell settings put system screen_off_timeout 1800000
adb shell svc power stayon true
adb shell settings put global hide_error_dialogs 1
adb shell pm disable-user --user 0 com.google.android.apps.nexuslauncher > /dev/null 2>&1
bag() { adb shell am start -a android.intent.action.VIEW -d "$1" "$PKG" > /dev/null 2>&1; }
oku() { P=$(adb shell pidof $PKG | tr -d '\r'); adb shell "cat /proc/$P/task/*/stat" > "$1" 2>/dev/null; }
olc() {  # ad saniye
  adb shell dumpsys gfxinfo $PKG reset > /dev/null
  oku /tmp/a.txt; T0=$(date +%s.%N); sleep "$2"; oku /tmp/b.txt; T1=$(date +%s.%N)
  K=$(adb shell dumpsys gfxinfo $PKG | grep -m1 'Total frames' | grep -o '[0-9]*' | tail -1)
  python3 - "$1" "$T0" "$T1" "${K:-0}" <<'P' | tee -a pil/sonuc.txt
import sys, re, collections
ad, t0, t1, k = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4])
def oku(f):
    d = {}
    for l in open(f, errors='replace'):
        m = re.match(r'(\d+) \((.*)\) \S (.*)', l)
        if m: a = m[3].split(); d[m[1]] = (m[2], int(a[10]) + int(a[11]))
    return d
a, b = oku('/tmp/a.txt'), oku('/tmp/b.txt'); s = t1 - t0; g = collections.Counter()
for i, (n, v) in b.items(): g[re.sub(r'[-_ ]?\d+$', '', n)] += v - a.get(i, (n, 0))[1]
print(f"{ad}: toplam %{sum(g.values()) / s:.1f}, {k / s:.0f} kare/sn | " + ', '.join(f'{n} %{v / s:.1f}' for n, v in g.most_common(9) if v))
P
}
TUR=0
for S in "$@"; do
  TUR=$((TUR + 1)); AD=${TUR}_$(basename "$S" .apk)
  adb uninstall $PKG > /dev/null 2>&1; adb install -r "$S"
  adb shell settings put global animator_duration_scale 1; adb shell settings put global transition_animation_scale 1; adb shell settings put global window_animation_scale 1
  adb logcat -c
  adb shell monkey -p $PKG -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1; sleep 40
  adb shell input tap 60 1000; sleep 1; olc "$AD ana canlı" 24; sleep 15
  olc "$AD ana 40 sn sonra" 45; adb exec-out screencap -p > pil/${AD}_ana.png
  bag prismorchard://seviye/57; sleep 9; bag prismorchard://ekran/basla; sleep 3
  olc "$AD seviye canlı" 22; sleep 15; olc "$AD seviye 40 sn sonra" 45; adb exec-out screencap -p > pil/${AD}_seviye.png
  bag prismorchard://ekran/bot; sleep 3
  olc "$AD bot 1" 45; adb exec-out screencap -p > pil/${AD}_bot1.png
  olc "$AD bot 2" 45; adb exec-out screencap -p > pil/${AD}_bot2.png
  bag prismorchard://ekran/botsuz; sleep 2
  [ $TUR -le 2 ] && for n in 41 201 611 8001; do
    bag prismorchard://seviye/$n; sleep 8; bag prismorchard://ekran/basla; sleep 5; bag prismorchard://ekran/bot; sleep 30
    adb exec-out screencap -p > pil/${AD}_$n.png; bag prismorchard://ekran/botsuz; sleep 2
  done
  adb logcat -d -v time ReactNativeJS:V AndroidRuntime:E '*:S' | tail -60 > pil/${AD}_log.txt
done
exit 0
