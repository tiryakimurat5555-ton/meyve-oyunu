#!/bin/bash
# Mağaza videosu için ağır çekim kayıtlar (18 Aralık 2026). Paket EXPO_PUBLIC_YAVAS=K ile K kat yavaş; her parça 170 sn kaydedilir,
# sonra iş akışında K kat hızlandırılır (akıcı 30 fps). Sonuç: vid/*.mp4 (hızlandırılmış) + kayit.txt
set -u
APK="$1"; DIL="$2"; K="$3"; PKG=com.murat5561.prismorchard; OUT=vid; mkdir -p "$OUT"; KAYIT="$OUT/kayit.txt"; : > "$KAYIT"
not() { echo "$(date +%H:%M:%S) $*" | tee -a "$KAYIT"; }
bag() { adb shell am start -a android.intent.action.VIEW -d "$1" "$PKG" > /dev/null 2>&1; }
ac() { adb shell monkey -p "$PKG" -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1; }
dok() { adb shell "input motionevent DOWN $1 $2; sleep 0.15; input motionevent UP $1 $2"; }
basla() { adb shell rm -f /sdcard/v.mp4; adb shell screenrecord --bit-rate 10000000 --time-limit 170 /sdcard/v.mp4 & KPID=$!; sleep 1; }
bitir() {
  adb shell pkill -INT screenrecord; wait $KPID 2>/dev/null; sleep 3
  adb pull /sdcard/v.mp4 "/tmp/ham_$1.mp4" > /dev/null 2>&1
  ffmpeg -v error -y -i "/tmp/ham_$1.mp4" -vf "setpts=PTS/$K,fps=30" -an -c:v libx264 -crf 17 -preset veryfast -pix_fmt yuv420p "$OUT/$1.mp4"
  not "parça $1 $(du -h "$OUT/$1.mp4" | cut -f1)"
}
bekle() { sleep "$1"; }

adb install -r "$APK" > /dev/null
adb shell settings put system screen_off_timeout 1800000; adb shell svc power stayon true
adb shell settings put global hide_error_dialogs 1
adb shell pm disable-user --user 0 com.google.android.apps.nexuslauncher > /dev/null 2>&1
adb shell settings put global sysui_demo_allowed 1
dm() { adb shell am broadcast -a com.android.systemui.demo -e command "$@" > /dev/null 2>&1; }
demo() { dm enter; dm clock -e hhmm 0941; dm battery -e level 100 -e plugged false; dm network -e wifi show -e level 4 -e fully true; dm network -e mobile hide; dm notifications -e visible false; }
demo; sleep 3

# Dil kaydı (ağır çekimde açılış uzun sürer)
ac; bekle 90; bag "prismorchard://dil/$DIL"; bekle 20
adb shell am force-stop "$PKG"; bekle 3; demo

# Hazır tahtalarla özel meyve birleşimleri (vitrin), sonra seviye 1 baştan sona (şenlik + yıldızlar)
for ad in gc:4344 gg:3334 bb:5354 cb:3435 gb:4445; do
  n=${ad%%:*}; h=${ad#*:}
  bag "prismorchard://vitrin/$n"; bekle 30; bag prismorchard://ekran/basla; bekle 25
  basla; bekle 6; bag "prismorchard://hamle/$h"; bekle 75; bag prismorchard://ekran/bot; bekle 60; bitir "v_$n"
done
bag prismorchard://seviye/1; bekle 30
basla; bag prismorchard://ekran/basla; bekle 8; bag prismorchard://ekran/bot; bekle 160; bitir s1_a
basla; bekle 168; bitir s1_b
basla; bekle 168; bitir s1_c
not bitti
exit 0
