import * as gameLogic from './game_logic.js';

for (let i = 0; i < gameLogic.ROWS; i++) {
    for (let j = 0; j < gameLogic.COLS; j++) {
        const cell = document.querySelector(`.row-${i+1} .col-${j+1}`);
        if (!cell) {
            throw new Error(`Cell somehow not found for row ${i+1}, col ${j+1}`);
        }
        cell.innerHTML = gameLogic.testGrid[i][j] === gameLogic.EMPTY_CELL ? '' : `${gameLogic.testGrid[i][j].toString()}`;

    }
}

// 1. When empty cell selected, make that cell slightly darker
    // 1.1 If number 1-9 entered when empty cell selected, fill cell with that number
    // 1.2 Write code for error checking (no 0s allowed, if wrong number make it red font, if right make it different font than given #s)

// 2.1 When filled cell selected, make that cell and all other cells in its row, column, and box slightly darker
    // 2.2 OR make all other cells with that number slightly darker

// Step 1
/*document.addEventListener('click', function(event) {
        var cellDiv = document.querySelector('cell');
        if (cellDiv) {
            var clickedCell = cellDiv.contains(event.target);
        }
    }
)*/

function changeSelectedCellBg(cell:HTMLElement) : void {
    // If empty cell, just change bg of that cell
    // else, change bg of every cell with that same number

    // TEMP: Just change bg of that cell
    cell.style.backgroundColor = window.getComputedStyle(document.body).getPropertyValue('--selected-cell');
}

document.getElementById('grid')?.addEventListener('click', function(event) {
    let cell = event?.target as HTMLElement; // With TS you need to specify what type of element event.target is (type assertion)
    changeSelectedCellBg(cell);
})

console.log("test");