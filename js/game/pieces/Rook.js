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

    // Given start and end positions, check if the rook can attack the destination square from the source square.
    attacks(board, move) {
        let from = move.startPos();
        let to = move.endPos();
        if (!from.equals(to)) { 
            if (board.isPositionValid(from) && board.isPositionValid(to)) {
                if (from.getRow() === to.getRow() || from.getCol() === to.getCol()) {
                    if (this.isPathClear(board, move)) {
                        return true;
                    }
                }
            }
        }

        return false;
    }
}

export default Rook;