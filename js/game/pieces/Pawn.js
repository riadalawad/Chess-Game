// A sub-class representing a pawn piece.

import Piece from "./Piece.js";
import Position from "../Position.js";
import * as CONSTANTS from "../constants.js";

export class Pawn extends Piece {
    constructor(isWhite) {
        super(isWhite, "P");
    }

    // Returns the row direction this pawn moves in:
    // -1 for white (towards smaller row numbers), vice versa for black
    getMoveDirection() {
        return this.isWhite() ? -1 : 1;
    }

    // Returns the row this pawn starts on (one row in front of its back row)
    getStartingRow() {
        return this.isWhite() ? CONSTANTS.WHITE_START - 1 : CONSTANTS.BLACK_START + 1;
    }

    canMove(board, move) {
        const direction = this.getMoveDirection();
        const from = move.startPos;
        const to = move.endPos;

        // How many rows the pawn moves
        const rowDifference = to.row - from.row;

        // How many columns the pawn moves
        const colDifference = to.col - from.col;

        // Pawn can only move straight forwards into an empty square
        if (colDifference === 0 && rowDifference === direction) {
            return board.getPieceAtPosition(to) === null;
        }

        // Pawn can move two squares forward from its starting position
        if (colDifference === 0 && rowDifference === direction * 2) {
            // Pawn must be on its starting row and must not have moved
            if (from.row !== this.getStartingRow() || this.hasMoved()) {
                return false;
            }

            // Both the square it passes over and the square it lands on must be empty
            const middle = new Position(from.row + direction, from.col);
            return board.getPieceAtPosition(middle) === null && board.getPieceAtPosition(to) === null;
        }

        // Pawn captures diagonally forwards
        if (Math.abs(colDifference) === 1 && rowDifference === direction) {
            const targetPiece = board.getPieceAtPosition(to);

            // Can only capture an enemy piece
            return targetPiece !== null && !this.isSameColour(targetPiece);
        }

        return false;
    }

    attacks(board, move) {
        const from = move.startPos();
        const to = move.endPos();

        const rowDifference = to.row - from.row;
        const colDifference = to.col - from.col;

        // Pawn attacks one square diagonally forwards, regardless of occupancy
        return (
            rowDifference === this.getMoveDirection() &&
            Math.abs(colDifference) === 1
        );
    }
}
