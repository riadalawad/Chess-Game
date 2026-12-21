// Position class to represent a position on the chess board, consisting of a row and column.

export default class Position {
    constructor(row, col) {
        this.row = row;
        this.col = col;
    }

    // Getter to return the position row
    getRow() {
        return this.row;
    }

    // Getter to return the position col
    getCol() {
        return this.col;
    }

    // Method to check if two positions are equal
    equals(otherPos) {
        return (otherPos != null) &&
            (this.getRow() === otherPos.getRow()) &&
            (this.getCol() === otherPos.getCol());
    }
}