// A sub-class representing a knight piece.

import Piece from "./Piece.js";
import Position from "../Position.js";

export class Knight extends Piece {
    constructor(isWhite) {
        super(isWhite, "N");
    }
}
