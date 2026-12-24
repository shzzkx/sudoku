// Basic globals for grid
const ROWS = 9;
const COLS = 9;
const EMPTY_CELL = 0;
const NO_CANDIDATES = -1;
let validInputs : number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];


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
        for (let j = 0; j < 3; j++) {
            if (solutionGrid[boxRowStart+i][boxColStart+j] === num && boxColStart+j !== col) return false;
        }
    }
    return true;
}

function checkUniqueSol(grid:number[][]) : boolean {
    return true; // TEMP
}

function lowestPossibleCandidate(solutionGrid:number[][], row:number, col:number, invalids:number[]) : number {
    let lowestCandidateIndex:number = 0;
    while(!checkValidEntry(solutionGrid, validInputs[lowestCandidateIndex], row, col) || invalids.includes(validInputs[lowestCandidateIndex])) {
        lowestCandidateIndex++;
        if (lowestCandidateIndex >= 9) {
            return NO_CANDIDATES;
        }
    }
    return validInputs[lowestCandidateIndex];
}

// Attempt at backtracking algorithm
// npx.cmd tsc grid_generation.ts
// npx.cmd serve

// Errors: might be in lowestPossibleCandidate AND defintely with assigning cell
export function generateSolutionGrid() : number[][] {
    // Fill solution grid array with empty cell values
    // Take empty array of length ROWS, then make each item array of length COLS (so 9x9 total) of EMPTY_CELL
    let solutionGrid : number[][] = Array.from({length: ROWS}, () => Array(COLS).fill(EMPTY_CELL));
    console.log(solutionGrid);

    let cellCandidate:number;
    let invalids:number[][] = Array.from({length: 81}, () => []);
    console.log(`Invalids: ${invalids}`);
    let currentCell:number = 0;
    let row:number;
    let col:number;
    while (currentCell < 81) {
        shuffleArray();
        row = (currentCell - currentCell % 9)/9;
        col = currentCell % 9;
        console.log(row, col);
        if (solutionGrid[row][col] !== EMPTY_CELL) {
            invalids[currentCell].push(solutionGrid[row][col]);
            solutionGrid[row][col] = EMPTY_CELL;
            console.log('Returning.');
            // Clear previous (forward) cell's invalids since they aren't invalid anymore
            invalids[currentCell+1] = [];
        }
        cellCandidate = lowestPossibleCandidate(solutionGrid, row, col, invalids[currentCell])
        console.log(`Here is cell candidate: ${cellCandidate}`);
        if (cellCandidate !== NO_CANDIDATES) {
            solutionGrid[row][col] = cellCandidate;
            currentCell++;
            console.log('Valid spot.');
        }
        else {
            console.log('No valid spots here.');
            console.log(invalids.slice(0, currentCell+1));
            currentCell--;
        }
        console.log(JSON.stringify(solutionGrid));
    }

    // Go to the first empty spot
    // Place the lowest possible number there
        // Lowest possible determined by: that number is not in that row, col, or box
    // Repeat until:
        // No numbers can fit in an empty spot validly
    // Then:
        // delete that empty cell and go back to the previous cell and delete it too
        // get rid of that number as lowest possible number
        // Repeat earlier loop
    validInputs = [1, 2, 3, 4, 5, 6, 7, 8, 9];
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

    return currentGrid;
}


/* TODO:
-> Separate functions into different files
-----> grid_generation should only contain generation functions
-----> generation_functions should contain everything else
 */