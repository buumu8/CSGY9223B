Java.perform(() => {
  let ExampleClass = Java.use("io.hextree.fridatarget.ExampleClass");
  let ExampleInstance = ExampleClass.$new();
  console.log(ExampleInstance.returnDecryptedString());
  console.log(ExampleInstance.returnDecryptedStringIfPasswordCorrect("VerySecret"));

  let FlagClass = Java.use("io.hextree.fridatarget.FlagClass");
  let FlagInstance = FlagClass.$new();
  console.log(FlagInstance.flagFromStaticMethod());
  console.log(FlagInstance.flagFromInstanceMethod());
  console.log(FlagInstance.flagIfYouCallMeWithSesame("Sesame"));
});
