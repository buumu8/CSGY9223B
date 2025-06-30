Java.perform(() => {
  let FragmentClass = Java.use("androidx.fragment.app.Fragment");
  FragmentClass.onResume.implementation = function () {
    console.log("Fragment resumed:", this.getClass().getName());
    // Call original onResume method
    this.onResume();
  };
});
