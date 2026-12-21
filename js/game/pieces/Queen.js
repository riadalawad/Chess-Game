// A sub-class representing a queen piece.

import Piece from "./Piece.js";

export class Queen extends Piece {
    // Constructor method to declare and intialise pieces
    constructor(isWhite) {
        super(isWhite, "Q");
    }

    // Given start and end positions, check if the queen can legally move to the destination square from the source square.
    canMove(board, move) {
        if (!this.attacks(board, move)) {
            return false;
        }

        const target = board.getPieceAtPosition(move.endPos());
        return !target || !this.isSameColour(target);
    }

    // Given start and end positions, check if the queen can attack the destination square from the source square.
    attacks(board, move) {
        const from = move.startPos;
        const to = move.endPos;

        if (!from.equals(to)) {
            if (board.isPositionValid(from) && board.isPositionValid(to)) {
                const rowDiff = Math.abs(to.getRow() - from.getRow());
                const colDiff = Math.abs(to.getCol() - from.getCol());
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