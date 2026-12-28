// A sub-class representing a rook piece.

import Piece from "./Piece.js";
import Position from "../Position.js";

export class Rook extends Piece {
    // Constructor method to declare and intialise pieces
    constructor(isWhite) {
        super(isWhite, "R");
    }

    // Given start and end positions, check if the rook can attack the destination square from the source square.
    attacks(board, move) {
        const from = move.startPos;
        const to = move.endPos;

        if (!from.equals(to)) {
            if (from.isOnBoard() && to.isOnBoard()) {
                if (from.row === to.row || from.col === to.col) {
                    if (this.isPathClear(board, move)) {
                        return true;
                    }
                }
            }
        }

        return false;
    }
}