// A sub-class representing a rook piece.

// can move horizontally or vertically; canMove() -> in piece class (overridable)
//      check if rows are equal or cols are equal
//      from and to positions must be different

// check if there are any obstructions; isPathClear() -> in piece class (overridable)

// check if out of bounds; board isPositionValid() -> in board class (overridable)
import Piece from "./Piece.js";
import Position from "../Position.js";
import Piece from "./Piece.js";

export class Rook extends Piece {
    // Constructor method to declare and intialise pieces
    constructor(isWhite) {
        super(isWhite, "R");
    }

    // Given start and end positions, check if the rook can legally move to the destination square from the source square.
    canMove(board, from, to) {
        if (!this.attacks(board, from, to)) {
            return false;
        }

        const target = board.getPieceAtPosition(to);
        return !target || !this.isSameColour(target);
    }

    // Given start and end positions, check if the rook can attack the destination square from the source square.
    attacks(board, from, to) {
        if (!from.equals(to)) { 
            if (board.isPositionValid(from) && board.isPositionValid(to)) {
                if (from.getRow() === to.getRow() || from.getCol() === to.getCol()) {
                    if (this.isPathClear(board, from, to)) {
                        return true;
                    }
                }
            }
        }

        return false;
    }
}

export default Rook;