// A sub-class representing a knight piece.

import Piece from "./Piece.js";
import Position from "../Position.js";

export class Knight extends Piece {
    constructor(isWhite) {
        super(isWhite, "N");
    }

    // Given start and end positions, check if the knight can attack the destination square from the source square.
    attacks(board, move) {
        const from = move.startPos;
        const to = move.endPos;

        const rowDiff = Math.abs(to.getRow() - from.getRow());
        const colDiff = Math.abs(to.getCol() - from.getCol());

        // Knights can only move two squares in one direction and one square the other direction

        return (
            (rowDiff === 2 && colDiff === 1) ||
            (rowDiff === 1 && colDiff === 2)
        );
    }
}
