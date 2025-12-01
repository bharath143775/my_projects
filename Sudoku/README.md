# Sudoku Game - Web Application

A fully-featured, interactive Sudoku game built with HTML5, CSS3, and vanilla JavaScript. Features multiple difficulty levels, hints, game validation, and a modern responsive design with dark/light theme support.

## 🎮 Features

### Game Mechanics
- ✅ **9 Difficulty Levels** - Easy, Medium, Hard, and Expert puzzles
- ✅ **Sudoku Generation** - Procedurally generates unique puzzles
- ✅ **Input Validation** - Real-time validation of moves
- ✅ **Hint System** - Get hints by automatically filling random cells
- ✅ **Check Function** - Verify current board for errors
- ✅ **Solve Function** - Instantly solve the puzzle
- ✅ **Clear Cell** - Delete entries with one click
- ✅ **Win Detection** - Automatically detects when puzzle is solved

### User Interface
- ✅ **Beautiful Grid Display** - 9x9 Sudoku grid with proper spacing and borders
- ✅ **Cell Highlighting** - Highlights selected cell and related rows/columns/boxes
- ✅ **Same Number Highlighting** - Shows all instances of selected number
- ✅ **Number Pad** - Click buttons 1-9 to place numbers
- ✅ **Real-time Stats** - Displays mistakes, solved cells, and timer
- ✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- ✅ **Dark/Light Theme** - Professional theme toggle with persistence
- ✅ **Game Timer** - Tracks how long you've been playing

### Game Controls
- ✅ **Mouse/Touch Input** - Click cells and number buttons
- ✅ **Keyboard Support** - Use number keys 1-9 and arrow keys
- ✅ **Backspace/Delete** - Clear cells quickly
- ✅ **Arrow Navigation** - Move between cells with arrow keys
- ✅ **Quick New Game** - Start a new game with one click

### Additional Features
- ✅ **Error Tracking** - Counts and displays mistakes
- ✅ **Hint Counter** - Tracks number of hints used
- ✅ **Empty Cell Count** - Shows remaining empty cells
- ✅ **Solved Cell Count** - Displays progress (X/Y cells)
- ✅ **Message System** - Provides feedback for user actions
- ✅ **Theme Persistence** - Saves theme preference to localStorage

---

## 📁 Project Structure

```
Sudoku/
├── index.html          # Main HTML structure
├── styles.css          # Complete CSS styling
├── app.js              # Game logic and controls
└── README.md           # This documentation
```

### File Descriptions

#### **index.html** (~120 lines)
Semantic HTML5 structure containing:
- Header with title, theme toggle, and new game button
- Game info section (difficulty, timer, empty cells)
- 9x9 Sudoku grid container
- Number pad (1-9 buttons)
- Action buttons (Clear, Hint, Check, Solve)
- Difficulty selector (Easy, Medium, Hard, Expert)
- Message display area
- Game statistics section

#### **styles.css** (~450 lines)
Comprehensive CSS with:
- **CSS Variables** - Theme colors and gradients
- **Base Styles** - Global element styling
- **Container Layout** - Main container and flexbox setup
- **Header** - Title and control buttons
- **Game Info** - Stats display styling
- **Sudoku Grid** - 9x9 grid with proper borders and spacing
- **Cell Styling** - Given numbers, user input, selection, errors
- **Controls** - Number buttons and action buttons
- **Difficulty Selector** - Difficulty button group
- **Message Display** - Success, error, and info messages
- **Stats Section** - Mistake and progress display
- **Dark Theme** - Complete dark mode color scheme
- **Responsive Design** - Mobile-friendly layouts

#### **app.js** (~550 lines)
Pure vanilla JavaScript containing:

**Game State Management:**
- `gameState` object tracking board, solution, user input, mistakes, hints, timer
- Difficulty level tracking
- Game active state

**Sudoku Generation & Solving:**
- `generateSudokuSolution()` - Creates valid complete boards
- `createPuzzle()` - Generates puzzles by removing numbers
- `isValidMove()` - Validates number placement
- `shuffleArray()` - Randomizes arrays for variety

**UI Rendering:**
- `renderGrid()` - Renders 9x9 grid with current state
- `selectCell()` - Handles cell selection
- `updateCellHighlights()` - Highlights related cells and numbers
- `updateStats()` - Updates displayed statistics

**Game Controls:**
- `placeNumber()` - Places a number in selected cell
- `clearCell()` - Removes number from selected cell
- `getHint()` - Fills a random empty cell
- `checkBoard()` - Validates current board
- `solvePuzzle()` - Solves entire puzzle
- `newGame()` - Starts new game with selected difficulty

**Game Logic:**
- `checkWin()` - Detects puzzle completion
- Timer functionality with elapsed time tracking

**Theme & Preferences:**
- `toggleTheme()` - Switches dark/light theme
- `loadThemePreference()` - Loads saved theme from localStorage

**Event Handling:**
- Keyboard input (1-9, arrow keys, delete)
- Number button clicks
- Action button clicks
- Difficulty selector clicks

---

## 🚀 How to Run

### Method 1: Direct Opening
Simply open `index.html` in any modern web browser:
- Windows: Double-click `index.html`
- Or right-click → "Open with" → Select browser

### Method 2: Using a Local Server (Recommended)
```bash
cd "Sudoku Game folder"

# With Node.js
npx http-server

# With Python 3
python -m http.server 8000
```

---

## 💡 How to Play

### Basic Gameplay
1. **Select a Cell** - Click on an empty cell in the grid
2. **Place a Number** - Click a number button (1-9) or press a number key
3. **Move Between Cells** - Use arrow keys or click cells directly
4. **Clear a Number** - Click "Clear Cell" or press Delete/Backspace
5. **Complete the Puzzle** - Fill all empty cells correctly

### Sudoku Rules (if you need a reminder)
- Each row must contain numbers 1-9
- Each column must contain numbers 1-9
- Each 3x3 box must contain numbers 1-9
- No number can appear twice in the same row, column, or box

### Game Features

**Hints:**
- Click "Get Hint" to automatically fill a random empty cell with the correct number
- Useful when you're stuck!

**Check Function:**
- Click "Check" to validate your current entries
- Shows an error count if there are any mistakes
- Helps you find errors before completing the puzzle

**Solve:**
- Click "Solve" to instantly solve the entire puzzle
- Game will end after solving
- Use only if you want to give up!

**Clear Cell:**
- Removes the number from the selected cell
- Useful for correcting mistakes

### Difficulty Levels

| Level | Cells Given | Estimated Time |
|-------|------------|-----------------|
| **Easy** | 40 cells | 10-15 minutes |
| **Medium** | 35 cells | 20-30 minutes |
| **Hard** | 25 cells | 45-60 minutes |
| **Expert** | 17 cells | 90+ minutes |

---

## ⌨️ Keyboard Shortcuts

| Key | Function |
|-----|----------|
| `1-9` | Place number in selected cell |
| `Delete` / `Backspace` | Clear selected cell |
| `↑ ↓ ← →` | Navigate between cells |

---

## 🎨 Theme System

The game includes a professional dark/light theme system:

### Light Theme (Default)
- Purple gradient background
- White container background
- Dark text on light backgrounds
- Clear grid borders and cell divisions

### Dark Theme
- Dark blue-purple gradient background
- Dark container background
- Light text for better contrast
- Optimized colors for low-light viewing

**Theme Persistence:** Your selected theme is saved to browser localStorage and automatically loads on next visit.

---

## 🛠️ Technical Details

### Technology Stack
- **HTML5** - Semantic markup with proper structure
- **CSS3** - Modern styling with custom properties and grid layout
- **JavaScript (ES6+)** - Pure vanilla, no external dependencies

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

### No Dependencies!
This is a standalone web application with **zero external dependencies**. Everything is built with pure vanilla JavaScript and modern CSS.

### Algorithm Details

**Sudoku Generation:**
- Uses backtracking algorithm to generate valid complete boards
- Removes numbers randomly based on difficulty level
- Ensures each puzzle has exactly one solution

**Input Validation:**
- Checks row, column, and 3x3 box constraints
- Prevents invalid number placements
- Real-time validation feedback

**Hint System:**
- Identifies all empty cells where user hasn't entered anything
- Randomly selects one empty cell
- Fills it with the correct solution value

---

## 📊 Game Statistics

The game tracks:
- **Mistakes** - Number of incorrect placements detected
- **Solved Cells** - Current progress (X/81)
- **Empty Cells** - Remaining cells to fill
- **Difficulty** - Current puzzle difficulty
- **Timer** - Elapsed game time in MM:SS format

---

## 🐛 Troubleshooting

### Game not loading
- Ensure all three files (index.html, styles.css, app.js) are in the same folder
- Check browser console for JavaScript errors (F12 → Console)
- Clear browser cache and reload (Ctrl+Shift+Delete)

### Buttons not responding
- Make sure JavaScript is enabled in your browser
- Try refreshing the page
- Check for browser extensions blocking JavaScript

### Theme not saving
- Ensure localStorage is enabled in your browser
- Some browsers in private/incognito mode disable localStorage
- Clear browser cache and try again

### Sudoku grid not displaying properly
- If cells appear misaligned on mobile, try zooming out
- Ensure you're using a modern browser (Chrome, Firefox, Safari, Edge)
- Try a different browser to rule out browser-specific issues

---

## 🎯 Game Strategy Tips

1. **Start with Given Numbers** - Look for rows/columns/boxes with many given numbers
2. **Use Process of Elimination** - Find cells where only one number is possible
3. **Look for Hidden Singles** - Numbers that can only go in one place in a unit
4. **Use the Highlighting** - Pay attention to highlighted same-row/column/box cells
5. **Check Frequently** - Use the Check button to catch mistakes early
6. **Don't Rush** - Take your time and think through placements carefully

---

## 🚀 Future Enhancement Ideas

With the current clean architecture, it's easy to add:
- **Leaderboard** - Track best times and scores
- **Pause Function** - Pause the game and hide the grid
- **Undo/Redo** - Revert or reapply moves
- **Cell Notes** - Add candidate numbers for each cell
- **Different Grid Sizes** - Support 6x6 or 16x16 Sudoku
- **Save Game** - Resume incomplete games
- **Difficulty Rating** - Auto-assess puzzle difficulty
- **Solution Steps** - Show step-by-step solution
- **Multiplayer** - Compete with friends
- **Sound Effects** - Audio feedback for actions

---

## 📝 Development Guidelines

### Adding a New Feature

**Example: Add an Undo Button**
1. Add button to HTML:
   ```html
   <button class="action-btn undo-btn" id="undoBtn">Undo</button>
   ```

2. Add CSS styling:
   ```css
   .undo-btn {
       background: #667eea;
   }
   ```

3. Add JavaScript function:
   ```javascript
   function undo() {
       // Implement undo logic
   }

   document.getElementById('undoBtn').addEventListener('click', undo);
   ```

### Customizing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --button-bg: #667eea;  /* Change button color */
    --selected-bg: #cfe9ff; /* Change selection color */
    /* ... other variables */
}
```

---

## 🎓 Learning Resources

If you want to understand the code:
- **Sudoku Algorithm** - Study the `generateSudokuSolution()` function
- **DOM Manipulation** - See how `renderGrid()` creates the HTML grid
- **Event Handling** - Check `handleKeydown()` for keyboard input
- **State Management** - Review `gameState` object structure
- **CSS Grid** - Examine how `.sudoku-grid` uses CSS Grid

---

## 📄 License

This Sudoku game is free to use, modify, and distribute for personal and educational purposes.

---

## ✨ Credits

Built as a professional web development project demonstrating:
- Semantic HTML5
- Modern CSS3 with custom properties
- Vanilla JavaScript with clean architecture
- Responsive design principles
- User experience best practices

**Enjoy your Sudoku game! Happy puzzling! 🧩**
