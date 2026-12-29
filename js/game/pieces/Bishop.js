// A sub-class representing a Bishop piece.

import Piece from "./Piece.js";

export class Bishop extends Piece {
    // Constructor method to declare and intialise pieces
    constructor(isWhite) {
        super(isWhite, "B");
    }

    // Define the piece's allowed move pattern
    followsMovePattern(move) {
        return move.isDiagonal();
    }
}
