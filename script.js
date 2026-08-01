// Select the display
const display = document.getElementById("display");

// Select all buttons
const buttons = document.querySelectorAll("button");

// Store the current calculation
let calculation = "";

// Loop through every button
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        if (value === "AC") {

            calculation = "";
            display.value = "";

        }

        else if (value === "DEL") {

            calculation = calculation.slice(0, -1);
            display.value = calculation;

        }

        else if (value === "=") {

            try {

                calculation = eval(calculation).toString();
                display.value = calculation;

            }

            catch {

                display.value = "Error";
                calculation = "";

            }

        }

        else {

            calculation += value;
            display.value = calculation;

        }

    });

});