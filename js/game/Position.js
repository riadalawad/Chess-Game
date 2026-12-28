// A class representing a position on the chess board, consisting of a row and column.

import * as CONSTANTS from "./constants.js";

export default class Position {
    #row;
    #col;

    constructor(row, col) {
        this.#row = row;
        this.#col = col;
    }

    // Getter to return the position row
    get row() {
        return this.#row;
    }

    // Getter to return the position col
    get col() {
        return this.#col;
    }

    // Method to check if two positions are equal
    equals(otherPos) {
        return (
            (otherPos != null) &&
            (this.row === otherPos.row) &&
            (this.col === otherPos.col)
        )
    }

    // Method to check if a position is within the bounds of the chess board
    isOnBoard() {
        return (
            this.row >= 0 && this.row < CONSTANTS.BOARD_SIZE &&
            this.col >= 0 && this.col < CONSTANTS.BOARD_SIZE
        )
    }
}