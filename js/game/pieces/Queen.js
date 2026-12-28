// A sub-class representing a queen piece.

import Piece from "./Piece.js";

export class Queen extends Piece {
    // Constructor method to declare and intialise pieces
    constructor(isWhite) {
        super(isWhite, "Q");
    }

    // Given start and end positions, check if the queen can attack the destination square from the source square.
    attacks(board, move) {
        const from = move.startPos;
        const to = move.endPos;

        if (!from.equals(to)) {
            if (from.isOnBoard() && to.isOnBoard()) {
                const rowDiff = Math.abs(to.row - from.row);
                const colDiff = Math.abs(to.col - from.col);
                if (rowDiff === 0 || colDiff === 0 || rowDiff === colDiff) {
                    if (this.isPathClear(board, move)) {
                        return true;
                    }
                }
            }
        }
        return false;
    }
}