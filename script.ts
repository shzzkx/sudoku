import * as gameLogic from './game_logic.js';

// Resuable Functions
function removeClass(classToSelect:string, classToRmv:string) : void {
    const allElements = document.querySelectorAll(classToSelect);
    for (const elem of allElements) {
        elem.classList.remove(classToRmv);
    }
} // Should also work if only one or none elements have classToSelect


// Fill in the sudoku grid based on the current grid array
for (let i = 0; i < gameLogic.ROWS; i++) {
    // Create each row
    const row = document.createElement('div');
    row.className = 'sudoku row';
    row.id = `row-${i+1}`;
    document.getElementById('grid')?.appendChild(row);
    // Create the cells in each row
    for (let j = 0; j < gameLogic.COLS; j++) {
        const cell = document.createElement('div');
        cell.className = `sudoku cell col-${j+1}`;
        cell.id = `cell-${i * 9 + j + 1}`;
        cell.innerHTML = gameLogic.testGrid[i][j] === gameLogic.EMPTY_CELL ? '' : `${gameLogic.testGrid[i][j].toString()}`;
        document.getElementById(`row-${i+1}`)?.appendChild(cell);
    }
}

// Player selects cell
function changeSelectedCellBg(cell:HTMLElement) : void {
    // If empty cell, just change bg of that cell
    // else, change bg of every cell with that same number

    // TEMP: Just change bg of that cell
    cell.classList.add('cellSelected');
}

document.getElementById('grid')?.addEventListener('click', function(event) {
    removeClass('.cell', 'cellSelected');
    let clickedCell = event?.target as HTMLElement; // With TS you need to specify what type of element event.target is (type assertion)
    changeSelectedCellBg(clickedCell);
})