// A sub-class representing a bishop piece.

import Piece from "./Piece.js";
import Position from "../Position.js";

export class Bishop extends Piece {
    constructor(isWhite) {
        super(isWhite, "B");
    }
}
