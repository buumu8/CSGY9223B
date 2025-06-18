# ADB

https://developer.android.com/tools/adb#pm

`adb version`
`adb push <local_file_on_computer> <target_path_on_device>`
`adb push Desktop/test.png /sdcard/Downloads/` upload files from windows to android
`adb pull <file_path_on_device> [<optional_target path_on_the_computer>]`
`adb pull /sdcard/Downloads` download files from android to windows
`adb install <path to .apk>` to install apk
`adb shell pm list packages` to list all installed packages
`adb shell pm list packages -3` to list all 3rd party packages
`adb shell pm clear <package_name>` to clear application data without removing the actual application
`adb shell dumpsys package <package_name>` to list information of a package
`adb uninstall <package_name>` to uninstall specific application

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
