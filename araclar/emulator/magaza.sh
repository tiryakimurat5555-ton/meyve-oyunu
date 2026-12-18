#!/bin/bash
# Mağaza ekran görüntüleri için ham çekim (18 Aralık 2026): bir dilde ana ekran, harita, günlük, tanıtım kartları,
# botla oynanan seviyelerden sık aralıklı görüntüler (efekt anlarını yakalamak için). Sonra elle seçilip çerçevelenir.
set -u
APK="$1"; DIL="$2"; PKG=com.murat5561.prismorchard; OUT=ham; mkdir -p "$OUT"; KAYIT="$OUT/kayit.txt"; : > "$KAYIT"
not() { echo "$(date +%H:%M:%S) $*" | tee -a "$KAYIT"; }
cek() { adb exec-out screencap -p > "$OUT/$1.png" 2>/dev/null; }
bag() { adb shell am start -a android.intent.action.VIEW -d "$1" "$PKG" > /dev/null 2>&1; }
ac() { adb shell monkey -p "$PKG" -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1; }
seri() {  # ad, adet, aralık
  for i in $(seq 1 "$2"); do cek "$(printf '%s_%03d' "$1" "$i")"; sleep "$3"; done
}

adb install -r "$APK" > /dev/null
adb shell settings put system screen_off_timeout 1800000; adb shell svc power stayon true
adb shell settings put global hide_error_dialogs 1
adb shell pm disable-user --user 0 com.google.android.apps.nexuslauncher > /dev/null 2>&1
# Temiz durum çubuğu (saat 9:41, tam pil, bildirim yok)
adb shell settings put global sysui_demo_allowed 1
dm() { adb shell am broadcast -a com.android.systemui.demo -e command "$@" > /dev/null 2>&1; }
dm enter; dm clock -e hhmm 0941; dm battery -e level 100 -e plugged false
dm network -e wifi show -e level 4 -e fully true; dm network -e mobile hide; dm notifications -e visible false
sleep 3

# Dili kaydet, uygulamayı yeniden başlat (açılış animasyonu o dilde)
ac; sleep 25; bag "prismorchard://dil/$DIL"; sleep 5
adb shell am force-stop "$PKG"; sleep 2
dm enter; dm clock -e hhmm 0941; dm notifications -e visible false
ac; sleep 0.6; seri acilis 8 0.4
sleep 18; cek ana_1; sleep 4; cek ana_2
not "ana"

bag prismorchard://ekran/harita; sleep 10; cek harita_1; sleep 4; cek harita_2
bag prismorchard://ekran/gunluk; sleep 6; cek gunluk_1; sleep 3; cek gunluk_2
bag prismorchard://ekran/ayarlar; sleep 5; cek ayarlar
bag prismorchard://ekran/ana; sleep 3
not "menüler"

# Tanıtım kartları (YENİ! kurdelesi)
for n in 241 101 1101 571; do bag "prismorchard://seviye/$n"; sleep 6; cek "tanitim_$n"; done
not "tanıtımlar"

# Botla oynanan seviyeler: sık görüntü (yazılımsal GPU'da animasyonlar yavaş, efektler yakalanır)
oyna() {  # seviye, adet
  bag "prismorchard://seviye/$1"; sleep 5; bag prismorchard://ekran/basla; sleep 5
  bag prismorchard://ekran/bot; sleep 2
  seri "oyun_$1" "$2" 1
  not "oyun $1"
}
oyna 9 90
oyna 245 70
oyna 31 70
oyna 1 120
not "bitti"
exit 0
