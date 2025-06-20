# APKTOOL

To extract APKs and Disassembling them

`apktool d io.hextree.reversingexample.apk`

Get smali files

- Smali files: Assembler for Dalvik Bytecode
- Baksmali: Disassembler for Dalvik Bytecode

## Repacking APKs

https://stackoverflow.com/questions/10930331/how-to-sign-an-already-compiled-apk

1. Go to the apktool created folder
2. run `apktool b` to rebuild after code changes
3. After rebuilt completed, apktool will create `dist` folder. However the new APK will not be signed
4. Generate keystore `keytool -genkey -v -keystore my.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias app` This is a file that will contain our signing key. When hacking it's not important to keep this in a safe place, however if you were signing production apps you would want to make sure to keep that key both safe and secure. To generate a `research.keystore` with akey named `research_key`, run `keytool -genkey -v -keystore research.keystore -alias research_key -keyalg RSA -keysize 2048 -validity 10000`. You can leave everything on default, and just confirm that the information is correct with yes. Keytool comes with JVM. On windows, path is `C:\Program Files\Java\jdk-22\bin`
5. `zipalign -p 16 my.apk my-aligned.apk`. Zipalign is a zip archive alignment tool that helps ensure that all uncompressed files in the archive are aligned relative to the start of the file. Zipalign comes with android studio. on windows path is `C:\Users\buumu8\AppData\Local\Android\Sdk\build-tools\35.0.0`. Caution `zipalign` must be used before apksigner.
6. For build-tools 24.0.2 or older use jarsigner. `jarsigner -verbose -keystore research.keystore app.apk research_key`
   For build-tools 24.0.3 and newer use `apksigner sign --ks-key-alias alias_name --ks my.keystore my-app.apk`. apksigner lets you sign APKs and confirm that an APK's signature will be verified successfully on all versions of the Android platform supported by that APK.

or

```Shell
$ apktool b
$ [...]/build-tools/34.0.0/zipalign -p -f -v 4 ./dist/<apktool_build>.apk aligned.apk
$ [...]/build-tools/34.0.0/apksigner sign --ks ./research.keystore ./aligned.apk
```

## Error on Repacking

`INSTALL_PARSE_FAILED_NO_CERTIFICATES: `
There is still something wrong with the signature. Maybe you tried to install an unsigned apk or the chosen algorithm (eg. SHA1) gets rejected.

`INSTALL_FAILED_INVALID_APK: Failed to extract native libraries`

This error occurs with some versions of apktool if the app contains native-libraries. To fix it, edit the AndroidManifest.xml so that extractNativeLibs is set to true. Afterwards you need to repackage and re-sign your APK.

`INSTALL_FAILED_UPDATE_INCOMPATIBLE`: Package io.hextree.reversingexample signatures do not match previously installed version; ignoring!

You will get this message if a version of the app signed with a different key is installed on the device. The simple solution is to delete the existing app.
