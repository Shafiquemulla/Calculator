const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

function updateDisplay(value) {
    display.value = value;
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const btnValue = button.textContent;

        if (button.dataset.action === "clear") {
            currentInput = "";
        } else if (button.dataset.action === "backspace") {
            currentInput = currentInput.slice(0, -1);
        } else if (btnValue === "=") {
            try {
                currentInput = eval(currentInput).toString();
            } catch {
                currentInput = "Error";
            }
        } else {
            currentInput += btnValue;
        }
        updateDisplay(currentInput);
    });
});

document.addEventListener("keydown", e => {
    if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
        currentInput += e.key;
    } else if (e.key === "Enter") {
        try {
            currentInput = eval(currentInput).toString();
        } catch {
            currentInput = "Error";
        }
    } else if (e.key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
    } else if (e.key.toLowerCase() === "c") {
        currentInput = "";
    }
    updateDisplay(currentInput);
});