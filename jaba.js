function addDisp(value) {
if (display.value.length >= 10) {
        return; 
    }
    display.value += value;
}

function clearD() {
    display.value = '';
}

function calculate() {
    try {
        // eval() берет строку (например, "2+2*5") и выполняет её как код
        display.value = eval(display.value);
    } catch (error) {
        display.value = "No!";
    }
}