if (parseInt(Java.androidVersion) < 10) {
  console.log("Warning: Only tested with Android versions 10 and up!");
} else {
  console.log(`Android version is ${Java.androidVersion}`);
}
