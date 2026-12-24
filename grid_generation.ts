// Basic globals for grid
const ROWS = 9;
const COLS = 9;
const EMPTY_CELL = 0;
let validInputs : number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];


function randomValidInput() : number {
    let randomVal : number = Math.floor(Math.random() * (9)); // Generates from 0-1, then scales by 9 for 0-9, then floors so no decimals
    console.log('a');
    return validInputs[randomVal];
}

function randomValidIndex() : number {
    console.log('b');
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
    console.log('c');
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
        for (let j = 0; j < 3; j++) {
            if (solutionGrid[boxRowStart][boxColStart] === num && boxColStart !== col) return false;
            boxColStart++;
        }
        boxColStart -= 2;
        boxRowStart++;
    }
    console.log('d');
    return true;
}

function checkUniqueSol(grid:number[][]) : boolean {
    console.log('e');
    return true; // TEMP
}

// Attempt at backtracking algorithm
export function generateSolutionGrid() : number[][] {
    console.log('temp');
    // Fill solution grid array with empty cell values
    // Take empty array of length ROWS, then make each item array of length COLS (so 9x9 total) of EMPTY_CELL
    let solutionGrid : number[][] = Array.from({length: ROWS}, () => Array(COLS).fill(EMPTY_CELL));
    console.log(solutionGrid);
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
            }
        }
    }
    validInputs = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    console.log('f');
    return solutionGrid;
}



export function generateStarterGrid(solutionGrid:number[][], difficulty:number) : number[][] {
    let currentGrid = structuredClone(solutionGrid);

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
    console.log('g');

    return currentGrid;
}
