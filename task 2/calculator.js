let string = "";
let buttons = document.querySelectorAll('.button');
Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {
        let value = e.target.innerHTML;

        if (value === '=') {
            try {
                
                let expression = string.replaceAll("×", "*").replaceAll("÷", "/");
                string = eval(expression);

                if (string == undefined) {
                    document.querySelector('input').value = "Invalid Input"
                } else {
                    document.querySelector('input').value = string;
                }
            } catch {
                document.querySelector('input').value = "Error";
            }
        }
        else if (value == 'C') {
            string = "";
            document.querySelector('input').value = string;
        }
        else if (value === '⌫') {
            string = String(string).slice(0, -1);
            document.querySelector('input').value = string;
        }
        else {
            string = string + value;
            document.querySelector('input').value = string;
        }
    })
})

document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        try {
            let expression = string.replaceAll("×", "*").replaceAll("÷", "/");
            string = eval(expression);
            document.querySelector('input').value = string;
        } catch {
            document.querySelector('input').value = "Error";
        }
        e.preventDefault();
    }
    else if (e.key === "Backspace") {
        string = String(string).slice(0, -1);
        document.querySelector('input').value = string;
        e.preventDefault();
    }
    else if (e.key === "Delete") {
        string = "";
        document.querySelector('input').value = string;
        e.preventDefault();
    }
    else {
        if (e.key === "*") {
            string += "×";
        } else if (e.key === "/") {
            string += "÷";
        } else {
            string += e.key;
        }
        document.querySelector('input').value = string;
    }
})





