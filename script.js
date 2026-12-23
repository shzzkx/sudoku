import * as gameLogic from './game_logic.js';
const validInputs = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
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
// Fill in the sudoku grid based on the current grid array
for (let i = 0; i < gameLogic.ROWS; i++) {
    // Create each row
    const row = document.createElement('div');
    row.className = 'sudoku row';
    row.id = `row-${i + 1}`;
    document.getElementById('grid')?.appendChild(row);
    // Create the cells in each row
    for (let j = 0; j < gameLogic.COLS; j++) {
        const cell = document.createElement('div');
        cell.className = `sudoku cell col-${j + 1}`;
        cell.id = `cell-${i * 9 + j + 1}`;
        if (gameLogic.testGrid[i][j] === gameLogic.EMPTY_CELL) {
            cell.innerHTML = '';
            cell.classList.add('unfixed-cell');
        }
        else {
            cell.innerHTML = `${gameLogic.testGrid[i][j].toString()}`;
            cell.classList.add('fixed-cell');
        }
        document.getElementById(`row-${i + 1}`)?.appendChild(cell);
    }
}
// Player selects cell
function changeSelectedCellBg(cell) {
    // If empty cell, just change bg of that cell
    // else, change bg of every cell with that same number
    // TEMP: Just change bg of that cell
    cell.id = 'cellSelected';
}
// Player inserts number into cell
function enterNumber(cell, num) {
    // Number is already from 1 to 9
    cell.innerHTML = num;
    // Check if number enetered matched solution grid
    // If not, change color to red
    // If so, change color to cell color, if not already cell color
}
document.getElementById('grid')?.addEventListener('click', function (event) {
    //removeClass('.cell', 'cellSelected'); // Query selector needs the '.' before the class name
    removeId('.cell');
    let clickedCell = event?.target; // With TS you need to specify what type of element event.target is (type assertion)
    changeSelectedCellBg(clickedCell);
});
/* Note: Currently only detecting if keyboard pressed on unfixed cell.
    In future, could listen on fixed cell as well, and display pop-up saying 'You can't edit a fixed cell' or similar. */
document.getElementById('cellSelected')?.addEventListener('keydown', function (event) {
    document.getElementById('temp-for-debugging')?.classList.add('cellSelected');
    if (validInputs.includes(event.key)) {
        enterNumber(this, event.key);
    }
    if (event.key === 'Backspace') {
        this.innerHTML = '';
    }
});
