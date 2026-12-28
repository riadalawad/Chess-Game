// A sub-class representing a pawn piece.

import Piece from "./Piece.js";
import Position from "../Position.js";
import * as CONSTANTS from "../constants.js";
import * as HELPERS from "../helpers.js";

export class Pawn extends Piece {
    constructor(isWhite) {
        super(isWhite, "P");
    }

    // Returns the row direction this pawn moves in:
    // -1 for white (towards smaller row numbers), vice versa for black
    getMoveDirection() {
        return this.isWhite ? -1 : 1;
    }

    canMove(board, move) {
        const direction = this.getMoveDirection();
        const from = move.startPos;
        const to = move.endPos;

        // How many rows and column the pawn moves
        const rowDiff = move.calculateRowDiff();
        const colDiff = move.calculateColDiff();

        // Pawn can only move straight forwards into an empty square
        if (colDiff === 0 && rowDiff === direction) {
            return board.getPieceAtPosition(to) === null;
        }

        // Pawn can move two squares forward from its starting position
        if (colDiff === 0 && rowDiff === direction * 2) {
            // Pawn must be on its starting row and must not have moved
            if (from.row !== HELPERS.getPawnRow(this.isWhite) || this.hasMoved()) {
                return false;
            }

            // Both the square it passes over and the square it lands on must be empty
            const middle = new Position(from.row + direction, from.col);

            return board.getPieceAtPosition(middle) === null && board.getPieceAtPosition(to) === null;
        }

        // Pawn captures diagonally forwards
        if (Math.abs(colDiff) === 1 && rowDiff === direction) {
            const targetPiece = board.getPieceAtPosition(to);

            // Can only capture an enemy piece
            return targetPiece !== null && !this.isSameColour(targetPiece);
        }

        return false;
    }

    attacks(board, move) {
        const from = move.startPos;
        const to = move.endPos;

        const rowDiff = move.calculateRowDiff();
        const colDiff = move.calculateColDiff();

        // Pawn attacks one square diagonally forwards, regardless of occupancy
        return (
            rowDiff === this.getMoveDirection() &&
            Math.abs(colDiff) === 1
        );
    }
}
