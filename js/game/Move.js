// A class that stores information relating to a piece's move.

class Move {
    #startPos;
    #endPos;

    constructor(startPos, endPos, promotion = null) {
        this.#startPos = startPos;
        this.#endPos = endPos;
        this.promotion = promotion;
    }

    get startPos() {
        return this.#startPos;
    }

    get endPos() {
        return this.#endPos;
    }

}