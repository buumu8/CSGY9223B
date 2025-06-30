Java.perform(() => {
  let InterceptionFragment = Java.use("io.hextree.fridatarget.ui.InterceptionFragment");
  InterceptionFragment["license_check_2"].implementation = function () {
    console.log(`InterceptionFragment.license_check_2 is called`);
    let FlagCryptor = Java.use("io.hextree.fridatarget.FlagCryptor");
    let flag = FlagCryptor.decode("VUtHe3ZhZ3JlcHJjZ3ZhdC1ndnpyLXZmLXJuZmx9");
    console.log(flag);
    this["license_check_2"]();
  };
});
