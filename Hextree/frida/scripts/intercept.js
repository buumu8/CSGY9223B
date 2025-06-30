Java.perform(() => {
  var InterceptionFragment = Java.use("io.hextree.fridatarget.ui.InterceptionFragment");
  InterceptionFragment.function_to_intercept.implementation = function (argument) {
    console.log("function called with:", argument);
    this.function_to_intercept(argument);
    return "SOMETHING DIFFERENT";
  };
});
