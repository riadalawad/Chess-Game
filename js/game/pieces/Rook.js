// A sub-class representing a rook piece.

// can move horizontally or vertically; canMove() -> in piece class (overridable)
//      check if rows are equal or cols are equal
//      from and to positions must be different

// check if there are any obstructions; isPathClear() -> in piece class (overridable)

// check if out of bounds; board isPositionValid() -> in board class (overridable)
import Piece from "./Piece.js";
import Position from "../Position.js";

export class Rook extends Piece {
    // Constructor method to declare and intialise pieces
    constructor(isWhite) {
        super(isWhite, "R");
    }

    canMove(board, from, to) {
        if (!this.attacks(board, from, to)) {
            return false;
        }

        const target = board.getPieceAtPosition(to);
        return !target || !this.isSameColour(target);
    }

    attacks(board, from, to) {
        if (from.equals(to)) {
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

    // Return true if the horizontal/vertical path between the 'from' and 'to' positions is clear of pieces (excluding positions from and to themselves)
    //      Otherwise, return false.
    isPathClear(board, from, to) {
        const signedRowDiff = from.getRow() - to.getRow();
        const signedColDiff = from.getCol() - to.getCol();
        const rowDiff = Math.abs(signedRowDiff);
        const colDiff = Math.abs(signedColDiff);
        const dist = Math.max(rowDiff, colDiff);
        const rowDir = Math.sign(signedRowDiff);
        const colDir = Math.sign(signedColDiff);
        let offset = 1;
        while (offset < dist) {
            const row = from.getRow() + offset * rowDir;
            const col = from.getCol() + offset * colDir;
            if (board.getPieceAtPosition(new Position(row, col))) {
                return false;
            }
            offset++;
        }
        return true;

    }
}
