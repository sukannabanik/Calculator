let display = document.getElementById('display');

document.querySelectorAll('.buttons button').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value === 'C') {
            display.value = '';
            return;
        }

        if (value === '=') {
            try {
                display.value = eval(display.value) || '0';
            } catch (e) {
                display.value = 'Error';
                setTimeout(() => display.value = '', 1500);
            }
            return;
        }

        if (display.value === 'Error') {
            display.value = '';
        }

        display.value += value;
    });
});