/**
 * Simple Calculator Application
 * A fully-featured calculator with dark/light theme, keyboard support, and calculation history
 */

/* ============================================
   STATE VARIABLES
   ============================================ */

let display = null;
let historyList = null;
let currentInput = '';
let operator = null;
let previousValue = null;
let shouldResetDisplay = false;
let history = [];
let displayExpression = '';

const operatorSymbols = {
    '+': '+',
    '-': '−',
    '*': '×',
    '/': '÷',
    '%': '%'
};

/* ============================================
   CALCULATOR FUNCTIONS
   ============================================ */

/**
 * Appends a number to the current input
 * @param {string} num - The number to append (0-9)
 */
function appendNumber(num) {
    if (shouldResetDisplay) {
        currentInput = num;
        shouldResetDisplay = false;
    } else {
        if (currentInput === '0' || currentInput === '') {
            currentInput = num;
        } else {
            currentInput += num;
        }
    }
    updateDisplay();
}

/**
 * Appends an operator to the expression
 * @param {string} op - The operator (+, -, *, /, %)
 */
function appendOperator(op) {
    if (operator !== null && !shouldResetDisplay && currentInput !== '') {
        calculate();
    }
    previousValue = parseFloat(currentInput) || 0;
    operator = op;
    displayExpression = previousValue + ' ' + operatorSymbols[op];
    shouldResetDisplay = true;
    currentInput = '';
    updateDisplay();
}

/**
 * Appends a decimal point to the current input
 */
function appendDecimal() {
    if (shouldResetDisplay) {
        currentInput = '0.';
        shouldResetDisplay = false;
    } else if (currentInput === '') {
        currentInput = '0.';
    } else if (currentInput.indexOf('.') === -1) {
        currentInput += '.';
    }
    updateDisplay();
}

/**
 * Toggles the sign of the current input
 */
function toggleSign() {
    let num = parseFloat(currentInput);
    currentInput = String(num * -1);
    updateDisplay();
}

/**
 * Clears the display and resets all calculator state
 */
function clearDisplay() {
    currentInput = '';
    operator = null;
    previousValue = null;
    shouldResetDisplay = false;
    displayExpression = '';
    updateDisplay();
}

/**
 * Performs the calculation based on current operator and operands
 */
function calculate() {
    if (operator === null || previousValue === null) return;

    let current = parseFloat(currentInput);
    let result;

    switch (operator) {
        case '+':
            result = previousValue + current;
            break;
        case '-':
            result = previousValue - current;
            break;
        case '*':
            result = previousValue * current;
            break;
        case '/':
            if (current === 0) {
                alert('Cannot divide by zero!');
                clearDisplay();
                return;
            }
            result = previousValue / current;
            break;
        case '%':
            result = previousValue % current;
            break;
        default:
            return;
    }

    const calculation = `${previousValue} ${operator} ${current} = ${result}`;
    addToHistory(calculation);

    currentInput = String(result);
    operator = null;
    previousValue = null;
    displayExpression = '';
    shouldResetDisplay = true;
    updateDisplay();
}

/* ============================================
   DISPLAY & UPDATE FUNCTIONS
   ============================================ */

/**
 * Updates the display with the current expression and input
 */
function updateDisplay() {
    if (displayExpression) {
        display.textContent = displayExpression + ' ' + currentInput;
    } else {
        display.textContent = currentInput;
    }
}

/* ============================================
   ADVANCED OPERATION FUNCTIONS
   ============================================ */

/**
 * Calculates the square root of the current input
 */
function calculateSquareRoot() {
    let num = parseFloat(currentInput);
    if (num < 0) {
        alert('Cannot calculate square root of negative number!');
        return;
    }
    let result = Math.sqrt(num);
    addToHistory(`√${num} = ${result}`);
    currentInput = String(result);
    displayExpression = '';
    shouldResetDisplay = true;
    updateDisplay();
}

/**
 * Calculates the square of the current input
 */
function calculatePower() {
    let num = parseFloat(currentInput);
    let result = num * num;
    addToHistory(`${num}² = ${result}`);
    currentInput = String(result);
    displayExpression = '';
    shouldResetDisplay = true;
    updateDisplay();
}

/**
 * Calculates a custom power (base^exponent)
 */
function calculatePowerCustom() {
    let base = parseFloat(currentInput);
    let exponent = prompt('Enter exponent:');
    if (exponent === null) return;

    exponent = parseFloat(exponent);
    let result = Math.pow(base, exponent);
    addToHistory(`${base}^${exponent} = ${result}`);
    currentInput = String(result);
    displayExpression = '';
    shouldResetDisplay = true;
    updateDisplay();
}

/* ============================================
   HISTORY FUNCTIONS
   ============================================ */

/**
 * Adds a calculation to the history
 * @param {string} calculation - The calculation string to add
 */
function addToHistory(calculation) {
    history.unshift(calculation);
    if (history.length > 10) history.pop();

    historyList.innerHTML = history.map(item => 
        `<div class="history-item">${item}</div>`
    ).join('');
}

/* ============================================
   THEME FUNCTIONS
   ============================================ */

/**
 * Toggles between dark and light theme
 */
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const themeToggle = document.getElementById('themeToggle');
    const isDarkTheme = document.body.classList.contains('dark-theme');
    themeToggle.textContent = isDarkTheme ? '☀️' : '🌙';
    
    // Save theme preference to localStorage
    localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
}

/**
 * Loads the saved theme preference from localStorage
 */
function loadThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    const themeToggle = document.getElementById('themeToggle');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-theme');
        themeToggle.textContent = '🌙';
    }
}

/* ============================================
   EVENT HANDLING & INITIALIZATION
   ============================================ */

/**
 * Initializes the calculator when DOM is ready
 */
function initializeCalculator() {
    // Get DOM elements
    display = document.getElementById('display');
    historyList = document.getElementById('historyList');

    // Load saved theme
    loadThemePreference();

    // Update display initially
    updateDisplay();

    // Set up event listeners for buttons using event delegation
    setupButtonListeners();

    // Set up keyboard support
    setupKeyboardSupport();

    // Set up theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
}

/**
 * Sets up click listeners for all buttons using event delegation
 */
function setupButtonListeners() {
    const buttonsContainer = document.querySelector('.buttons');
    const advancedContainer = document.querySelector('.advanced-buttons');

    // Main buttons
    buttonsContainer.addEventListener('click', function(event) {
        const button = event.target;
        if (!button.matches('button')) return;

        if (button.hasAttribute('data-number')) {
            appendNumber(button.dataset.number);
        } else if (button.hasAttribute('data-operator')) {
            appendOperator(button.dataset.operator);
        } else if (button.hasAttribute('data-action')) {
            handleAction(button.dataset.action);
        }
    });

    // Advanced buttons
    advancedContainer.addEventListener('click', function(event) {
        const button = event.target;
        if (!button.matches('button')) return;

        if (button.hasAttribute('data-operator')) {
            appendOperator(button.dataset.operator);
        } else if (button.hasAttribute('data-action')) {
            handleAction(button.dataset.action);
        }
    });
}

/**
 * Handles button actions that don't fit the number/operator pattern
 * @param {string} action - The action to perform
 */
function handleAction(action) {
    switch (action) {
        case 'clear':
            clearDisplay();
            break;
        case 'decimal':
            appendDecimal();
            break;
        case 'equals':
            calculate();
            break;
        case 'toggleSign':
            toggleSign();
            break;
        case 'sqrt':
            calculateSquareRoot();
            break;
        case 'square':
            calculatePower();
            break;
        case 'power':
            calculatePowerCustom();
            break;
    }
}

/**
 * Sets up keyboard support for the calculator
 */
function setupKeyboardSupport() {
    document.addEventListener('keydown', function(event) {
        const key = event.key;

        // Number keys (0-9)
        if (key >= '0' && key <= '9') {
            appendNumber(key);
            event.preventDefault();
        }
        // Operators
        else if (key === '+') {
            appendOperator('+');
            event.preventDefault();
        }
        else if (key === '-') {
            appendOperator('-');
            event.preventDefault();
        }
        else if (key === '*') {
            appendOperator('*');
            event.preventDefault();
        }
        else if (key === '/') {
            appendOperator('/');
            event.preventDefault();
        }
        else if (key === '%') {
            appendOperator('%');
            event.preventDefault();
        }
        // Decimal point
        else if (key === '.') {
            appendDecimal();
            event.preventDefault();
        }
        // Enter or equals
        else if (key === 'Enter' || key === '=') {
            calculate();
            event.preventDefault();
        }
        // Backspace to clear last digit
        else if (key === 'Backspace') {
            if (currentInput.length > 1) {
                currentInput = currentInput.slice(0, -1);
            } else {
                currentInput = '';
            }
            updateDisplay();
            event.preventDefault();
        }
        // Escape to clear all
        else if (key === 'Escape') {
            clearDisplay();
            event.preventDefault();
        }
        // Space for sign toggle
        else if (key === ' ') {
            toggleSign();
            event.preventDefault();
        }
    });
}

// Initialize the calculator when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeCalculator);
} else {
    // DOM is already loaded (e.g., if this script is loaded at the end of body)
    initializeCalculator();
}
