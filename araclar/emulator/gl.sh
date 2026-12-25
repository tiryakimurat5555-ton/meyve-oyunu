#!/bin/bash
P=com.murat5561.prismorchard; mkdir -p ekran
adb install -r android/app/build/outputs/apk/release/app-release.apk; adb shell settings put global hide_error_dialogs 1; adb logcat -c
adb shell monkey -p $P -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1
for i in 1 2 3; do sleep 15; adb exec-out screencap -p > ekran/and_$i.png; done
adb shell input tap 540 420; sleep 12; adb exec-out screencap -p > ekran/and_gece.png
adb shell input keyevent HOME; sleep 4; adb shell monkey -p $P -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1; sleep 10; adb exec-out screencap -p > ekran/and_donus.png
adb logcat -d | grep -E "GLDENE|AndroidRuntime|FATAL|EXGL" | tee ekran/and.txt | tail -40
adb shell pidof $P || echo KAPALI
