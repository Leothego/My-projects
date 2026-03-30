// Get display
const display = document.getElementById("display");

// Get all buttons
const buttons = document.querySelectorAll(".btn");

// Loop through buttons
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.getAttribute("data-value");

        handleInput(value);
    });
});

// Main function to handle all inputs
function handleInput(value) {

    if (value === "C") {
        clearDisplay();
    
    } else if (value === "back") {
        backspace();

    } else if (value === "=") {
        calculate();
    } else {
        appendValue(value);
    }
}

// add value to display
function appendValue(value) {
    display.value += value;
}

// Clear display 
function clearDisplay() {
    display.value = "";
}

// Remove last character
function backspace() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}