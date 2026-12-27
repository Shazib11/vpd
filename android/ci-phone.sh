#!/bin/bash
# এমুলেটরে: সব পাতা ঘোরে, তারপর আসল (ছোট করা) রিলিজ অ্যাপ খুলে দেখে বন্ধ হয় কি না
set -x
mkdir -p shots
adb shell settings put global hide_error_dialogs 1
adb install -r out/app-debug.apk && adb install -r out/app-debug-androidTest.apk
adb shell am instrument -w com.vpdproperties.app.test/androidx.test.runner.AndroidJUnitRunner | tee shots/test.txt
adb pull /sdcard/Android/data/com.vpdproperties.app/files/shots/. shots/
adb exec-out screencap -p > shots/99-last.png
adb logcat -d -b crash | tee shots/crash.txt | head -40
adb logcat -d -s WALK | grep -E 'Tag:|Text =|ContentDesc' | cut -c1-220 | head -90
adb shell dumpsys window | grep mCurrentFocus
adb uninstall com.vpdproperties.app
[ "$(adb shell getprop ro.build.version.sdk | tr -d '\r')" ] || exit 1
BT=$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1)
keytool -genkeypair -keystore t.jks -storepass testtest -keypass testtest -alias t -keyalg RSA -keysize 2048 -validity 100 -dname CN=t
"$BT/zipalign" -p -f 4 out/app-release.apk r.apk && "$BT/apksigner" sign --ks t.jks --ks-pass pass:testtest r.apk
adb install -r r.apk && adb logcat -c
# আসল অ্যাপে শুরুর পর্দা চলে ও নিজে সরে যায় কি না
# অ্যান্ড্রয়েড ১৬-র এমুলেটর অ্যানিমেশন চালু রেখে ছবি তুললে নিজেই আটকে যায়, তাই সেখানে বন্ধ
[ "$(adb shell getprop ro.build.version.sdk | tr -d '\r')" -lt 30 ] && adb shell settings put global animator_duration_scale 1
adb shell am start -W -n com.vpdproperties.app/.MainActivity | tee shots/start.txt
sleep 12
# পর্দা সরে গেছে; সফটওয়্যারে আঁকা এমুলেটর যেন চাপে বন্ধ না হয়
adb shell settings put global animator_duration_scale 0
sleep 12
timeout 90 adb exec-out screencap -p > shots/90-release.png
adb logcat -d -b crash > shots/crash-release.txt
PID=$(adb shell pidof com.vpdproperties.app | tr -d '\r')
[ -n "$PID" ] && [ ! -s shots/crash-release.txt ] && grep -q "^OK (" shots/test.txt
