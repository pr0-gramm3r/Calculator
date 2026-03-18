const display = document.querySelector('textarea');
const btnCon = document.querySelector('.buttons-grid');


// Listen for any btn pressed
btnCon.addEventListener('click', (event) => {

    const value = event.target.value;

    if (value === '=') {
        try {
            // eval() takes a string like "5+5" and turns it into 10
            display.value = eval(display.value.replace('x', '*'));
        } catch {
            display.value = "Error";
        }
    } 
    
    else if (value === 'AC') {
        display.value = '';
    }

    else if (value === 'CUT') {
        display.value = display.value.slice(0, -1);
    }
    else {
        if (display.value === '0') {
            display.value = value;
        } else {
            display.value += value;
        }
    }
    
});

// Listen for any key press on the keyboard 
window.addEventListener('keydown', (event) => {
    const key = event.key;
    const display = document.querySelector('textarea');

    // Handle Numbers and Operators
    if (/[0-9\+\-\*\/]/.test(key)) {
        if (display.value === '0') {
            display.value = key;
        } else {
            display.value += key;
        }
    }

    // Handle 'x' as multiplication (common typo)
    else if (key.toLowerCase() === 'x') {
        display.value += '*';
    }

    // Handle '=' or 'Enter' for calculation
    else if (key === '=' || key === 'Enter') {
        event.preventDefault(); // Prevents page refresh/scroll
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    }

    // Handle 'Backspace' (Your "CUT" button)
    else if (key === 'Backspace') {
        display.value = display.value.slice(0, -1);
    }

    // Handle 'Escape' (Your "AC" button)
    else if (key === 'Escape') {
        display.value = '';
    }

    // Handle '.' (Decimal)
    else if (key === '.') {
        if (!display.value.includes('.')) {
            display.value += '.';
        }
    }
});