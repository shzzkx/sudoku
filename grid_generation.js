// Basic globals for grid
const ROWS = 9;
const COLS = 9;
const EMPTY_CELL = 0;
const NO_CANDIDATES = -1;
const MIN_CELLS = 17;
let validInputs = [1, 2, 3, 4, 5, 6, 7, 8, 9];
function randomValidInput() {
    let randomVal = Math.floor(Math.random() * (9)); // Generates from 0-1, then scales by 9 for 0-9, then floors so no decimals
    return validInputs[randomVal];
}
function randomValidIndex() {
    return Math.floor(Math.random() * 9);
}
// Fischer-Yates shuffle method
function shuffleArray() {
    let originalIndex = validInputs.length;
    while (originalIndex !== 0) {
        originalIndex--;
        let randomIndex = randomValidIndex();
        [validInputs[originalIndex], validInputs[randomIndex]] = [validInputs[randomIndex], validInputs[originalIndex]];
    }
}
function checkValidEntry(solutionGrid, num, row, col) {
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
            if (solutionGrid[boxRowStart + i][boxColStart + j] === num && boxColStart + j !== col)
                return false;
        }
    }
    return true;
}
function lowestPossibleCandidate(solutionGrid, row, col, invalids, validInputs) {
    let lowestCandidateIndex = 0;
    while (!checkValidEntry(solutionGrid, validInputs[lowestCandidateIndex], row, col) || invalids.includes(validInputs[lowestCandidateIndex])) {
        lowestCandidateIndex++;
        if (lowestCandidateIndex >= 9) {
            return NO_CANDIDATES;
        }
    }
    return validInputs[lowestCandidateIndex];
}
function checkUniqueSol(grid) {
    // Start from start of valid inputs, check solution
    // Then start from end, check solution
    // If solutions not equivalent, not unique sol!!
    let solutionGrid1 = structuredClone(grid);
    let solutionGrid2 = structuredClone(grid);
    let validInputs1 = structuredClone(validInputs);
    let validInputs2 = structuredClone(validInputs).toReversed();
    let cellCandidate;
    let invalids = Array.from({ length: 81 }, () => []);
    console.log(`Invalids: ${invalids}`);
    let currentCell = 0;
    let row;
    let col;
    // Solution from normal order array
    while (currentCell < 81) {
        row = (currentCell - currentCell % 9) / 9;
        col = currentCell % 9;
        console.log(row, col);
        if (solutionGrid1[row][col] !== EMPTY_CELL) {
            invalids[currentCell].push(solutionGrid1[row][col]);
            solutionGrid1[row][col] = EMPTY_CELL;
            console.log('Returning.');
            // Clear previous (forward) cell's invalids since they aren't invalid anymore
            invalids[currentCell + 1] = [];
        }
        cellCandidate = lowestPossibleCandidate(solutionGrid1, row, col, invalids[currentCell], validInputs1);
        console.log(`Here is cell candidate: ${cellCandidate}`);
        if (cellCandidate !== NO_CANDIDATES) {
            solutionGrid1[row][col] = cellCandidate;
            currentCell++;
            console.log('Valid spot.');
        }
        else {
            console.log('No valid spots here.');
            console.log(invalids.slice(0, currentCell + 1));
            currentCell--;
        }
        console.log(JSON.stringify(solutionGrid1));
    }
    // Solution from reversed order array
    // TODO: Put in same while loop as above
    // FOR NOW: Reset variables
    currentCell = 0;
    invalids = Array.from({ length: 81 }, () => []);
    while (currentCell < 81) {
        row = (currentCell - currentCell % 9) / 9;
        col = currentCell % 9;
        console.log(row, col);
        if (solutionGrid2[row][col] !== EMPTY_CELL) {
            invalids[currentCell].push(solutionGrid2[row][col]);
            solutionGrid2[row][col] = EMPTY_CELL;
            console.log('Returning.');
            // Clear previous (forward) cell's invalids since they aren't invalid anymore
            invalids[currentCell + 1] = [];
        }
        cellCandidate = lowestPossibleCandidate(solutionGrid2, row, col, invalids[currentCell], validInputs2);
        console.log(`Here is cell candidate: ${cellCandidate}`);
        if (cellCandidate !== NO_CANDIDATES) {
            solutionGrid2[row][col] = cellCandidate;
            currentCell++;
            console.log('Valid spot.');
        }
        else {
            console.log('No valid spots here.');
            console.log(invalids.slice(0, currentCell + 1));
            currentCell--;
        }
        console.log(JSON.stringify(solutionGrid2));
    }
    // TODO: Replace below check with something more efficient
    if (JSON.stringify(solutionGrid1) === JSON.stringify(solutionGrid2)) {
        return true;
    }
    return false;
}
// Attempt at backtracking algorithm
// npx.cmd tsc grid_generation.ts
// npx.cmd serve
export function generateSolutionGrid() {
    // Fill solution grid array with empty cell values
    // Take empty array of length ROWS, then make each item array of length COLS (so 9x9 total) of EMPTY_CELL
    let solutionGrid = Array.from({ length: ROWS }, () => Array(COLS).fill(EMPTY_CELL));
    console.log(solutionGrid);
    let cellCandidate;
    let invalids = Array.from({ length: 81 }, () => []);
    console.log(`Invalids: ${invalids}`);
    let currentCell = 0;
    let row;
    let col;
    while (currentCell < 81) {
        shuffleArray();
        row = (currentCell - currentCell % 9) / 9;
        col = currentCell % 9;
        console.log(row, col);
        if (solutionGrid[row][col] !== EMPTY_CELL) {
            invalids[currentCell].push(solutionGrid[row][col]);
            solutionGrid[row][col] = EMPTY_CELL;
            console.log('Returning.');
            // Clear previous (forward) cell's invalids since they aren't invalid anymore
            invalids[currentCell + 1] = [];
        }
        cellCandidate = lowestPossibleCandidate(solutionGrid, row, col, invalids[currentCell], validInputs);
        console.log(`Here is cell candidate: ${cellCandidate}`);
        if (cellCandidate !== NO_CANDIDATES) {
            solutionGrid[row][col] = cellCandidate;
            currentCell++;
            console.log('Valid spot.');
        }
        else {
            console.log('No valid spots here.');
            console.log(invalids.slice(0, currentCell + 1));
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
export function generateStarterGrid(solutionGrid, difficulty) {
    let currentGrid = structuredClone(solutionGrid);
    // Remove however many cells specified in difficulty
    for (let i = 0; i < difficulty; i++) {
        // Remove random number
        let removeRow = randomValidIndex();
        let removeCol = randomValidIndex();
        currentGrid[removeRow][removeCol] = EMPTY_CELL;
        // Check if sudoku still solveable
        if (!checkUniqueSol(currentGrid)) {
            currentGrid[removeRow][removeCol] = solutionGrid[removeRow][removeCol];
            i--;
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
