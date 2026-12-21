// A sub-class representing a king piece.

import Piece from "./Piece.js";
import Position from "../Position.js";

export class King extends Piece {
    constructor(isWhite) {
        super(isWhite, "K");
    }
}
