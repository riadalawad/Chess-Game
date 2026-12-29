// A sub-class representing a King piece.

import Piece from "./Piece.js";

export default class King extends Piece {
    constructor(isWhite) {
        super(isWhite, "K");
    }

    // Define the piece's allowed attack pattern
    followsAttackPattern(move) {
        const rowDiff = Math.abs(move.calculateRowDiff());
        const colDiff = Math.abs(move.calculateColDiff());

        // Attacks one square in any direction

        return rowDiff <= 1 && colDiff <= 1;
    }
}
