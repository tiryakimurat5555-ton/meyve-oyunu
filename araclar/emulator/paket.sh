#!/bin/bash
P=com.murat5561.prismorchard; mkdir -p ekran
adb install -r android/app/build/outputs/apk/release/app-release.apk; adb shell settings put global hide_error_dialogs 1; adb shell pm grant $P android.permission.POST_NOTIFICATIONS; adb logcat -c
adb shell monkey -p $P -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1
sleep 14; adb exec-out screencap -p > ekran/and_1.png; adb shell input tap 540 1300; sleep 4; adb exec-out screencap -p > ekran/and_gizli.png
adb shell input keyevent HOME; sleep 40; adb shell cmd statusbar expand-notifications; sleep 5; adb exec-out screencap -p > ekran/and_bildirim.png
adb shell dumpsys notification --noredact | grep -A3 -iE "prism_bildirim|mSound=.*prism|hatirlatma|duyuru" | head -60 > ekran/bildirim.txt
adb logcat -d > ekran/tam.txt; grep -E "PKDENE|FATAL|correct constructor|prism_bildirim" ekran/tam.txt | tee ekran/and.txt
cat ekran/bildirim.txt
