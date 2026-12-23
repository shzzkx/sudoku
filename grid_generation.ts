// Basic globals for grid
const ROWS = 9;
const COLS = 9;
const EMPTY_CELL = 0;
let validInputs : number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// Globals for which game mode the user is in; number represents how many empty cells in the grid
/*const EASY_MODE = 10;
const MEDIUM_MODE = 20;
const HARD_MODE = 30;*/ //TODO: Put this (and func generating board) in separate file


function randomValidInput() : number {
    let randomVal : number = Math.floor(Math.random() * (9)); // Generates from 0-1, then scales by 9 for 0-9, then floors so no decimals
    return validInputs[randomVal];
}

function randomValidIndex() : number {
    return Math.floor(Math.random() * 9);
}

// Fischer-Yates shuffle method
function shuffleArray() : void {
    let originalIndex = validInputs.length;
    while (originalIndex !== 0) {
        originalIndex--;
        let randomIndex = randomValidIndex();
        [validInputs[originalIndex], validInputs[randomIndex]] = [validInputs[randomIndex], validInputs[originalIndex]];
    }
}

function checkValidEntry(solutionGrid:number[][], num:number, row:number, col:number) : boolean {
    // Check if col conflict
    for (let i = 0; i < ROWS; i++) {
        if (solutionGrid[i][col] === num && i !== row) {
            return false;
        }
    }
    // Check if column conflict
    for (let j = 0; j < COLS; j++) {
        if (solutionGrid[row][j] === num && j !== col) {
            return false;
        }
    }
    // Check if box conflict
    let boxRowStart = row - (row) % 3;
    let boxColStart = col - (col) % 3;
    for (let i = 0; i < 3; i++) {
        if (boxRowStart !== row) {
            for (let j = 0; j < 3; j++) {
                if (solutionGrid[boxRowStart][boxColStart] === num && boxColStart !== col) return false;
                boxColStart++;
            }
        }
        boxRowStart++;
    }
    return true;
}

function checkUniqueSol(grid:number[][]) : boolean {
    return true; // TEMP
}

export function generateSolutionGrid() : number[][] {
    // Fill solution grid array with empty cell values
    let solutionGrid : number[][] = [[]];
    for (let i = 0; i < ROWS; i++) {
        for (let j = 0; j < COLS; j++) {
            solutionGrid[i][j] = -1;
        }
    }
    let currentIndex : number;
    // Put in random values from 1-9 one box at a time
    for (let i = 0; i < ROWS; i++) {
        for (let j = 0; j < COLS; j++) {
            shuffleArray();
            currentIndex = 0;
            solutionGrid[i][j] = validInputs[currentIndex];
            if (!checkValidEntry(solutionGrid, validInputs[currentIndex], i, j)) {
                solutionGrid[i][j] = EMPTY_CELL;
                currentIndex++;
                solutionGrid[i][j] = validInputs[currentIndex];
                if (currentIndex >= 9) { // Will get rid of this once I make sure logic is right
                    console.log('Error!!');
                    break;
                } 
            }
        }
    }
    validInputs = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    return solutionGrid;
}


export function generateStarterGrid(solutionGrid:number[][], difficulty:number) : number[][] {
    let currentGrid = solutionGrid;

    // Remove however many cells specified in difficulty
    for (let i = 0; i < difficulty; i++) {
        // Remove random number
        let removeRow:number = randomValidIndex();
        let removeCol:number = randomValidIndex();
        currentGrid[removeRow][removeCol] = EMPTY_CELL;

        // Check if sudoku still solveable
        if (!checkUniqueSol(currentGrid)) {
            currentGrid[removeRow][removeCol] = solutionGrid[removeRow][removeCol];
        }
    }

    // Maybe: add check where if number put back 81 times, return grid
    // Maybe: make recursive function

    return currentGrid;
}
