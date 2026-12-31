// Basic globals for grid
const ROWS = 9;
const COLS = 9;
const EMPTY_CELL = 0;
const NO_CANDIDATES = -1;
const MIN_CELLS = 17;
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

function lowestPossibleCandidate(solutionGrid:number[][], row:number, col:number, invalids:number[], validInputs:number[]) : number {
    let lowestCandidateIndex:number = 0;
    while(!checkValidEntry(solutionGrid, validInputs[lowestCandidateIndex], row, col) || invalids.includes(validInputs[lowestCandidateIndex])) {
        lowestCandidateIndex++;
        if (lowestCandidateIndex >= 9) {
            return NO_CANDIDATES;
        }
    }
    return validInputs[lowestCandidateIndex];
}


function checkUniqueSolTemp(grid:number[][]) : boolean {
    // Start from start of valid inputs, check solution
    // Then start from end, check solution
    // If solutions not equivalent, not unique sol!!
    let solutionGrid1 = structuredClone(grid);
    let solutionGrid2 = structuredClone(grid);
    let validInputs1 = structuredClone(validInputs);
    let validInputs2 = structuredClone(validInputs).reverse();
    let cellCandidate:number;
    let invalids:number[][] = Array.from({length: 81}, () => []);
    console.log(`Invalids: ${invalids}`);
    let currentCell:number = 0;
    let row:number;
    let col:number;
    // Solution from normal order array
    while (currentCell < 81) {
        row = (currentCell - currentCell % 9)/9;
        col = currentCell % 9;
        console.log(row, col);
        if (solutionGrid1[row][col] === grid[row][col]) continue; // Skip cell if it's fixed
        if (solutionGrid1[row][col] !== EMPTY_CELL) {
            invalids[currentCell].push(solutionGrid1[row][col]);
            solutionGrid1[row][col] = EMPTY_CELL;
            console.log('Returning.');
            // Clear previous (forward) cell's invalids since they aren't invalid anymore
            invalids[currentCell+1] = [];
        }
        cellCandidate = lowestPossibleCandidate(solutionGrid1, row, col, invalids[currentCell], validInputs1)
        console.log(`Here is cell candidate: ${cellCandidate}`);
        if (cellCandidate !== NO_CANDIDATES) {
            solutionGrid1[row][col] = cellCandidate;
            currentCell++;
            console.log('Valid spot.');
        }
        else {
            console.log('No valid spots here.');
            console.log(invalids.slice(0, currentCell+1));
            currentCell--;
        }
        console.log(JSON.stringify(solutionGrid1));
    }
    // Solution from reversed order array
    // TODO: Put in same while loop as above
    // FOR NOW: Reset variables
    currentCell = 0;
    invalids = Array.from({length: 81}, () => []);
    while (currentCell < 81) {
        row = (currentCell - currentCell % 9)/9;
        col = currentCell % 9;
        console.log(row, col);
        if (solutionGrid2[row][col] !== grid[row][col] && solutionGrid2[row][col] !== EMPTY_CELL) {
            invalids[currentCell].push(solutionGrid2[row][col]);
            solutionGrid2[row][col] = EMPTY_CELL;
            console.log('Returning.');
            // Clear previous (forward) cell's invalids since they aren't invalid anymore
            invalids[currentCell+1] = [];
        }
        cellCandidate = lowestPossibleCandidate(solutionGrid2, row, col, invalids[currentCell], validInputs2)
        console.log(`Here is cell candidate: ${cellCandidate}`);
        if (cellCandidate !== NO_CANDIDATES) {
            solutionGrid2[row][col] = cellCandidate;
            currentCell++;
            console.log('Valid spot.');
        }
        else {
            console.log('No valid spots here.');
            console.log(invalids.slice(0, currentCell+1));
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

function checkUniqueSol(grid:number[][], diff:number) : boolean {
    if (diff < 81-MIN_CELLS) return false;
    console.log('checking unqie sol');
    // Check if singular sol'n going fwd
    let fixedCellsGrid = structuredClone(grid);
    let solutionGrid1 = structuredClone(grid), solutionGrid2 = structuredClone(grid);
    let validInputs1 = structuredClone(validInputs), validInputs2 = structuredClone(validInputs).reverse();
    let cellCandidate1:number, cellCandidate2:number;
    let invalids1:number[][] = Array.from({length: 81}, () => []), invalids2:number[][] = Array.from({length: 81}, () => []);
    let currentCell1:number = 0, currentCell2:number = 0;
    let row1:number, row2:number;
    let col1:number, col2:number;
    let travellingFwd:boolean = true;
    while (currentCell1 < 81) {
        // Get empty spot
        row1 = (currentCell1 - currentCell1 % 9)/9;
        col1 = currentCell1 % 9;
        console.log(`Row1: ${row1}, Col1: ${col1}`);
        if (fixedCellsGrid[row1][col1] !== EMPTY_CELL) {
            if(travellingFwd) currentCell1++;
            else currentCell1--;
            continue;
        }
        console.log(`Travelling fwd: ${travellingFwd}`);
        if (travellingFwd) invalids1[currentCell1] = [];
        travellingFwd = true;
        if (solutionGrid1[row1][col1] !== EMPTY_CELL) {
            invalids1[currentCell1].push(solutionGrid1[row1][col1]);
            solutionGrid1[row1][col1] = EMPTY_CELL;
        }

        cellCandidate1 = lowestPossibleCandidate(solutionGrid1, row1, col1, invalids1[currentCell1], validInputs1)
        if (cellCandidate1 !== NO_CANDIDATES) {
            solutionGrid1[row1][col1] = cellCandidate1;
            currentCell1++;
        }
        else {
            currentCell1--;
            travellingFwd = false;
        }
    }
    travellingFwd = true;
    while (currentCell2 < 81) {
        // Get empty spot
        row2 = (currentCell2 - currentCell2 % 9)/9;
        col2 = currentCell2 % 9;
        console.log(`Row2: ${row2}, Col2: ${col2}`);
        if (fixedCellsGrid[row2][col2] !== EMPTY_CELL) {
            if(travellingFwd) currentCell2++;
            else currentCell2--;
            continue;
        }
        console.log(`Travelling fwd: ${travellingFwd}`);
        if (travellingFwd) invalids2[currentCell2] = [];
        travellingFwd = true;
        if (solutionGrid2[row2][col2] !== EMPTY_CELL) {
            invalids2[currentCell2].push(solutionGrid2[row2][col2]);
            solutionGrid2[row2][col2] = EMPTY_CELL;
        }

        cellCandidate2 = lowestPossibleCandidate(solutionGrid2, row2, col2, invalids2[currentCell2], validInputs2)
        if (cellCandidate2 !== NO_CANDIDATES) {
            solutionGrid2[row2][col2] = cellCandidate2;
            currentCell2++;
        }
        else {
            currentCell2--;
            travellingFwd = false;
        }
    }
    // TODO: Combine both while loops above into a single while loop
    // TODO: Replace below check with something more efficient
    if (JSON.stringify(solutionGrid1) === JSON.stringify(solutionGrid2)) {
        return true;
    }
    return false;
}

// Uses backtracking algorithm
// npx.cmd tsc grid_generation.ts
// npx.cmd serve
export function generateSolutionGrid() : number[][] {
    // Fill solution grid array with empty cell values
    // Take empty array of length ROWS, then make each item array of length COLS (so 9x9 total) of EMPTY_CELL
    let solutionGrid : number[][] = Array.from({length: ROWS}, () => Array(COLS).fill(EMPTY_CELL));
    //console.log(solutionGrid);

    let cellCandidate:number;
    let invalids:number[][] = Array.from({length: 81}, () => []);
    //console.log(`Invalids: ${invalids}`);
    let currentCell:number = 0;
    let row:number;
    let col:number;
    while (currentCell < 81) {
        shuffleArray();
        row = (currentCell - currentCell % 9)/9;
        col = currentCell % 9;
        //console.log(row, col);
        if (solutionGrid[row][col] !== EMPTY_CELL) {
            invalids[currentCell].push(solutionGrid[row][col]);
            solutionGrid[row][col] = EMPTY_CELL;
            //console.log('Returning.');
            // Clear previous (forward) cell's invalids since they aren't invalid anymore
            invalids[currentCell+1] = [];
        }
        cellCandidate = lowestPossibleCandidate(solutionGrid, row, col, invalids[currentCell], validInputs)
        //console.log(`Here is cell candidate: ${cellCandidate}`);
        if (cellCandidate !== NO_CANDIDATES) {
            solutionGrid[row][col] = cellCandidate;
            currentCell++;
            //console.log('Valid spot.');
        }
        else {
            //console.log('No valid spots here.');
            //console.log(invalids.slice(0, currentCell+1));
            currentCell--;
        }
        //console.log(JSON.stringify(solutionGrid));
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
        if (!checkUniqueSol(currentGrid, difficulty)) {
            currentGrid[removeRow][removeCol] = solutionGrid[removeRow][removeCol];
            i--;
        }
        console.log(`Inside generateStarterGrid, i is ${i}`);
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