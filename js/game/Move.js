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


    // Calculates the difference in rows between the move's start and end positions
    calculateRowDiff() {
        return this.endPos.row - this.startPos.row;
    }

    // Calculates the difference in columns between the move's start and end positions
    calculateColDiff() {
        return this.endPos.col - this.startPos.col;
    }


    // Checks if the move is straight (no difference in either row or column)
    isStraight() {
        return this.calculateRowDiff() === 0 || this.calculateColDiff() === 0;
    }

    // Checks if the move is diagonal (equal difference in rows and columns)
    isDiagonal() {
        return Math.abs(this.calculateRowDiff()) === Math.abs(this.calculateColDiff());
    }
}