import * as gameLogic from './game_logic.js';
for (let i = 0; i < gameLogic.ROWS; i++) {
    for (let j = 0; j < gameLogic.COLS; j++) {
        const cell = document.querySelector(`.row-${i + 1} .col-${j + 1}`);
        if (!cell) {
            throw new Error(`Cell somehow not found for row ${i + 1}, col ${j + 1}`);
        }
        cell.innerHTML = gameLogic.testGrid[i][j] === gameLogic.EMPTY_CELL ? '<p></p>' : `<p>${gameLogic.testGrid[i][j].toString()}</p>`;
    }
}
