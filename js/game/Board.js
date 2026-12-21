// A class representing the chess board, made up of a 2d array of squares.

import * as CONSTANTS from "./constants.js";

export default class Board {
    // 2D array to represent the squares of the chess board
    #squares = Array.from({ length: CONSTANTS.BOARD_SIZE }, () =>
        Array(CONSTANTS.BOARD_SIZE).fill(null));

    constructor() {

    }

    // Getter to access the squares of the board
    get squares() {
        return this.#squares;
    }

    // Getter to return the piece at a certain position (or null if empty)
    getPieceAtPosition(pos) {
        return this.#squares[pos.getRow()][pos.getCol()];
    }

    // Setter to place a piece at a certain position
    setPieceAtPosition(pos, piece) {
        this.#squares[pos.getRow()][pos.getCol()] = piece;
    }



}

