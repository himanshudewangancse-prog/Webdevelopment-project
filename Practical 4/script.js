const firstNumberInput = document.querySelector("#number-one");
const secondNumberInput = document.querySelector("#number-two");
const resultDisplay = document.querySelector("#result");

const operations = {
  add: (first, second) => first + second,
  subtract: (first, second) => first - second,
  multiply: (first, second) => first * second,
  divide: (first, second) => first / second,
};

document.querySelector(".operations").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-operation]");
  if (!button) return;

  const firstValue = firstNumberInput.value.trim();
  const secondValue = secondNumberInput.value.trim();
  if (firstValue === "" || secondValue === "") {
    resultDisplay.textContent = "Please enter both numbers.";
    return;
  }

  const first = Number(firstValue);
  const second = Number(secondValue);
  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    resultDisplay.textContent = "Please enter valid numbers.";
    return;
  }

  const operation = button.dataset.operation;
  if (operation === "divide" && second === 0) {
    resultDisplay.textContent = "Cannot divide by zero.";
    return;
  }

  const calculate = operations[operation];
  if (!calculate) return;

  const result = calculate(first, second);
  resultDisplay.textContent = Number.isFinite(result)
    ? `Result: ${result}`
    : "The result is outside the supported number range.";
});
