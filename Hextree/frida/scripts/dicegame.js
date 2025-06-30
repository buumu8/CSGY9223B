Java.perform(() => {
  var DiceGameFragment = Java.use("io.hextree.fridatarget.ui.DiceGameFragment");
  DiceGameFragment.randomDice.implementation = function () {
    this.randomDice();
    return 5;
  };
});
