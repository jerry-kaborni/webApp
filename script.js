const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const buttons = document.querySelector(".buttons");

const operators = ["+", "-", "*", "/"];
let expression = "";
let justEvaluated = false;

function isOperator(char) {
    return operators.includes(char);
}

function getLastNumberPart(input) {
    const parts = input.split(/[+\-*/]/);
    return parts[parts.length - 1];
}

function sanitizeExpression(input) {
    if (input === "") {
        return "";
    }

    return input.replace(/\u00d7/g, "*").replace(/\u00f7/g, "/");
}

function canEvaluate(input) {
    if (!input) {
        return false;
    }

    const trimmed = sanitizeExpression(input).trim();
    if (!trimmed) {
        return false;
    }

    const lastChar = trimmed[trimmed.length - 1];
    return !isOperator(lastChar) && lastChar !== ".";
}

function evaluateExpression(input) {
    const safeInput = sanitizeExpression(input);

    if (!canEvaluate(safeInput)) {
        return null;
    }

    // The expression is built only from calculator buttons, so eval input is constrained.
    const value = Function(`"use strict"; return (${safeInput})`)();

    if (!Number.isFinite(value)) {
        return "Error";
    }

    return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(8)));
}

function updateDisplay() {
    expressionDisplay.textContent = expression || "0";

    const preview = evaluateExpression(expression);
    if (preview === null) {
        resultDisplay.textContent = expression === "" ? "0" : resultDisplay.textContent;
        return;
    }

    resultDisplay.textContent = preview;
}

function appendNumberOrDot(value) {
    if (justEvaluated) {
        expression = "";
        justEvaluated = false;
    }

    const currentPart = getLastNumberPart(expression);

    if (value === ".") {
        if (currentPart.includes(".")) {
            return;
        }

        if (currentPart === "") {
            expression += "0";
        }
    }

    expression += value;
}

function appendOperator(operator) {
    if (expression === "") {
        if (operator === "-") {
            expression = "-";
        }
        return;
    }

    const lastChar = expression[expression.length - 1];

    if (isOperator(lastChar)) {
        expression = expression.slice(0, -1) + operator;
        return;
    }

    expression += operator;
    justEvaluated = false;
}

function clearAll() {
    expression = "";
    justEvaluated = false;
    resultDisplay.textContent = "0";
    updateDisplay();
}

function deleteLast() {
    if (justEvaluated) {
        clearAll();
        return;
    }

    expression = expression.slice(0, -1);
    updateDisplay();
}

function finalizeResult() {
    const result = evaluateExpression(expression);
    if (result === null) {
        return;
    }

    if (result === "Error") {
        expression = "";
        resultDisplay.textContent = "Error";
        expressionDisplay.textContent = "0";
        justEvaluated = false;
        return;
    }

    expression = result;
    resultDisplay.textContent = result;
    expressionDisplay.textContent = result;
    justEvaluated = true;
}

buttons.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) {
        return;
    }

    const { value, action } = target.dataset;

    if (action === "clear") {
        clearAll();
        return;
    }

    if (action === "delete") {
        deleteLast();
        return;
    }

    if (action === "equals") {
        finalizeResult();
        return;
    }

    if (!value) {
        return;
    }

    if (isOperator(value)) {
        appendOperator(value);
    } else {
        appendNumberOrDot(value);
    }

    updateDisplay();
});

updateDisplay();
