// A class that stores information relating to a piece's move.

export default class Move {
    #startPos;
    #endPos;

    constructor(startPos, endPos, promotion = null) {
        this.#startPos = startPos;
        this.#endPos = endPos;
        this.promotion = promotion;
    }

    // Getter for start position
    get startPos() {
        return this.#startPos;
    }

    // Getter for end position
    get endPos() {
        return this.#endPos;
    }

}