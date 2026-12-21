// A sub-class representing a queen piece.

import Piece from "./Piece.js";
import Position from "../Position.js";

export class Queen extends Piece {
    constructor(isWhite) {
        super(isWhite, "Q");
    }
}
