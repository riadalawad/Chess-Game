// A sub-class representing a Bishop piece.

import Piece from "./Piece.js";

export default class Bishop extends Piece {
    // Constructor method to declare and intialise pieces
    constructor(isWhite) {
        super(isWhite, "B");
    }

    // Define the piece's allowed attack pattern
    followsAttackPattern(move) {
        return move.isDiagonal();
    }
}
