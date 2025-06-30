# Frida

`pip install frida-tools`

`frida --version`

### For non rooted devices, we will use objection unpack apk first

to inject Frida into an APK we can use Objection

`objection patchapk -s apk_name.apk` this will generate `apk_name.objection.apk` which is fully extracted, patched,repacked, aligned and signed

`frida -U <name of the apk>` to start application

### For rooted device (Android 14)

`xz -d frida-server-16.2.1-android-arm64.xz` to unzip to a result of .so

`adb root`
`adb push frida-server-16.2.1-android-arm64 /data/local/tmp`
`adb shell`
`cd /data/local/tmp`
`chmod +x frida-server-16.2.1-android-arm64`
`./frida-server-16.2.1-android-arm64`

`frida -U FridaTarget` to open Fride REPL (Read-Eval-Print-Loop) which is a JavaScript Interpreter, to create multi-line satements, suffix each line with a backslash(\)

### Frida REPL

```(JavaScript)
for(var i=0; i < 5; i++) { console.log(i); }
for(var i=0; i < 5; i++) {\
    console.log(i);\
}
```

`frida -U -l test.js FridaTarget` to load scripts with Frida
built in functions in Frida REPL starts with %
`frida -U -l test.js FridaTarget --no-auto-reload` to disable auto reload
`%reload` to manually reload all scripts
`%autoreload on/off` to enable/disable auto-reload

## Frida-Trace

- to trace calls in the application
- needs to insrument each function
- syntax `classname!methodname`. e.g. `io.hextree.Class!button_click_handler`
- supports wildcards `io.hextree.*!*` or `*!*password*`
- `frida-trace -U -j 'io.hextree.*!*' FridaTarget`
- `frida-trace -U -j 'io.hextree.*!*' -J '*AnnoyingClass!*' FridaTarget` to exclude AnnoyingClass
- `frida-trace -U -I 'libhextree.so' -j 'io.hextree.*!*' FridaTarget` to trace into native objects (jni classes) by specifying -I option


# Objection

`pip install objection`

`objection`
