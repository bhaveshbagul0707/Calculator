const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "0";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (button.classList.contains("clear")) {
            currentInput = "0";
        } else if (button.classList.contains("equal")) {
            try {
                currentInput = eval(currentInput.replace("÷", "/").replace("×", "*"));
            } catch {
                currentInput = "Error";
            }
        } else {
            if (currentInput === "0" || currentInput === "Error") {
                currentInput = value;
            } else {
                currentInput += value;
            }
        }

        display.textContent = currentInput;
    });
});
