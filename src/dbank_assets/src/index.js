import { dbank } from "../../declarations/dbank";

document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const button = document.getElementById("submit-btn");

  const inputAmount = document.getElementById("input-amount");
  const withdrawalAmount = document.getElementById("withdrawal-amount");

  if (!inputAmount || !withdrawalAmount) {
    console.error("Form inputs not found");
    return false;
  }

  const topUpAmount = parseFloat(inputAmount.value) || 0;
  const withdrawAmount = parseFloat(withdrawalAmount.value) || 0;

  button.setAttribute("disabled", true);

  try {
    if (topUpAmount > 0) {
      await dbank.topUp(topUpAmount);
    }
    if (withdrawAmount > 0) {
      await dbank.withdraw(withdrawAmount);
    }
    
    // Fetch and display the updated balance
    const newBalance = await dbank.getBalance();
    document.getElementById("value").innerText = newBalance.toFixed(2);
  } catch (error) {
    console.error("Transaction failed:", error);
  }

  button.removeAttribute("disabled");
  inputAmount.value = "";
  withdrawalAmount.value = "";

  return false;
});
