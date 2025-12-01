# Simple Calculator - Professional Web Application

A fully functional, feature-rich web-based calculator with a modern UI, dark/light theme, keyboard support, and calculation history. Built with clean, professional architecture using semantic HTML5, organized CSS3, and pure vanilla JavaScript.

## 🎯 Features

### Basic Operations
- ✅ **Addition** (+)
- ✅ **Subtraction** (−)
- ✅ **Multiplication** (×)
- ✅ **Division** (÷)
- ✅ **Percentage** (%)
- ✅ **Decimal Support** (.)

### Advanced Operations
- ✅ **Square Root** (√)
- ✅ **Square** (x²)
- ✅ **Power** (x^y)
- ✅ **Sign Toggle** (+/−)

### User Interface
- ✅ **Real-time Expression Display** - Shows full expression with operator symbols (e.g., "5 + ") as you type
- ✅ **Calculation History** - Displays last 10 calculations in an organized list
- ✅ **Responsive Design** - Fits perfectly on screen without scrolling on all devices
- ✅ **Modern UI** - Beautiful gradient background with smooth transitions
- ✅ **Error Handling** - Protected division by zero and invalid operations
- ✅ **Dark/Light Theme Toggle** - Switch between themes with one click (🌙/☀️)
- ✅ **Theme Persistence** - Your theme preference is saved in browser localStorage

### Keyboard Support
- ✅ **Number Input** - Type 0-9 directly
- ✅ **Operators** - Use +, −, *, /, % from keyboard
- ✅ **Decimal Point** - Press . for decimals
- ✅ **Calculate** - Press Enter or = to get result
- ✅ **Backspace** - Delete last digit
- ✅ **Escape** - Clear all inputs
- ✅ **Space** - Toggle sign (+/−)

---

## 📁 Project Structure

This calculator follows professional web development best practices with a clean separation of concerns:

```
Simple Projects/
├── index.html          # Semantic HTML structure with comments
├── styles.css          # Organized CSS with color variables and theme system
├── app.js              # Pure vanilla JavaScript with JSDoc comments
├── calculator.html     # Legacy single-file version (for reference)
└── CALCULATOR_README.md # This documentation file
```

### File Descriptions

#### **index.html** (Semantic HTML5)
- Clean, semantic HTML structure
- Proper DOCTYPE and meta tags for responsive design
- Commented sections for easy navigation
- Data attributes for JavaScript event handling
- External CSS link and JavaScript reference
- No inline styles or scripts

**Key Elements:**
- Header with title and theme toggle button
- Display div for showing current input and expressions
- Button grid with semantic class names (number, operator, clear, equals, advanced)
- Advanced operations section (√, x², x^y, %)
- History section for tracking calculations

#### **styles.css** (Organized CSS3)
- **CSS Variables Section** - Theme colors and gradients for easy customization
- **Base Styles** - Global element styles and resets
- **Container & Layout** - Main container styling and flexbox layout
- **Header Section** - Title and theme toggle styling
- **Display Screen** - Calculator display styling with monospace font
- **Button Grids** - Grid layouts for main and advanced buttons
- **Button Component Styles** - Number, operator, clear, equals, and advanced button styling
- **History Section** - History display styling with scrollable area
- **Dark Theme Support** - CSS classes for dark theme with variables

**Key Features:**
- CSS custom properties (variables) for theme switching
- Smooth transitions for theme changes
- Hover effects on buttons with scale and shadow
- Responsive grid layout
- Dark/light theme color scheme with localStorage

#### **app.js** (Vanilla JavaScript ES6+)
Well-organized JavaScript with the following sections:

**State Variables** - Calculator state management
- `currentInput` - Current number being entered
- `operator` - Current operation (+, -, *, /, %)
- `previousValue` - First operand
- `displayExpression` - Shows operator while entering second number
- `history` - Array of last 10 calculations

**Calculator Functions**
- `appendNumber(num)` - Add digit to input
- `appendOperator(op)` - Set operator and show expression
- `appendDecimal()` - Add decimal point
- `toggleSign()` - Change sign (+/−)
- `clearDisplay()` - Reset calculator
- `calculate()` - Perform arithmetic operation

**Display & Update**
- `updateDisplay()` - Update display with current expression

**Advanced Operations**
- `calculateSquareRoot()` - √x
- `calculatePower()` - x²
- `calculatePowerCustom()` - x^y

**History Management**
- `addToHistory(calculation)` - Track calculations (max 10 items)

**Theme System**
- `toggleTheme()` - Switch dark/light theme
- `loadThemePreference()` - Load saved theme from localStorage

**Event Handling & Initialization**
- `initializeCalculator()` - Initialize on DOM ready
- `setupButtonListeners()` - Event delegation for buttons
- `handleAction(action)` - Route button actions to functions
- `setupKeyboardSupport()` - Map keyboard keys to functions

**Key Features:**
- JSDoc comments for all functions
- Event delegation for efficient button handling
- Keyboard event listeners with preventDefault()
- localStorage for theme persistence
- Proper initialization when DOM is ready

---

## 🚀 How to Run

### Option 1: Direct File Opening
Simply open `index.html` in any modern web browser:
- Windows: Double-click `index.html`
- Or right-click → "Open with" → Select your browser

### Option 2: Using a Local Server (Recommended)
For better reliability, especially if using certain features:

**With Node.js (if installed):**
```bash
cd "c:\Users\bharath.thothireddy\Desktop\Simple Projects"
npx http-server
# Open http://localhost:8080 in your browser
```

**With Python 3:**
```bash
cd "c:\Users\bharath.thothireddy\Desktop\Simple Projects"
python -m http.server 8000
# Open http://localhost:8000 in your browser
```

---

## 💡 How to Use

### Mouse/Touch Input
1. **Numbers** - Click number buttons (0-9)
2. **Operations** - Click an operator button (+, −, ×, ÷)
3. **Results** - Click = or press Enter to calculate
4. **Advanced** - Use √ (square root), x² (square), x^y (power), % (percentage)
5. **Corrections** - Click Clear or press Escape to reset

### Expression Preview
The calculator shows your expression as you type:
- Enter `5`, then click `+` → Display shows "5 +"
- Enter `3`, then click `=` → Shows "5 + 3 = 8"

### Theme Toggle
Click the moon icon (🌙) to switch to dark theme, or the sun icon (☀️) to switch to light theme.
Your preference is automatically saved and will be restored when you reload the page.

### Keyboard Shortcuts
| Key | Function |
|-----|----------|
| `0-9` | Add number |
| `+` `-` `*` `/` `%` | Set operator |
| `.` | Add decimal point |
| `Enter` or `=` | Calculate result |
| `Backspace` | Delete last digit |
| `Escape` | Clear all |
| `Space` | Toggle sign (+/−) |

### Calculation History
- Displays the last 10 calculations
- Each entry shows the complete calculation (e.g., "5 + 3 = 8")
- Automatically scrolls to show newest calculations

---

## 🎨 Theme System

The calculator includes a professional dark/light theme system:

### Light Theme (Default)
- Purple gradient background
- Light container with white background
- Dark text and display
- Clear button visibility on number buttons

### Dark Theme
- Dark blue-purple gradient background
- Dark container background
- Light text for better contrast
- Darker button colors that work well in low light

### Theme Persistence
- Uses browser `localStorage` to save your preference
- Automatically loads your saved theme on next visit
- Key: `theme` with values: `light` or `dark`

---

## 🛠️ Technical Details

### Technology Stack
- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with custom properties (variables)
- **JavaScript (ES6+)** - Pure vanilla, no external dependencies

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Requires localStorage support (standard in all modern browsers)

### Dependencies
**None!** This is a pure vanilla implementation with no external dependencies.

### Code Organization
- **Modular functions** - Each function has a single responsibility
- **Event delegation** - Efficient event handling for button clicks
- **JSDoc comments** - All functions are documented with parameters and descriptions
- **CSS variables** - Easy theme customization through CSS custom properties
- **Clean separation** - HTML (structure), CSS (styling), JS (behavior)

---

## 📝 Development Guidelines

### Adding New Operations
1. Add the operation function to `app.js`:
   ```javascript
   function calculateMyOperation() {
       let num = parseFloat(currentInput);
       let result = /* your calculation */;
       addToHistory(`operation(${num}) = ${result}`);
       currentInput = String(result);
       displayExpression = '';
       shouldResetDisplay = true;
       updateDisplay();
   }
   ```

2. Add a button in `index.html`:
   ```html
   <button class="advanced" data-action="myOperation">Op</button>
   ```

3. Add the case in `handleAction()` in `app.js`:
   ```javascript
   case 'myOperation':
       calculateMyOperation();
       break;
   ```

### Customizing Colors
Edit the CSS variables in `styles.css` in the `:root` section:
```css
:root {
    --bg-gradient: /* change background gradient */
    --button-operator-bg: /* change operator button color */
    /* ... other variables */
}
```

### Extending Functionality
The modular structure makes it easy to add:
- More advanced mathematical operations
- Different number bases (binary, hex)
- Unit conversions
- Expression editor
- Calculation export/save feature

---

## 🐛 Troubleshooting

### Calculator not loading
- Ensure all three files (`index.html`, `styles.css`, `app.js`) are in the same directory
- Check browser console for JavaScript errors (F12 → Console tab)
- Clear browser cache (Ctrl+Shift+Delete)

### Buttons not responding
- Refresh the page
- Check that JavaScript is enabled in your browser
- Ensure no browser extensions are blocking JavaScript

### Theme not saving
- Check that localStorage is enabled in your browser
- Some browsers in private/incognito mode don't support localStorage

### Keyboard not working
- Make sure the calculator window is focused
- Try clicking the display area first to focus the page
- Check that no other elements are capturing keyboard events

---

## 📄 File Mapping (Migration from Single File)

| Component | Location |
|-----------|----------|
| HTML Structure | `index.html` |
| CSS Styling (Lines 8-280) | `styles.css` |
| JavaScript (Lines 340-570) | `app.js` |
| Legacy Single File | `calculator.html` (for reference) |

---

## ✨ Recent Updates

### Version 2.0 - Professional Restructuring
- ✅ Separated monolithic HTML file into semantic HTML5, organized CSS3, and clean JavaScript
- ✅ Implemented event delegation for efficient event handling
- ✅ Added comprehensive JSDoc comments to all functions
- ✅ Organized CSS with logical sections and comments
- ✅ Improved code maintainability and scalability
- ✅ Professional folder structure following web dev best practices

### Version 1.5 - Feature Completion
- ✅ Removed scientific operations at user request
- ✅ Kept core calculator and advanced operations (√, x², x^y, %)
- ✅ Maintained dark/light theme and keyboard support
- ✅ Cleaned up all residual scientific code

### Version 1.0 - Initial Release
- ✅ Basic calculator with +, −, ×, ÷
- ✅ Advanced operations: √, x², x^y, %
- ✅ Dark/Light theme with localStorage
- ✅ Keyboard support for all operations
- ✅ Calculation history tracking
- ✅ Real-time expression display

---

## 📞 Support

This calculator is a standalone web application with no external services or dependencies. If you encounter any issues:

1. **Check the browser console** for error messages (F12 → Console)
2. **Verify all files are present** in the same directory
3. **Clear browser cache** if the page seems outdated
4. **Try a different browser** to rule out browser-specific issues

---

**Enjoy your fully functional, professional calculator! 🧮✨**
