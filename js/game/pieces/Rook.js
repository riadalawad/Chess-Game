// A sub-class representing a Rook piece.

import Piece from "./Piece.js";

export class Rook extends Piece {
    // Constructor method to declare and intialise pieces
    constructor(isWhite) {
        super(isWhite, "R");
    }

    // Define the piece's allowed attack pattern
    followsAttackPattern(move) {
        return move.isStraight();
    }
}