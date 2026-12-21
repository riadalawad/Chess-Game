<<<<<<< HEAD
import Piece from "./Piece.js";

class Queen extends Piece
{
    // Constructor method to declare and intialise pieces
    constructor(isWhite)
    {
        super(isWhite, "Q");
    }

    // Given start and end positions, check if the queen can legally move to the destination square from the source square.
    canMove(board, from, to) {
        if (!this.attacks(board, from, to)) {
            return false;
        }

        const target = board.getPieceAtPosition(to);
        return !target || !this.isSameColour(target);
    }

    // Given start and end positions, check if the queen can attack the destination square from the source square.
    attacks(board, from, to) {
        if (!from.equals(to)) {
            if (board.isPositionValid(from) && board.isPositionValid(to)) {
                const rowDiff = Math.abs(to.getRow() - from.getRow());
                const colDiff = Math.abs(to.getCol() - from.getCol());
                if (rowDiff === 0 || colDiff === 0 || rowDiff === colDiff) {
                    if (this.isPathClear(board, from, to)) {
                        return true;
                    }
                }
            }
        }
        return false;
    }
}

export default Queen;
=======
// A sub-class representing a queen piece.

import Piece from "./Piece.js";
import Position from "../Position.js";

export class Queen extends Piece {
    constructor(isWhite) {
        super(isWhite, "Q");
    }
}
>>>>>>> 2a13b16107ce7a4031aec7ae16a500ce24afdbf8
