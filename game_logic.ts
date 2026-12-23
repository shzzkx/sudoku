import { solutionGrid } from './solutions.js';

// Basic globals for grid
const ROWS = 9;
const COLS = 9;
const EMPTY_CELL = 0;
// Globals for which game mode the user is in; number represents how many empty cells in the grid
/*const EASY_MODE = 10;
const MEDIUM_MODE = 20;
const HARD_MODE = 30;*/ //TODO: Put this (and func generating board) in separate file

let currentGrid: number[][] = Array(ROWS).fill(Array(COLS).fill(EMPTY_CELL));

let testGrid = solutionGrid;

function isValidMove(row: number, col: number, num: number): boolean {
    if (currentGrid[row][col]!==EMPTY_CELL) {
        console.log(`Invalid move: Row ${row}, col ${col} is already filled.`);
        return false;
    }
    else if (num < 1 || num > 9) {
        console.log(`Invalid move: Number is not from 1 to 9.`);
        return false;
    }
    return true;
}

function isCorrectMove(row: number, col: number, num: number): boolean {
    if (isValidMove(row, col, num) === false) return false;
    // Check if number can go in that row
    if (solutionGrid[row][col] === num) {
        currentGrid[row][col] = num;
        console.log(`Correct.`);
        return true;
    }
    console.log(`Incorrect.`);
    return false;
}


export { ROWS, COLS, EMPTY_CELL, currentGrid, testGrid, solutionGrid as solutionGrid, isValidMove, isCorrectMove }