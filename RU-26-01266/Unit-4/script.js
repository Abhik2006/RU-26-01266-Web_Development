const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDisplay = document.getElementById("resultDisplay");

function getInputs() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    if (isNaN(a) || isNaN(b)) {
        resultDisplay.textContent = "Please enter both numbers.";
        return null;
    }
    return { a, b };
}

function addNumbers(a, b) {
    return a + b;
}

function subtractNumbers(a, b) {
    return a - b;
}

function multiplyNumbers(a, b) {
    return a * b;
}

function divideNumbers(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero!";
    }
    return a / b;
}

document.getElementById("addBtn").addEventListener("click", function () {
    const values = getInputs();
    if (values) {
        resultDisplay.textContent = addNumbers(values.a, values.b);
    }
});

document.getElementById("subBtn").addEventListener("click", function () {
    const values = getInputs();
    if (values) {
        resultDisplay.textContent = subtractNumbers(values.a, values.b);
    }
});

document.getElementById("mulBtn").addEventListener("click", function () {
    const values = getInputs();
    if (values) {
        resultDisplay.textContent = multiplyNumbers(values.a, values.b);
    }
});

document.getElementById("divBtn").addEventListener("click", function () {
    const values = getInputs();
    if (values) {
        resultDisplay.textContent = divideNumbers(values.a, values.b);
    }
});