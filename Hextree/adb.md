# ADB

https://developer.android.com/tools/adb#pm

`adb version`
`adb devices`
`adb -s emulator-5554 shell`
`adb -d shell` to use a single USB device

## Upload to android

`adb push <local_file_on_computer> <target_path_on_device>`
`adb push Desktop/test.png /sdcard/Download/` upload files from windows to android

## Download from android

`adb pull <file_path_on_device> [<optional_target path_on_the_computer>]`
`adb pull /sdcard/Download` download files from android to windows

## To list packages

`adb shell pm list packages` to list all installed packages
`adb shell pm list packages -3` to list all 3rd party packages
`adb shell pm list packages -f | grep translate` to find google translate app
`adb shell pm clear <package_name>` to clear application data without removing the actual application

## To List information of a package

`adb shell dumpsys package <package_name>` to list information of a package

## Install/Uninstall

`adb install <path to .apk in windows>` to install apk
`adb uninstall <package_name>` to uninstall specific application
`adb -t 1 install .\base.apk` when there are multiple emulators `adb devices -l` select which one to use

## Start Intent

`adb shell am start io.hextree.flagproject/.MainActivity`

## Logcat

`adb logcat`
`adb logcat -v brief` remove timestamp and condense
Severities
V: Verbose
D: Debug
I: Info
W: Warning
E: Error
F: Fatal
S: Silent => to filter out error logs

`adb logcat -v brief "MainActivity:V *:S` to only log MainActivity's log

## Getting APKs from a device (Noa all APKs works)

1. `adb shell pm list packages -3` to list 3rd party package name
2. `adb shell pm path <package_name>` to get the APK path
3. `adb pull <path_to_apk>` to pull APK from the mobile phone
4. Change the pulled APK file extension to .zip or use adex

## Wireshark PCAP

`emulator -tcpdump packets.cap -avd Emulator_API_34`
`C:\Users\buumu8\AppData\Local\Android\Sdk\emulator\emulator.exe -avd Medium_Phone_API_35`

## Install system certificate as root (using adb shell and adb root)

### Backup the existing system certificates to the user certs folder

cp /system/etc/security/cacerts/\* /data/misc/user/0/cacerts-added/

### Create the in-memory mount on top of the system certs folder

mount -t tmpfs tmpfs /system/etc/security/cacerts

### copy all system certs and our user cert into the tmpfs system certs folder

cp /data/misc/user/0/cacerts-added/\* /system/etc/security/cacerts/

### Fix any permissions & selinux context labels

chown root:root /system/etc/security/cacerts/_
chmod 644 /system/etc/security/cacerts/_
chcon u:object_r:system_file:s0 /system/etc/security/cacerts/\*
