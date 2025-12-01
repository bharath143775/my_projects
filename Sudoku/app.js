/**
 * Sudoku Game Application
 * A fully-featured Sudoku game with multiple difficulty levels, hints, and game controls
 */

/* ============================================
   GAME STATE & CONFIGURATION
   ============================================ */

const GRID_SIZE = 9;
const BOX_SIZE = 3;
const DIFFICULTY_LEVELS = {
    easy: 35,
    medium: 45,
    hard: 55,
    expert: 60
};

let gameState = {
    board: Array(81).fill(0),
    solution: Array(81).fill(0),
    userInput: Array(81).fill(0),
    selected: null,
    mistakes: 0,
    hints: 0,
    startTime: null,
    timerInterval: null,
    difficulty: 'easy',
    isGameActive: true
};

/* ============================================
   SUDOKU GENERATION & SOLVING
   ============================================ */

/**
 * Generates a valid Sudoku puzzle
 * @returns {Array} Solved Sudoku board (81 elements)
 */
function generateSudokuSolution() {
    const board = Array(81).fill(0);

    function isValid(num, index) {
        const row = Math.floor(index / 9);
        const col = index % 9;

        // Check row
        for (let i = 0; i < 9; i++) {
            if (board[row * 9 + i] === num) return false;
        }

        // Check column
        for (let i = 0; i < 9; i++) {
            if (board[i * 9 + col] === num) return false;
        }

        // Check 3x3 box
        const boxRow = Math.floor(row / 3) * 3;
        const boxCol = Math.floor(col / 3) * 3;
        for (let i = boxRow; i < boxRow + 3; i++) {
            for (let j = boxCol; j < boxCol + 3; j++) {
                if (board[i * 9 + j] === num) return false;
            }
        }

        return true;
    }

    function solve(index) {
        if (index === 81) return true;

        if (board[index] !== 0) return solve(index + 1);

        const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);

        for (let num of numbers) {
            if (isValid(num, index)) {
                board[index] = num;
                if (solve(index + 1)) return true;
                board[index] = 0;
            }
        }

        return false;
    }

    solve(0);
    return board;
}

/**
 * Creates a puzzle by removing numbers from a complete solution
 * @param {Array} solution - Solved Sudoku board
 * @param {number} difficulty - Number of cells to remove
 * @returns {Array} Puzzle board
 */
function createPuzzle(solution, difficulty) {
    const puzzle = [...solution];
    let removed = 0;

    while (removed < difficulty) {
        const index = Math.floor(Math.random() * 81);
        if (puzzle[index] !== 0) {
            puzzle[index] = 0;
            removed++;
        }
    }

    return puzzle;
}

/**
 * Shuffles an array using Fisher-Yates algorithm
 * @param {Array} array - Array to shuffle
 * @returns {Array} Shuffled array
 */
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

/**
 * Validates if a number is valid at a given position
 * @param {Array} board - Game board
 * @param {number} index - Cell index
 * @param {number} num - Number to place
 * @returns {boolean} True if valid
 */
function isValidMove(board, index, num) {
    const row = Math.floor(index / 9);
    const col = index % 9;

    // Check row
    for (let i = 0; i < 9; i++) {
        if (i !== col && board[row * 9 + i] === num) return false;
    }

    // Check column
    for (let i = 0; i < 9; i++) {
        if (i !== row && board[i * 9 + col] === num) return false;
    }

    // Check 3x3 box
    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;
    for (let i = boxRow; i < boxRow + 3; i++) {
        for (let j = boxCol; j < boxCol + 3; j++) {
            if ((i !== row || j !== col) && board[i * 9 + j] === num) return false;
        }
    }

    return true;
}

/* ============================================
   UI RENDERING & UPDATES
   ============================================ */

/**
 * Renders the Sudoku grid
 */
function renderGrid() {
    const grid = document.getElementById('sudokuGrid');
    grid.innerHTML = '';

    for (let i = 0; i < 81; i++) {
        const cell = document.createElement('div');
        cell.className = 'sudoku-cell';
        cell.dataset.index = i;

        const value = gameState.board[i];
        if (value !== 0) {
            cell.textContent = value;
            cell.classList.add('given');
        } else {
            const userValue = gameState.userInput[i];
            if (userValue !== 0) {
                cell.textContent = userValue;
                cell.classList.add('user-input');
            }
        }

        cell.addEventListener('click', () => selectCell(i));
        grid.appendChild(cell);
    }

    updateCellHighlights();
}

/**
 * Selects a cell and updates highlights
 * @param {number} index - Cell index
 */
function selectCell(index) {
    if (!gameState.isGameActive || gameState.board[index] !== 0) return;

    gameState.selected = index;
    renderGrid();
}

/**
 * Updates cell highlights based on selection and numbers
 */
function updateCellHighlights() {
    const cells = document.querySelectorAll('.sudoku-cell');
    const selected = gameState.selected;

    cells.forEach((cell, index) => {
        cell.classList.remove('selected', 'same-row', 'same-col', 'same-box', 'same-number');

        if (selected === null) return;

        if (index === selected) {
            cell.classList.add('selected');
        } else {
            const selRow = Math.floor(selected / 9);
            const selCol = selected % 9;
            const curRow = Math.floor(index / 9);
            const curCol = index % 9;

            if (curRow === selRow) cell.classList.add('same-row');
            if (curCol === selCol) cell.classList.add('same-col');

            const selBoxRow = Math.floor(selRow / 3);
            const selBoxCol = Math.floor(selCol / 3);
            const curBoxRow = Math.floor(curRow / 3);
            const curBoxCol = Math.floor(curCol / 3);

            if (selBoxRow === curBoxRow && selBoxCol === curBoxCol) {
                cell.classList.add('same-box');
            }

            const selectedValue = gameState.userInput[selected] || gameState.board[selected];
            const currentValue = gameState.userInput[index] || gameState.board[index];
            if (selectedValue !== 0 && selectedValue === currentValue) {
                cell.classList.add('same-number');
            }
        }
    });
}

/**
 * Updates game stats display
 */
function updateStats() {
    const emptyCells = gameState.board.reduce((count, val) => count + (val === 0 ? 1 : 0), 0);
    const solvedCells = gameState.userInput.reduce((count, val) => count + (val !== 0 ? 1 : 0), 0);

    document.getElementById('emptyCells').textContent = emptyCells;
    document.getElementById('mistakes').textContent = gameState.mistakes;
    document.getElementById('solved').textContent = `${solvedCells} / ${emptyCells}`;
    document.getElementById('difficulty').textContent = gameState.difficulty.charAt(0).toUpperCase() + gameState.difficulty.slice(1);
}

/**
 * Shows a message to the user
 * @param {string} message - Message text
 * @param {string} type - Message type (success, error, info)
 * @param {number} duration - Duration to show message (ms)
 */
function showMessage(message, type = 'info', duration = 3000) {
    const messageEl = document.getElementById('message');
    messageEl.textContent = message;
    messageEl.className = `message show ${type}`;

    setTimeout(() => {
        messageEl.classList.remove('show');
    }, duration);
}

/* ============================================
   GAME CONTROLS
   ============================================ */

/**
 * Places a number in the selected cell
 * @param {number} num - Number to place (1-9)
 */
function placeNumber(num) {
    if (gameState.selected === null || !gameState.isGameActive) return;

    const index = gameState.selected;
    if (gameState.board[index] !== 0) return;

    gameState.userInput[index] = num;

    if (!isValidMove(gameState.board, index, num)) {
        if (gameState.userInput[index] !== 0) {
            gameState.mistakes++;
        }
        renderGrid();
        updateStats();
        showMessage('Invalid move! ❌', 'error', 2000);
        return;
    }

    renderGrid();
    updateStats();
    checkWin();
}

/**
 * Clears the selected cell
 */
function clearCell() {
    if (gameState.selected === null) return;

    gameState.userInput[gameState.selected] = 0;
    renderGrid();
    updateStats();
}

/**
 * Provides a hint by filling a random empty cell
 */
function getHint() {
    if (!gameState.isGameActive) return;

    const emptyIndices = gameState.board
        .map((val, idx) => val === 0 ? idx : null)
        .filter(idx => gameState.userInput[idx] === 0);

    if (emptyIndices.length === 0) {
        showMessage('No more hints available! Puzzle is complete.', 'info');
        return;
    }

    const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    gameState.userInput[randomIndex] = gameState.solution[randomIndex];

    gameState.hints++;
    renderGrid();
    updateStats();
    showMessage('Hint provided! 💡', 'info', 2000);
    checkWin();
}

/**
 * Checks current board for validity
 */
function checkBoard() {
    let errors = 0;

    for (let i = 0; i < 81; i++) {
        if (gameState.userInput[i] === 0) continue;

        if (!isValidMove(gameState.board, i, gameState.userInput[i])) {
            errors++;
        }
    }

    if (errors === 0) {
        showMessage('No errors found! ✓', 'success', 2000);
    } else {
        gameState.mistakes += errors;
        showMessage(`Found ${errors} error(s)! ❌`, 'error', 2000);
    }

    updateStats();
}

/**
 * Solves the entire puzzle
 */
function solvePuzzle() {
    if (!confirm('Are you sure you want to solve the puzzle? The game will end.')) return;

    for (let i = 0; i < 81; i++) {
        if (gameState.board[i] === 0) {
            gameState.userInput[i] = gameState.solution[i];
        }
    }

    gameState.isGameActive = false;
    renderGrid();
    updateStats();
    showMessage('Puzzle solved! Game ended.', 'info', 3000);
    clearInterval(gameState.timerInterval);
}

/**
 * Checks if the puzzle is completely solved
 */
function checkWin() {
    const isComplete = gameState.board.every((val, idx) => {
        return val !== 0 || gameState.userInput[idx] !== 0;
    });

    if (!isComplete) return;

    // Verify all cells are correct
    const isCorrect = gameState.userInput.every((val, idx) => {
        return gameState.solution[idx] === val;
    });

    if (isCorrect) {
        gameState.isGameActive = false;
        clearInterval(gameState.timerInterval);
        showMessage(`🎉 Congratulations! Puzzle solved in ${document.getElementById('timer').textContent}!`, 'success', 5000);
        showCelebrationPopup();
        return true;
    }

    return false;
}

/**
 * Starts a new game
 * @param {string} difficulty - Game difficulty level
 */
function newGame(difficulty = 'easy') {
    clearInterval(gameState.timerInterval);

    gameState.difficulty = difficulty;
    gameState.solution = generateSudokuSolution();
    gameState.board = createPuzzle(gameState.solution, DIFFICULTY_LEVELS[difficulty]);
    gameState.userInput = Array(81).fill(0);
    gameState.selected = null;
    gameState.mistakes = 0;
    gameState.hints = 0;
    gameState.startTime = Date.now();
    gameState.isGameActive = true;

    renderGrid();
    updateStats();
    startTimer();
    showMessage(`Game started! Difficulty: ${difficulty.toUpperCase()}`, 'info', 2000);

    // Update difficulty button states
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.difficulty === difficulty);
    });
}

/* ============================================
   TIMER FUNCTIONALITY
   ============================================ */

/**
 * Starts the game timer
 */
function startTimer() {
    const timerEl = document.getElementById('timer');

    gameState.timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - gameState.startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;

        timerEl.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}

/* ============================================
   THEME & LOCAL STORAGE
   ============================================ */

/**
 * Toggles between dark and light theme
 */
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const themeToggle = document.getElementById('themeToggle');
    const isDarkTheme = document.body.classList.contains('dark-theme');
    themeToggle.textContent = isDarkTheme ? '☀️' : '🌙';

    localStorage.setItem('sudokuTheme', isDarkTheme ? 'dark' : 'light');
}

/**
 * Loads saved theme preference
 */
function loadThemePreference() {
    const savedTheme = localStorage.getItem('sudokuTheme');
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
   EVENT LISTENERS & INITIALIZATION
   ============================================ */

/**
 * Initializes the game
 */
function initializeGame() {
    // Load theme preference
    loadThemePreference();

    // Number button listeners
    document.querySelectorAll('.number-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            placeNumber(parseInt(btn.dataset.number));
        });
    });

    // Action button listeners
    document.getElementById('newGameBtn').addEventListener('click', () => newGame(gameState.difficulty));
    document.getElementById('clearBtn').addEventListener('click', clearCell);
    document.getElementById('hintBtn').addEventListener('click', getHint);
    document.getElementById('checkBtn').addEventListener('click', checkBoard);
    document.getElementById('pauseBtn').addEventListener('click', togglePause);

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Difficulty selector
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            newGame(btn.dataset.difficulty);
        });
    });

    // Keyboard support
    document.addEventListener('keydown', handleKeydown);

    // Start initial game
    newGame('easy');
}

/**
 * Handles keyboard input
 * @param {KeyboardEvent} event - Keyboard event
 */
function handleKeydown(event) {
    if (!gameState.isGameActive) return;

    const key = event.key;

    // Number keys
    if (key >= '1' && key <= '9') {
        placeNumber(parseInt(key));
        event.preventDefault();
    }
    // Delete or Backspace
    else if (key === 'Delete' || key === 'Backspace') {
        clearCell();
        event.preventDefault();
    }
    // Arrow keys for navigation
    else if (gameState.selected !== null) {
        const row = Math.floor(gameState.selected / 9);
        const col = gameState.selected % 9;
        let newIndex = null;

        switch (key) {
            case 'ArrowUp':
                if (row > 0) newIndex = (row - 1) * 9 + col;
                break;
            case 'ArrowDown':
                if (row < 8) newIndex = (row + 1) * 9 + col;
                break;
            case 'ArrowLeft':
                if (col > 0) newIndex = row * 9 + (col - 1);
                break;
            case 'ArrowRight':
                if (col < 8) newIndex = row * 9 + (col + 1);
                break;
        }

        if (newIndex !== null) {
            selectCell(newIndex);
            event.preventDefault();
        }
    }
}

/**
 * Toggle pause state
 */
function togglePause() {
    gameState.isGameActive = !gameState.isGameActive;
    
    if (!gameState.isGameActive) {
        // Pause the game
        clearInterval(gameState.timerInterval);
        showPauseOverlay();
    } else {
        // Resume the game
        hidePauseOverlay();
        startTimer();
    }
}

/**
 * Show pause overlay
 */
function showPauseOverlay() {
    const overlay = document.getElementById('pauseOverlay');
    const message = document.getElementById('pauseMessage');
    if (overlay && message) {
        overlay.classList.add('active');
        message.classList.add('show');
    }
}

/**
 * Hide pause overlay
 */
function hidePauseOverlay() {
    const overlay = document.getElementById('pauseOverlay');
    const message = document.getElementById('pauseMessage');
    if (overlay && message) {
        overlay.classList.remove('active');
        message.classList.remove('show');
    }
}

/**
 * Show celebration popup when puzzle is completed
 */
function showCelebrationPopup() {
    const popup = document.getElementById('celebrationPopup');
    if (popup) {
        setTimeout(() => {
            popup.classList.add('show');
        }, 500);
    }
}

/**
 * Hide celebration popup
 */
function hideCelebrationPopup() {
    const popup = document.getElementById('celebrationPopup');
    if (popup) {
        popup.classList.remove('show');
    }
}

// Initialize game and event listeners when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        initializeGame();
        setupEventListeners();
    });
} else {
    initializeGame();
    setupEventListeners();
}

/**
 * Setup all event listeners for popups and controls
 */
function setupEventListeners() {
    const playAgainBtn = document.getElementById('playAgainBtn');
    const selectLevelBtn = document.getElementById('selectLevelBtn');
    const celebrationPopup = document.getElementById('celebrationPopup');
    const resumeBtn = document.getElementById('resumeBtn');
    const pauseMenuBtn = document.getElementById('pauseMenuBtn');
    const pauseOverlay = document.getElementById('pauseOverlay');

    // Celebration popup listeners
    if (playAgainBtn) {
        playAgainBtn.addEventListener('click', function() {
            hideCelebrationPopup();
            newGame(gameState.difficulty);
        });
    }

    if (selectLevelBtn) {
        selectLevelBtn.addEventListener('click', function() {
            hideCelebrationPopup();
            // Scroll to difficulty selector if needed
            const difficultySelector = document.querySelector('.difficulty-selector');
            if (difficultySelector) {
                difficultySelector.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    if (celebrationPopup) {
        celebrationPopup.addEventListener('click', function(event) {
            if (event.target === celebrationPopup) {
                hideCelebrationPopup();
            }
        });
    }

    // Pause overlay listeners
    if (resumeBtn) {
        resumeBtn.addEventListener('click', function() {
            togglePause();
        });
    }

    if (pauseMenuBtn) {
        pauseMenuBtn.addEventListener('click', function() {
            hidePauseOverlay();
            gameState.isGameActive = true;
            clearInterval(gameState.timerInterval);
            const difficultySelector = document.querySelector('.difficulty-selector');
            if (difficultySelector) {
                difficultySelector.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    if (pauseOverlay) {
        pauseOverlay.addEventListener('click', function() {
            togglePause();
        });
    }
}
