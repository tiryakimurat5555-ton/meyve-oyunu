#!/bin/bash
P=com.murat5561.prismorchard; mkdir -p ekran
adb install -r android/app/build/outputs/apk/release/app-release.apk; adb shell settings put global hide_error_dialogs 1; adb logcat -c
adb shell monkey -p $P -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1
for i in 1 2 3 4; do sleep 20; adb exec-out screencap -p > ekran/and_$i.png; done
adb shell input tap 540 420; sleep 12; adb exec-out screencap -p > ekran/and_gece.png
adb shell input keyevent HOME; sleep 4; adb shell monkey -p $P -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1; sleep 10; adb exec-out screencap -p > ekran/and_donus.png
adb logcat -d > ekran/tam.txt; grep -E "GLDENE|ReactNative|FATAL|EXGL|ANR|unknown:|prismorchard" ekran/tam.txt | tail -150 > ekran/and.txt; adb shell "dumpsys activity processes | grep -i -A3 notResponding" >> ekran/and.txt; tail -40 ekran/and.txt
adb shell pidof $P || echo KAPALI
