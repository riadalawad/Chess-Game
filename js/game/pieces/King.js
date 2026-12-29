// A sub-class representing a King piece.

import Piece from "./Piece.js";

export class King extends Piece {
    constructor(isWhite) {
        super(isWhite, "K");
    }

    // Define the piece's allowed move pattern
    followsMovePattern(move) {
        const rowDiff = Math.abs(move.calculateRowDiff());
        const colDiff = Math.abs(move.calculateColDiff());

        // Moves one square in any direction

        return rowDiff <= 1 && colDiff <= 1;
    }
}
