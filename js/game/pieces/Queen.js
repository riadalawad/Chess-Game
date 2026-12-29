// A sub-class representing a Queen piece.

import Piece from "./Piece.js";

export default class Queen extends Piece {
    // Constructor method to declare and intialise pieces
    constructor(isWhite) {
        super(isWhite, "Q");
    }

    // Define the piece's allowed attack pattern
    followsAttackPattern(move) {
        return move.isStraight() || move.isDiagonal();
    }
}