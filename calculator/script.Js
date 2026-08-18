const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

const buttons = document.querySelectorAll("button");

let currentNumber = "";
let previousNumber = "";
let operation = null;


// Update the calculator display
function updateDisplay() {

    currentDisplay.textContent =
        currentNumber || "0";

    previousDisplay.textContent =
        previousNumber && operation
            ? `${previousNumber} ${getOperationSymbol(operation)}`
            : "";
}


// Convert programming operators into calculator symbols
function getOperationSymbol(operator) {

    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷",
        "%": "%"
    };

    return symbols[operator] || operator;
}


// Add a number or decimal point
function addNumber(number) {

    if (number === "." && currentNumber.includes(".")) {
        return;
    }

    currentNumber += number;

    updateDisplay();
}


// Select an operation
function chooseOperation(operator) {

    if (currentNumber === "" && previousNumber === "") {
        return;
    }

    if (previousNumber !== "" && currentNumber !== "") {
        calculate();
    }

    if (currentNumber !== "") {
        previousNumber = currentNumber;
        currentNumber = "";
    }

    operation = operator;

    updateDisplay();
}


// Calculate the result
function calculate() {

    if (
        previousNumber === "" ||
        currentNumber === "" ||
        operation === null
    ) {
        return;
    }

    const firstNumber = parseFloat(previousNumber);
    const secondNumber = parseFloat(currentNumber);

    let result;

    switch (operation) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":

            if (secondNumber === 0) {
                currentNumber = "Error";
                previousNumber = "";
                operation = null;

                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;

        case "%":
            result = firstNumber % secondNumber;
            break;
    }

    currentNumber = String(
        Math.round(result * 100000000) / 100000000
    );

    previousNumber = "";
    operation = null;

    updateDisplay();
}


// Clear calculator
function clearCalculator() {

    currentNumber = "";
    previousNumber = "";
    operation = null;

    updateDisplay();
}


// Delete last digit
function deleteNumber() {

    currentNumber =
        currentNumber.slice(0, -1);

    updateDisplay();
}


// Button clicks
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            clearCalculator();
            return;
        }

        if (action === "delete") {
            deleteNumber();
            return;
        }

        if (action === "calculate") {
            calculate();
            return;
        }

        if (["+", "-", "*", "/", "%"].includes(value)) {
            chooseOperation(value);
            return;
        }

        addNumber(value);
    });

});


// Keyboard support
document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "."
    ) {
        addNumber(key);
    }

    if (
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "%"
    ) {
        chooseOperation(key);
    }

    if (key === "Enter" || key === "=") {
        calculate();
    }

    if (key === "Backspace") {
        deleteNumber();
    }

    if (key === "Escape") {
        clearCalculator();
    }

});