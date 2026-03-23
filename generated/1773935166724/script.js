class Calculator {
    constructor(displayElement) {
        this.displayElement = displayElement;
        this.clear();
    }

    clear() {
        this.currentExpression = '';
        this.updateDisplay();
    }

    delete() {
        this.currentExpression = this.currentExpression.slice(0, -1);
        this.updateDisplay();
    }

    append(char) {
        // Prevent multiple leading zeros, unless it's a decimal point
        if (this.currentExpression === '0' && char !== '.') {
            this.currentExpression = char;
        } else {
            this.currentExpression += char;
        }
        this.updateDisplay();
    }

    calculate() {
        let expression = this.currentExpression;
        if (expression === '') {
            this.currentExpression = '0'; // Display '0' if trying to calculate empty string
            this.updateDisplay();
            return;
        }

        try {
            // Step 1: Replace common operator symbols for JS eval
            expression = expression.replace(/÷/g, '/');
            expression = expression.replace(/×/g, '*');

            // Step 2: Replace constants
            expression = expression.replace(/π/g, 'Math.PI');
            expression = expression.replace(/e/g, 'Math.E');

            // Step 3: Replace power operator
            expression = expression.replace(/\^/g, '**');

            // Step 4: Handle functions with arguments (log, ln, sqrt, sin, cos, tan)
            // This regex captures the function name and its argument (anything within the first matching parenthesis pair)
            // It needs to be robust for nested calls. For simplicity here, it assumes non-nested arguments for `eval` processing.
            // A robust solution for deeply nested expressions would require an actual parser (Shunting-yard or AST).
            const functionRegex = /(sin|cos|tan|log|ln|sqrt)\(([^)]*)\)/g;
            expression = expression.replace(functionRegex, (match, funcName, arg) => {
                let processedArg = arg;
                // Recursively process the argument for constants and power before evaluating it
                processedArg = processedArg.replace(/π/g, 'Math.PI').replace(/e/g, 'Math.E').replace(/\^/g, '**');
                processedArg = processedArg.replace(/÷/g, '/').replace(/×/g, '*');

                // Using Function constructor for safer evaluation of arguments
                let argValue;
                try {
                    argValue = Function('return ' + processedArg)();
                } catch (e) {
                    throw new Error(`Invalid argument for ${funcName}: ${arg}`);
                }

                switch (funcName) {
                    case 'sin':
                    case 'cos':
                    case 'tan':
                        // Convert degrees to radians for trigonometric functions
                        return `Math.${funcName}(${argValue * Math.PI / 180})`;
                    case 'log':
                        return `Math.log10(${argValue})`;
                    case 'ln':
                        return `Math.log(${argValue})`;
                    case 'sqrt':
                        return `Math.sqrt(${argValue})`;
                    default:
                        return match;
                }
            });

            // Basic sanitization: check for dangerous patterns
            // This is not foolproof for all edge cases but catches common malicious uses.
            const allowedCharactersPattern = /^[0-9+\-*/().EMathsincostanlog10sqrtPI ]+$/;
            // Temporarily remove recognized Math functions/constants to check for other script injection attempts
            const sanitizedCheck = expression.replace(/Math\.(PI|E|sqrt|log10|log|sin|cos|tan)/g, 'SAFE_MATH');
            if (!allowedCharactersPattern.test(sanitizedCheck)) {
                throw new Error('Potential security risk detected: Invalid characters in expression.');
            }
            
            // Finally, evaluate the transformed expression
            // Using Function constructor for a slightly safer eval scope, though still powerful.
            let result = Function('return ' + expression)();

            // Handle potential issues like Infinity, NaN
            if (isNaN(result) || !isFinite(result)) {
                this.currentExpression = 'Error';
            } else {
                this.currentExpression = result.toString();
            }

        } catch (e) {
            console.error("Calculation Error:", e);
            this.currentExpression = 'Error';
        }
        this.updateDisplay();
    }

    updateDisplay() {
        this.displayElement.innerText = this.currentExpression || '0'; // Display '0' if empty
    }
}

// DOM Elements
const currentOperandDisplay = document.querySelector('[data-current-operand]');
const clearButton = document.querySelector('[data-clear]');
const deleteButton = document.querySelector('[data-delete]');
const equalsButton = document.querySelector('[data-equals]');
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const functionButtons = document.querySelectorAll('[data-function]');
const constantButtons = document.querySelectorAll('[data-constant]');

// Initialize Calculator
const calculator = new Calculator(currentOperandDisplay);

// Event Listeners
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.append(button.innerText);
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.append(button.innerText);
    });
});

functionButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Append function name followed by an opening parenthesis
        // The `calculate` method will handle parsing the argument inside.
        calculator.append(button.dataset.function + '(');
    });
});

constantButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.append(button.innerText);
    });
});

clearButton.addEventListener('click', () => {
    calculator.clear();
});

deleteButton.addEventListener('click', () => {
    calculator.delete();
});

equalsButton.addEventListener('click', () => {
    calculator.calculate();
});

// Keyboard support (optional but good for UX)
document.addEventListener('keydown', e => {
    if (e.key >= '0' && e.key <= '9' || e.key === '.') {
        calculator.append(e.key);
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        calculator.append(e.key === '*' ? '×' : (e.key === '/' ? '÷' : e.key)); // Use display symbols
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault(); // Prevent default browser behavior for Enter
        calculator.calculate();
    } else if (e.key === 'Backspace') {
        calculator.delete();
    } else if (e.key === 'Escape') {
        calculator.clear();
    } else if (e.key === '(' || e.key === ')') {
        calculator.append(e.key);
    } else if (e.key === '^') {
        calculator.append(e.key);
    }
    // Could add more for scientific functions if desired
    // e.g., if (e.key === 's') calculator.append('sin(');
});
