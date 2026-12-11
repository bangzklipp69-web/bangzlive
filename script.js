// Bangzlive donation page settings
// Change this number if your mobile money recipient number changes.
const RECIPIENT_NUMBER = "0779199835";

const amountButtons = document.querySelectorAll(".amount");
const customAmount = document.getElementById("customAmount");
const statusMessage = document.getElementById("statusMessage");
const copyButton = document.getElementById("copyNumber");
const donateButton = document.getElementById("donateButton");

let selectedAmount = 5000;

function formatUGX(value) {
  return new Intl.NumberFormat("en-UG").format(value);
}

function setSelectedAmount(value) {
  selectedAmount = Number(value) || 0;
  amountButtons.forEach(button => {
    button.classList.toggle("selected", Number(button.dataset.amount) === selectedAmount);
  });
  customAmount.value = "";
  statusMessage.textContent = selectedAmount >= 500
    ? `Your selected support amount: UGX ${formatUGX(selectedAmount)}.`
    : "Please choose at least UGX 500.";
}

amountButtons.forEach(button => {
  button.addEventListener("click", () => setSelectedAmount(button.dataset.amount));
});

customAmount.addEventListener("input", () => {
  amountButtons.forEach(button => button.classList.remove("selected"));
  selectedAmount = Number(customAmount.value);
  statusMessage.textContent = selectedAmount >= 500
    ? `Your selected support amount: UGX ${formatUGX(selectedAmount)}.`
    : "Enter an amount of at least UGX 500.";
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(RECIPIENT_NUMBER);
    copyButton.textContent = "Copied!";
    window.setTimeout(() => copyButton.textContent = "Copy number", 1600);
  } catch {
    statusMessage.textContent = `Mobile Money number: ${RECIPIENT_NUMBER}`;
  }
});

donateButton.addEventListener("click", () => {
  if (!Number.isFinite(selectedAmount) || selectedAmount < 500) {
    statusMessage.textContent = "Please select or enter an amount of at least UGX 500.";
    return;
  }
  statusMessage.textContent =
    `Thank you! Please send UGX ${formatUGX(selectedAmount)} to ${RECIPIENT_NUMBER} using your mobile money menu. Confirm the recipient name before sending.`;
});

// Keep the displayed number synchronized with the setting above.
document.getElementById("recipientNumber").textContent =
  RECIPIENT_NUMBER.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
