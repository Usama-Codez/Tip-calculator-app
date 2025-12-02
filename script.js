// Get DOM elements
const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const customTipInput = document.getElementById("custom-tip");
const tipButtons = document.querySelectorAll(".tip-btn");
const tipAmountDisplay = document.getElementById("tip-amount");
const totalAmountDisplay = document.getElementById("total-amount");
const resetBtn = document.getElementById("reset-btn");
const peopleError = document.getElementById("people-error");

// State variables
let billValue = 0;
let tipPercentage = 0;
let numberOfPeople = 0;

// Initialize the calculator
function init() {
  // Add event listeners
  billInput.addEventListener("input", handleBillInput);
  peopleInput.addEventListener("input", handlePeopleInput);
  customTipInput.addEventListener("input", handleCustomTipInput);
  resetBtn.addEventListener("click", handleReset);

  // Add click listeners to tip buttons
  tipButtons.forEach((button) => {
    button.addEventListener("click", () => handleTipButtonClick(button));
  });
}

// Handle bill input
function handleBillInput(e) {
  billValue = parseFloat(e.target.value) || 0;
  calculateTip();
  toggleResetButton();
}

// Handle people input
function handlePeopleInput(e) {
  const value = parseFloat(e.target.value);

  // Validate input
  if (value === 0 || (e.target.value !== "" && value < 1)) {
    peopleInput.classList.add("error");
    peopleError.classList.add("show");
    numberOfPeople = 0;
  } else {
    peopleInput.classList.remove("error");
    peopleError.classList.remove("show");
    numberOfPeople = value || 0;
  }

  calculateTip();
  toggleResetButton();
}

// Handle tip button click
function handleTipButtonClick(button) {
  // Remove active class from all buttons
  tipButtons.forEach((btn) => btn.classList.remove("active"));

  // Add active class to clicked button
  button.classList.add("active");

  // Clear custom tip input
  customTipInput.value = "";

  // Set tip percentage
  tipPercentage = parseFloat(button.dataset.tip);

  calculateTip();
  toggleResetButton();
}

// Handle custom tip input
function handleCustomTipInput(e) {
  // Remove active class from all buttons
  tipButtons.forEach((btn) => btn.classList.remove("active"));

  // Set tip percentage
  tipPercentage = parseFloat(e.target.value) || 0;

  calculateTip();
  toggleResetButton();
}

// Calculate tip and total
function calculateTip() {
  // Validate inputs
  if (billValue <= 0 || numberOfPeople <= 0 || tipPercentage < 0) {
    return;
  }

  // Calculate tip per person
  const tipAmount = (billValue * (tipPercentage / 100)) / numberOfPeople;

  // Calculate total per person
  const totalAmount = billValue / numberOfPeople + tipAmount;

  // Update display
  tipAmountDisplay.textContent = `$${tipAmount.toFixed(2)}`;
  totalAmountDisplay.textContent = `$${totalAmount.toFixed(2)}`;
}

// Reset calculator
function handleReset() {
  // Reset state
  billValue = 0;
  tipPercentage = 0;
  numberOfPeople = 0;

  // Reset inputs
  billInput.value = "";
  peopleInput.value = "";
  customTipInput.value = "";

  // Remove active class from buttons
  tipButtons.forEach((btn) => btn.classList.remove("active"));

  // Remove error state
  peopleInput.classList.remove("error");
  peopleError.classList.remove("show");

  // Reset display
  tipAmountDisplay.textContent = "$0.00";
  totalAmountDisplay.textContent = "$0.00";

  // Disable reset button
  resetBtn.disabled = true;
}

// Toggle reset button state
function toggleResetButton() {
  if (billValue > 0 || numberOfPeople > 0 || tipPercentage > 0) {
    resetBtn.disabled = false;
  } else {
    resetBtn.disabled = true;
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", init);
