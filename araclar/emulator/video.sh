#!/bin/bash
# Emülatörde GERÇEK dokunma ve kaydırmayla oyunu gezer, ekran videosu kaydeder → video/*.mp4 + kayit.txt
set -u
APK="$1"; PKG=com.murat5561.prismorchard; OUT=video; mkdir -p "$OUT"; KAYIT="$OUT/kayit.txt"; : > "$KAYIT"
not() { echo "$(date +%H:%M:%S) $*" | tee -a "$KAYIT"; }
# 720 genişliğindeki ölçümler × 1,5 = cihaz pikseli (Pixel 6, 1080x2400)
d() { adb shell input tap $(( $1 * 3 / 2 )) $(( $2 * 3 / 2 )); }
kay() { adb shell input swipe $(( $1 * 3 / 2 )) $(( $2 * 3 / 2 )) $(( $3 * 3 / 2 )) $(( $4 * 3 / 2 )) ${5:-350}; }
bag() { adb shell am start -a android.intent.action.VIEW -d "$1" "$PKG" > /dev/null 2>&1; }
kayitBasla() { adb shell rm -f /sdcard/v.mp4; adb shell screenrecord --bit-rate 3000000 --size 720x1600 --time-limit 175 /sdcard/v.mp4 & KPID=$!; sleep 1; }
kayitBitir() { adb shell pkill -INT screenrecord; wait $KPID 2>/dev/null; sleep 2; adb pull /sdcard/v.mp4 "$OUT/$1.mp4" > /dev/null 2>&1; not "video $1 $(du -h "$OUT/$1.mp4" | cut -f1)"; }
hamleYap() {  # tahtadan geçerli takas bul, parmakla kaydır
  adb exec-out screencap -p > /tmp/t.png
  xy=$(python3 araclar/emulator/hamle.py /tmp/t.png 90 660 127.5 2>>"$KAYIT") || { not "hamle bulunamadı"; return 1; }
  set -- $xy; adb shell input swipe $1 $2 $3 $4 180; not "kaydırma $xy"
}

adb install -r "$APK" > /dev/null
adb shell settings put system screen_off_timeout 1800000; adb shell svc power stayon true
adb shell settings put global hide_error_dialogs 1
adb shell pm disable-user --user 0 com.google.android.apps.nexuslauncher > /dev/null 2>&1
sleep 5

# 1) Açılış + ana ekran + ayarlar (sürgü sürükleme) + günlük ödül
kayitBasla
adb shell monkey -p "$PKG" -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1
sleep 14
d 590 1410; sleep 3                       # ayarlar (dişli)
kay 420 510 600 510 900; sleep 1          # müzik sürgüsü sağa
kay 620 620 470 620 900; sleep 1          # sesler sürgüsü sola
d 590 735; sleep 1; d 590 735; sleep 1    # titreşim kapat/aç
d 360 1130; sleep 2                       # kapat
d 360 1410; sleep 4                       # günlük ödül
d 360 1470; sleep 5                       # Aç
d 60 200; sleep 3                         # geri
kayitBitir 1_ana_ayarlar_gunluk

# 2) Harita: parmakla kaydırma, diyar seç, bir taşa dokunma
kayitBasla
d 130 1415; sleep 6                       # harita düğmesi
for i in 1 2 3 4; do kay 360 500 360 1300 500; sleep 1.5; done   # aşağı doğru (eski bölümler)
for i in 1 2; do kay 360 1300 360 400 500; sleep 1.5; done
d 650 230; sleep 4                        # diyar seç
for i in 1 2 3; do kay 360 1200 360 500 400; sleep 1.5; done
d 360 800; sleep 5                        # listeden bir diyar
for i in 1 2 3; do kay 360 500 360 1300 500; sleep 1.5; done
d 60 140; sleep 3                         # geri
kayitBitir 2_harita

# 3) Seviye 1: gerçek parmak kaydırmalarıyla 12 hamle
kayitBasla
bag prismorchard://seviye/1; sleep 4
bag prismorchard://ekran/basla; sleep 5
for i in $(seq 1 12); do hamleYap; sleep 3.5; done
kay 60 440 145 440 180; sleep 3           # olası geçersiz takas (geri dönme animasyonu)
sleep 6
kayitBitir 3_seviye1_kaydirma

# 4) Seviye 9 (gökkuşağı açık): kaydırma + özel parçalar
kayitBasla
bag prismorchard://seviye/9; sleep 4
bag prismorchard://ekran/basla; sleep 5
for i in $(seq 1 14); do hamleYap; sleep 3.5; done
kayitBitir 4_seviye9

# 5) Mekanikli seviyeler bot oynarken (uzay, tren, yılan, şenlik sonu)
for n in 241 411 801 1101; do
  kayitBasla
  bag "prismorchard://seviye/$n"; sleep 4
  bag prismorchard://ekran/basla; sleep 3
  bag prismorchard://ekran/bot
  sleep 150
  kayitBitir "5_bot_$n"
done
adb logcat -d -v time ReactNativeJS:V AndroidRuntime:E '*:S' | grep -E "Error|Exception|FATAL" | head -100 > "$OUT/hatalar.txt"
not "bitti"
exit 0
