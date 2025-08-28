function getNumbers() {
  let num1 = parseFloat(document.getElementById('number1').value);
  let num2 = parseFloat(document.getElementById('number2').value);
  return [num1, num2];
}

function displayResult(value) {
  document.getElementById('result').textContent = isNaN(value) ? "Invalid input" : value;
}

function add() {
  let [a, b] = getNumbers();
  displayResult(a + b);
}

function subtract() {
  let [a, b] = getNumbers();
  displayResult(a - b);
}

function multiply() {
  let [a, b] = getNumbers();
  displayResult(a * b);
}

function divide() {
  let [a, b] = getNumbers();
  if (b === 0) {
    displayResult("Cannot divide by zero");
  } else {
    displayResult(a / b);
  }
}

function square() {
  let a = parseFloat(document.getElementById('number1').value);
  displayResult(a * a);
}

function cube() {
  let a = parseFloat(document.getElementById('number1').value);
  displayResult(a * a * a);
}
