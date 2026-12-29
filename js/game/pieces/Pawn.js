// A sub-class representing a Pawn piece.

import Piece from "./Piece.js";
import * as HELPERS from "../helpers.js";

export default class Pawn extends Piece {
    constructor(isWhite) {
        super(isWhite, "P");
    }

    // Returns the row direction the pawn moves in:
    // -1 for white (towards smaller row numbers), vice versa for black
    getMoveDirection() {
        return this.isWhite ? -1 : 1;
    }

    // Define the piece's allowed attack pattern
    followsAttackPattern(move) {
        // Attacks one square diagonally forwards in either direction

        return (
            move.calculateRowDiff() === this.getMoveDirection() &&
            Math.abs(move.calculateColDiff()) === 1
        )
    }

    // Checks the pawn's advancing/non-capturing moves: one square forward, or two on the first move
    canAdvance(board, move) {
        // Forward moves must stay in the same column
        if (move.calculateColDiff() !== 0) {
            return false;
        }

        const rowDiff = move.calculateRowDiff();
        const direction = this.getMoveDirection();

        // A pawn can't capture forwards, so the end square must be empty
        if (board.getPieceAtPosition(move.endPos) !== null) {
            return false;
        }

        // One square forward is always allowed
        if (rowDiff === direction) {
            return true;
        }

        // Two squares is only allowed from the starting row, and the path must be clear
        if (rowDiff === direction * 2) {
            const pawnRow = HELPERS.getPawnRow(this.isWhite);

            return (
                move.startPos.row === pawnRow
                && this.isPathClear(board, move)
            )
        }

        return false;
    }

    // Checks if the piece can reach the end square by its own movement rules
    // (Overriden from Piece class)
    isMovePseudoLegal(board, move) {
        if (!move.endPos.isOnBoard()) {
            return false;
        }

        // Attacks are only legal if there is an enemy piece to capture
        if (this.attacks(board, move)) {
            const target = board.getPieceAtPosition(move.endPos);
            return target !== null && !this.isSameColour(target);
        }

        return this.canAdvance(board, move);
    }
}
