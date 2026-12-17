#!/bin/bash
# iPhone simülatöründe (SE + Pro Max) deneme paketini kurar, ekranları çeker → ekran/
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
cihaz() { xcrun simctl list devicetypes | grep -E "$1" | tail -1 | grep -o 'com.apple.CoreSimulator.SimDeviceType[^)]*'; }
if [ -n "${SEVIYELER:-}" ]; then LISTE="$SEVIYELER"; else LISTE="1 5 11 91 241 491 871 1101 6101 12800"; fi

for ON in "se:iPhone SE" "max:iPhone [0-9]+ Pro Max"; do
  K=${ON%%:*}; DESEN=${ON#*:}
  TIP=$(cihaz "$DESEN")
  [ -z "$TIP" ] && { not "CİHAZ YOK: $DESEN"; continue; }
  U=$(xcrun simctl create "deneme-$K" "$TIP" "$RT")
  not "$K: $TIP $U"
  xcrun simctl boot "$U"; xcrun simctl bootstatus "$U" -b > /dev/null 2>&1
  xcrun simctl install "$U" "$APP" || { not "KURULAMADI"; continue; }
  cek() { xcrun simctl io "$U" screenshot "$OUT/${K}_$1.png" > /dev/null 2>&1; }
  bag() { xcrun simctl openurl "$U" "$1" > /dev/null 2>&1; }
  canli() { xcrun simctl spawn "$U" launchctl list 2>/dev/null | grep -q "$PKG"; }
  xcrun simctl launch "$U" "$PKG" > /dev/null
  sleep 1.5; cek 000_acilis
  sleep 14; cek 001_ana
  bag prismorchard://ekran/ayarlar; sleep 3; cek 002_ayarlar
  bag prismorchard://ekran/hesap; sleep 3; cek 003_bulut_kaydi
  bag prismorchard://ekran/gunluk; sleep 4; cek 004_gunluk
  bag prismorchard://ekran/harita; sleep 5; cek 005_harita
  bag prismorchard://ekran/ana; sleep 3
  for n in $LISTE; do
    ad=$(printf "s%05d" "$n")
    bag "prismorchard://seviye/$n"; sleep 4; cek "${ad}_a_giris"
    bag prismorchard://ekran/basla; sleep 5; cek "${ad}_b_tahta"
    canli || { not "ÇÖKTÜ: $K seviye $n"; xcrun simctl launch "$U" "$PKG" > /dev/null; sleep 12; }
  done
  bag prismorchard://seviye/1; sleep 4; bag prismorchard://ekran/basla; sleep 4
  bag prismorchard://ekran/durakla; sleep 2; cek 900_duraklat; bag prismorchard://ekran/devam; sleep 2
  bag prismorchard://ekran/bot
  for i in 1 2 3 4 5 6; do sleep 7; cek "901_bot_$i"; done
  xcrun simctl spawn "$U" log show --last 30m --predicate "process == \"$(basename "$APP" .app)\" AND messageType == error" 2>/dev/null | tail -100 > "$OUT/${K}_hatalar.txt"
  xcrun simctl shutdown "$U"
  not "$K bitti"
done
exit 0
