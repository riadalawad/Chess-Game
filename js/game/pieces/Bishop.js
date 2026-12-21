// A sub-class representing a bishop piece.

import Piece from "./Piece.js";
import Position from "../Position.js";

export class Bishop extends Piece {
    constructor(isWhite) {
        super(isWhite, "B");
    }

    // Given start and end positions, check if the rook can attack the destination square from the source square.
    attacks(board, move) {
        let from = move.startPos();
        let to = move.endPos();
        
        if (!from.equals(to)) { 
            if (board.isPositionValid(from) && board.isPositionValid(to)) {
                const rowDiff = Math.abs(to.getRow() - from.getRow());
                const colDiff = Math.abs(to.getCol() - from.getCol());
                if (rowDiff === colDiff) {
                    if (this.isPathClear(board, from, to)) {
                        return true;
                    }
                }
            }
        }

        return false;
    }
}
