// A class that stores information relating to a piece's move.

class Move {
    constructor(startPos, endPos, promotion = null) {
        this.startPos = startPos;
        this.endPos = endPos;
        this.promotion = promotion;
    }
}