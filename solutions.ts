export const solutionGridTemp : number[][] = [[7, 5, 4, 2, 3, 1, 9, 6, 8],
                                [9, 8, 6, 7, 4, 5, 2, 1, 3],
                                [3, 2, 1, 9, 6, 8, 4, 5, 7],
                                [4, 3, 5, 1, 7, 2, 8, 9, 6],
                                [6, 1, 9, 8, 5, 4, 7, 3, 2],
                                [2, 7, 8, 3, 9, 6, 1, 4, 5],
                                [5, 4, 7, 6, 2, 9, 3, 8, 1],
                                [8, 9, 2, 5, 1, 3, 6, 7, 4],
                                [1, 6, 3, 4, 8, 7, 5, 2 , 9]];

// Basic globals for grid
const ROWS = 9;
const COLS = 9;
const EMPTY_CELL = 0;
// Globals for which game mode the user is in; number represents how many empty cells in the grid
/*const EASY_MODE = 10;
const MEDIUM_MODE = 20;
const HARD_MODE = 30;*/ //TODO: Put this (and func generating board) in separate file

let solutionGrid : number[][] = [Array(9).fill(Array(9).fill(0))];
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

function checkValidEntry(num:number, row:number, col:number) : boolean {
    // Check if row conflict
    for (let i = 0; i < ROWS; i++) {
        
    }
    // Check if column conflict
    // Check if box conflict
    return true;
}

function generateSolutionGrid() : void {
    let currentIndex : number;
    // Put in random values from 1-9 one box at a time
    for (let i = 0; i < ROWS; i++) {
        for (let j = 0; j < COLS; j++) {
            shuffleArray();
            currentIndex = 0;
            solutionGrid[i][j] = validInputs[currentIndex];
            if (!checkValidEntry(validInputs[currentIndex], i, j)) {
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

        // Make sure there are no conflicts in row, col, or box
        // If so, change cell back to empty, then pick another random value from number[] to put in
    // check final solution one more time just in case - eventually get rid of this part
    validInputs = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    // return grid
}