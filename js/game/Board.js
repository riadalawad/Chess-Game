// A class representing the chess board, made up of a 2d array of squares.

import * as CONSTANTS from "./constants.js";
import Position from "./Position.js";
import Pieces from "./pieces/index.js";

// Array of piece classes in the order they appear on the back row of the chess board
const BACK_ROW_PIECES = [
    Pieces.Rook,
    Pieces.Knight,
    Pieces.Bishop,
    Pieces.Queen,
    Pieces.King,
    Pieces.Bishop,
    Pieces.Knight,
    Pieces.Rook
];

export default class Board {
    // 2D array to represent the squares of the chess board
    #squares = Array.from({ length: CONSTANTS.BOARD_SIZE }, () =>
        Array(CONSTANTS.BOARD_SIZE).fill(null));

    constructor() {
        this.initialiseStartingPosition();
    }

    // Getter to access the squares of the board
    get squares() {
        return this.#squares;
    }

    // Method to place all pieces in their starting positions on the board
    initialiseStartingPosition() {
        for (let isWhite of [false, true]) {
            // Determine the starting rows for pawns and back row pieces
            const backRow = isWhite ? CONSTANTS.WHITE_START : CONSTANTS.BLACK_START;
            const pawnRow = isWhite ? CONSTANTS.WHITE_START - 1 : CONSTANTS.BLACK_START + 1;

            // Create back-row pieces and pawns
            for (let col = 0; col < CONSTANTS.BOARD_SIZE; col++) {
                // back-row piece
                this.setPieceAtPosition(new Position(backRow, col), new BACK_ROW_PIECES[col](isWhite));

                // pawn piece
                this.setPieceAtPosition(new Position(pawnRow, col), new Pieces.Pawn(isWhite));
            }
        }
    }


    // Getter to return the piece at a certain position (or null if empty)
    getPieceAtPosition(pos) {
        return this.#squares[pos.row][pos.col];
    }

    // Setter to place a piece at a certain position
    setPieceAtPosition(pos, piece) {
        if (piece == null) {
            throw new Error("No piece provided to set at position");
        }

        this.#squares[pos.row][pos.col] = piece;
    }

    // Setter to remove a piece from a certain position
    removePieceAtPosition(pos) {
        this.#squares[pos.row][pos.col] = null;
    }
}

