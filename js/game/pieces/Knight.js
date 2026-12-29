// A sub-class representing a Knight piece.

import Piece from "./Piece.js";

export default class Knight extends Piece {
    constructor(isWhite) {
        super(isWhite, "N");
    }

    // Define the piece's allowed attack pattern
    followsAttackPattern(move) {
        const rowDiff = Math.abs(move.calculateRowDiff());
        const colDiff = Math.abs(move.calculateColDiff());

        // Attacks two squares in one direction and one square the other direction

        return (
            (rowDiff === 2 && colDiff === 1) ||
            (rowDiff === 1 && colDiff === 2)
        );
    }

    // This piece jump over other pieces, so nothing can block them
    isPathClear(board, move) {
        return true;
    }
}
