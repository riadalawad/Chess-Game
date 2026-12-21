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
    getRow() {
        return this.#row;
    }

    // Getter to return the position col
    getCol() {
        return this.#col;
    }

    // Method to check if two positions are equal
    equals(otherPos) {
        return (
            (otherPos != null) &&
            (this.getRow() === otherPos.getRow()) &&
            (this.getCol() === otherPos.getCol())
        )
    }

    // Method to check if a position is within the bounds of the chess board
    isOnBoard() {
        return (
            this.getRow() >= 0 && this.getRow() < CONSTANTS.BOARD_SIZE &&
            this.getCol() >= 0 && this.getCol() < CONSTANTS.BOARD_SIZE
        )
    }
}