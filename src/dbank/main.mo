import Debug "mo:base/Debug";

actor DBank{
  var currentValue: Float = 300;

  public func topUp(amount: Float) {
    currentValue += amount;
    Debug.print(debug_show(currentValue));
  };

  public func withdraw(amount: Float) {
    if (currentValue >= amount) {
      currentValue -= amount;
    } else {
      Debug.print("Insufficient balance");
    };
    Debug.print(debug_show(currentValue));
  };

  public query func getBalance(): async Float {
    return currentValue;
  };
}