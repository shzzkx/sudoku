// TEMP for debugging: document.getElementById('temp-for-debugging')?.classList.add('cellSelected');
import * as gridGeneration from './grid_generation.js';
// Basic grid consts
const ROWS = 9;
const COLS = 9;
const EMPTY_CELL = 0;
const validInputs = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
// Difficulty level consts
const EASY_MODE = 10;
const TEMP_MODE = 15;
let solutionGrid = [];
let currentGrid = [];
let solveBtnPressed;
function newGame() {
    solutionGrid = gridGeneration.generateSolutionGrid();
    currentGrid = gridGeneration.generateStarterGrid(solutionGrid, TEMP_MODE);
    displayGrid();
    let newGameBtn = document.getElementById('new-game-btn');
    if (newGameBtn)
        newGameBtn.innerHTML = 'New game';
    document.getElementById('solve-btn')?.classList.remove('hidden');
}
function displayGrid() {
    // Fill in the sudoku grid based on the current grid array
    let gridDiv = document.getElementById('grid');
    if (gridDiv)
        gridDiv.innerHTML = '';
    for (let i = 0; i < ROWS; i++) {
        // Create each row
        const row = document.createElement('div');
        row.className = 'sudoku row';
        row.id = `row-${i + 1}`;
        document.getElementById('grid')?.appendChild(row);
        // Create the cells in each row
        for (let j = 0; j < COLS; j++) {
            const cell = document.createElement('div');
            cell.className = `sudoku cell col-${j + 1}`;
            cell.id = `cell-${i * 9 + j + 1}`;
            if (currentGrid[i][j] === EMPTY_CELL) {
                cell.innerHTML = '';
                cell.classList.add('unfixed-cell');
            }
            else {
                cell.innerHTML = `${currentGrid[i][j].toString()}`;
                cell.classList.add('fixed-cell');
            }
            document.getElementById(`row-${i + 1}`)?.appendChild(cell);
        }
    }
}
newGame();
// Resuable Functions
function removeClass(classToSelect, classToRmv) {
    const allElements = document.querySelectorAll(classToSelect);
    for (const elem of allElements) {
        elem.classList.remove(classToRmv);
    }
} // Should also work if only one or none elements have classToSelect
function removeId(classToSelect) {
    const allElements = document.querySelectorAll(classToSelect);
    for (const elem of allElements) {
        elem.removeAttribute('id');
    }
}
function getNumbersFromString(str) {
    // Use regex
    let digits = /\d+/g; // \d+ represents 1+ numbers
    let justNumbers = str.match(digits);
    if (justNumbers)
        return justNumbers;
    return -1;
}
// Player selects cell
function changeSelectedCellBg(cell) {
    // If empty cell, just change bg of that cell
    // else, change bg of every cell with that same number
    // TEMP: Just change bg of that cell
    cell.classList.add('cellSelected');
}
// Player inserts number into cell
function enterNumber(cell, num) {
    // Number is already from 1 to 9, cell is already unfixed
    cell.innerHTML = num;
    // Get position of cell
    const cellIdNumerical = getNumbersFromString(cell.id);
    const col = (cellIdNumerical - 1) % 9;
    const row = (cellIdNumerical - (col + 1)) / 9;
    currentGrid[row][col] = num;
    console.log(`Current Grid: ${currentGrid[row][col]}, Solution Grid: ${solutionGrid[row][col]}`);
    // Check if number enetered matches solution grid, color gray if so, red if not
    if (solutionGrid[row][col] == num) {
        cell.style.color = '#3a8d47 // Replace with root later';
        if (solutionGrid.every((cellValue, index) => currentGrid[index] = cellValue)) {
            displayWinnerMsg();
        }
        console.log(`${solutionGrid.every((cellValue, index) => currentGrid[index] = cellValue)}`);
        console.log(`Solution: ${solutionGrid[row][col]} is same as ${num}`);
    }
    else {
        cell.style.color = 'red';
        console.log(`Solution: ${solutionGrid[row][col]} is not ${num}`);
        console.log(`Row: ${row} and Col: ${col}`);
        console.log(`Cell number: ${cellIdNumerical}`);
    }
}
document.getElementById('grid')?.addEventListener('click', function (event) {
    removeClass('.cell', 'cellSelected'); // Query selector needs the '.' before the class name
    //removeId('.cell');
    let clickedCell = event?.target; // With TS you need to specify what type of element event.target is (type assertion)
    changeSelectedCellBg(clickedCell);
});
document.body.addEventListener('keydown', function (event) {
    let clickedCell = document.querySelector('.cellSelected.unfixed-cell'); // Only gets cell if selected and unfixed
    if (validInputs.includes(event.key)) {
        enterNumber(clickedCell, event.key);
    }
    if (event.key === 'Backspace') {
        clickedCell.innerHTML = '';
    }
});
document.getElementById('new-game-btn')?.addEventListener('click', function () {
    newGame();
});
document.getElementById('solve-btn')?.addEventListener('click', function () {
    currentGrid = structuredClone(solutionGrid);
    document.getElementById('solve-btn')?.classList.add('hidden');
    console.log(document.getElementById('solve-btn')?.classList);
    displayGrid();
});
function displayWinnerMsg() {
    let solveBtn = document.getElementById('solve-btn');
    let newGameBtn = document.getElementById('new-game-btn');
    solveBtn?.classList.add('hidden');
    if (newGameBtn)
        newGameBtn.innerHTML = 'Play again?';
}
/* TODOS:
-> Major
-----> Generate starter sudoku grid
        - need to write function that checks if current grid has multiple solutions or not
-----> When game solved, inside displayWinnerMsg(), make sure cells are not editable anymore
        - get unfixedDivs = queryselector thing, then loop over and rmv unfixedDiv 'unfixed' and add 'fixed'
-----> BEFORE SHIPPING:
        - when cell selected, can use arrow keys to change which cell is selected

-> Minor
-----> change cell input text from arbitrary colors to root colors
*/ 
