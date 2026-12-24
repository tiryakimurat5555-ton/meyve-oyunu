#!/bin/bash
# Emülatörde deneme paketini kurar, ekranları sırayla açıp görüntü alır → ekran/
set -u
APK="$1"
PKG=com.murat5561.prismorchard
OUT=ekran
mkdir -p "$OUT"
KAYIT="$OUT/kayit.txt"
: > "$KAYIT"
not() { echo "$(date +%H:%M:%S) $*" | tee -a "$KAYIT"; }
cek() {
  adb shell am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS > /dev/null 2>&1
  adb exec-out screencap -p > "$OUT/$1.png" 2>/dev/null
}
bag() { adb shell am start -a android.intent.action.VIEW -d "$1" "$PKG" > /dev/null 2>&1; }
canli() { adb shell pidof "$PKG" > /dev/null 2>&1; }
dokun() {  # metni/açıklaması içeren öğeye dokun
  adb shell uiautomator dump /sdcard/u.xml > /dev/null 2>&1
  adb pull /sdcard/u.xml /tmp/u.xml > /dev/null 2>&1
  local xy
  xy=$(python3 araclar/emulator/bul.py /tmp/u.xml "$1") || { not "BULUNAMADI: $1"; return 1; }
  adb shell input tap $xy
}
ac() {  # uygulama çöktüyse yeniden aç
  if ! canli; then
    not "UYGULAMA KAPALI → yeniden açılıyor"
    adb shell monkey -p "$PKG" -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1
    sleep 10
  fi
}

adb install -r "$APK" | tee -a "$KAYIT"
adb shell settings put system screen_off_timeout 1800000
adb shell svc power stayon true
# Yavaş emülatörde "Pixel Launcher yanıt vermiyor" penceresi ekranı kapatıyordu
adb shell settings put global hide_error_dialogs 1
adb shell pm disable-user --user 0 com.google.android.apps.nexuslauncher > /dev/null 2>&1
adb shell am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS > /dev/null 2>&1
sleep 5
adb logcat -c
adb logcat -v time ReactNativeJS:V ReactNative:W AndroidRuntime:E '*:S' > "$OUT/logcat.txt" 2>&1 &
LOGPID=$!

adb shell monkey -p "$PKG" -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1
sleep 1.2; cek 000_acilis_a
sleep 1.2; cek 000_acilis_b
sleep 10; cek 001_ana
not "ana ekran"

bag prismorchard://ekran/ayarlar; sleep 3; cek 002_ayarlar
bag prismorchard://ekran/hesap; sleep 3; cek 003_bulut_kaydi
bag prismorchard://ekran/gunluk; sleep 4; cek 004_gunluk
bag prismorchard://ekran/harita; sleep 5; cek 005_harita
dokun "Diyar seç" && { sleep 3; cek 006_diyar_sec; }
bag prismorchard://ekran/ana; sleep 3

if [ -n "${SEVIYELER:-}" ]; then
  LISTE="$SEVIYELER"
else
  LISTE="$(seq 1 10 1091) 1101 1111 1201 2001 3001 4001 5001 6101 8001 10001 12791 12800"
fi

for n in $LISTE; do
  ac
  ad=$(printf "s%05d" "$n")
  bag "prismorchard://seviye/$n"
  sleep 3.5
  cek "${ad}_a_giris"
  bag prismorchard://ekran/basla
  sleep 4.5
  cek "${ad}_b_tahta"
  canli || not "ÇÖKTÜ: seviye $n"
done
not "seviyeler bitti"

# Duraklat kartı ve otomatik oyun (efektler, sonuç kartı)
ac
bag prismorchard://seviye/1; sleep 3.5; bag prismorchard://ekran/basla; sleep 4
bag prismorchard://ekran/durakla; sleep 2; cek 900_duraklat; bag prismorchard://ekran/devam; sleep 2
bag prismorchard://ekran/bot
for i in $(seq 1 14); do sleep 6; cek "$(printf '901_bot_%02d' "$i")"; done
bag prismorchard://seviye/245; sleep 3.5; bag prismorchard://ekran/basla; sleep 3
for i in $(seq 1 10); do sleep 6; cek "$(printf '902_bot245_%02d' "$i")"; done

# Sonucu resimli paylaşma: kart + telefonun paylaşma penceresi
bag prismorchard://ekran/botsuz; sleep 1; bag prismorchard://ekran/ana; sleep 4; bag prismorchard://ekran/paylas
for i in 1 2 3 4 5 6; do sleep 2; adb exec-out screencap -p > "$OUT/903_paylas_$i.png"; done
grep -a PAYLASIM "$OUT/logcat.txt" | tee -a "$KAYIT"
adb shell input keyevent 4

kill $LOGPID 2>/dev/null
grep -E "Error|Exception|FATAL|Warning" "$OUT/logcat.txt" | head -200 > "$OUT/hatalar.txt"
not "bitti; hata satırı: $(wc -l < "$OUT/hatalar.txt")"
exit 0
