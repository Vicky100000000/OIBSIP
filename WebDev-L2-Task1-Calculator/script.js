
class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
        this.updateDisplay();
    }

    delete() {
        if (this.currentOperand === 'Error') {
            this.clear();
            return;
        }

        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }

        this.updateDisplay();
    }

    appendNumber(number) {
        if (this.currentOperand === 'Error') {
            this.clear();
        }

        if (number === '.' && this.currentOperand.includes('.')) {
            return;
        }

        if (this.shouldResetScreen) {
            this.currentOperand = number === '.' ? '0.' : number;
            this.shouldResetScreen = false;
        } else {
            if (this.currentOperand === '0' && number !== '.') {
                this.currentOperand = number;
            } else {
                this.currentOperand += number;
            }
        }

        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === 'Error') return;

        if (this.operation && !this.shouldResetScreen) {
            this.calculate();
        }

        this.previousOperand = this.currentOperand;
        this.operation = operation;
        this.shouldResetScreen = true;

        this.updateDisplay();
    }

    calculate() {
        if (!this.operation || this.shouldResetScreen) return;

        const previous = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        let result;

        if (!Number.isFinite(previous) || !Number.isFinite(current)) {
            this.showError();
            return;
        }

        switch (this.operation) {
            case '+':
                result = previous + current;
                break;

            case '-':
                result = previous - current;
                break;

            case '×':
                result = previous * current;
                break;

            case '÷':
                if (current === 0) {
                    this.showError();
                    return;
                }
                result = previous / current;
                break;

            default:
                return;
        }

        if (!Number.isFinite(result)) {
            this.showError();
            return;
        }

        this.currentOperand = String(
            parseFloat(result.toPrecision(12))
        );

        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = true;

        this.updateDisplay();
    }

    showError() {
        this.currentOperand = 'Error';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    updateDisplay() {
        this.currentOperandElement.textContent = this.currentOperand;

        if (this.operation) {
            this.previousOperandElement.textContent =
                `${this.previousOperand} ${this.operation}`;
        } else {
            this.previousOperandElement.textContent = '';
        }
    }
}

const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');

const calculator = new Calculator(
    previousOperandElement,
    currentOperandElement
);

document.querySelectorAll('[data-number]').forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.dataset.number);
    });
});

document.querySelectorAll('[data-operator]').forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.dataset.operator);
    });
});

document.querySelector('[data-action="clear"]').addEventListener('click', () => {
    calculator.clear();
});

document.querySelector('[data-action="delete"]').addEventListener('click', () => {
    calculator.delete();
});

document.querySelector('[data-action="calculate"]').addEventListener('click', () => {
    calculator.calculate();
});
