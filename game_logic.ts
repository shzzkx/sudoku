import { solutionGrid } from './solutions';

const ROWS = 9;
const COLS = 9;
const EMPTY_CELL = 0;

let currentGrid: number[][] = Array(ROWS).fill(Array(COLS).fill(0));

let testGrid = [[0, 5, 4, 2, 3, 1, 9, 6, 8],
                [0, 8, 6, 7, 4, 5, 2, 1, 3],
                [3, 0, 1, 9, 6, 8, 4, 5, 7],
                [4, 0, 5, 1, 7, 2, 8, 9, 6],
                [6, 1, 0, 8, 5, 4, 7, 3, 2],
                [2, 7, 0, 3, 9, 6, 1, 4, 5],
                [5, 4, 7, 6, 2, 9, 3, 8, 1],
                [8, 9, 2, 5, 1, 3, 6, 7, 4],
                [1, 6, 0, 4, 8, 7, 5, 2, 9]];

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

function isCorrectmove(row: number, col: number, num: number): boolean {
    if (isValidMove(row, col, num) === false) return false;
    // Check if number can go in that row
    if (solutionGrid[row][col] === num) {
        return true;
    }
    return false;
}