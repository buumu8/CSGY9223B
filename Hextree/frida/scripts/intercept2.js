Java.perform(() => {
  let InterceptionFragment = Java.use("io.hextree.fridatarget.ui.InterceptionFragment");
  InterceptionFragment["license_check"].implementation = function () {
    console.log(`InterceptionFragment.license_check is called`);
    let FlagCryptor = Java.use("io.hextree.fridatarget.FlagCryptor");
    FlagCryptor["decode"].implementation = function (encodedString) {
      console.log(`FlagCryptor.decode is called: encodedString=${encodedString}`);
      let result = this["decode"](encodedString);
      console.log(`FlagCryptor.decode result=${result}`);
      return result;
    };
    FlagCryptor.decode("VUtHe3NldnFuLWVieXl2YXQtZ3VyLXF2cHJ9");
    this.function_to_intercept("");
    return false;
  };
});
