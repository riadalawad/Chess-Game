<<<<<<< HEAD
import Position from "../Position.js";

class Piece
{
=======
// A base class representing a chess piece, inherited by specific piece types.

export default class Piece {
>>>>>>> 2a13b16107ce7a4031aec7ae16a500ce24afdbf8
    // Constructor method to declare and intialise pieces
    constructor(isWhite, symbol) {
        this.white = isWhite;
        this.symbol = symbol;
        this.moved = false;
    }

    // Returns the type of piece
    getSymbol() {
        return this.symbol;
    }

    // Returns the colour of a piece
    isWhite() {
        return this.white;
    }

    // Returns whether a piece has moved yet
    hasMoved() {
        return this.moved;
    }

    // Method to update a piece that has moved
    setMoved() {
        this.moved = true;
    }

    // Method to check whether another peice belongs to the same player
    isSameColour(other) {
        return this.white === other.isWhite();
    }

    // Method to make copies of a piece to simulate moves without accidentally modifying the real game
    copy() {
        const copiedPiece = new this.constructor(this.white, this.symbol);
        copiedPiece.moved = this.moved;
        return copiedPiece;
    }

    // Throwing errors to specify thta each subclass should hav eits own specific move and attacks as different pieces work differently
    canMove(board, from, to) {
        throw new Error("canMove() must be implemented by each piece type");
    }

    attacks(board, from, to) {
        throw new Error("attacks() must be implemented by each piece type");
    }

    // Return true if the horizontal/vertical/diagonal path between the 'from' and 'to' positions is clear of pieces (excluding positions from and to themselves)
    //      Otherwise, return false.
    isPathClear(board, from, to) {
        const signedRowDiff = to.getRow() - from.getRow();
        const signedColDiff = to.getCol() - from.getCol();
        const rowDiff = Math.abs(signedRowDiff);
        const colDiff = Math.abs(signedColDiff);
        const dist = Math.max(rowDiff, colDiff);
        const rowDir = Math.sign(signedRowDiff);
        const colDir = Math.sign(signedColDiff);
        let offset = 1;
        while (offset < dist) {
            const row = from.getRow() + offset * rowDir;
            const col = from.getCol() + offset * colDir;
            if (board.getPieceAtPosition(new Position(row, col))) {
                return false;
            }
            offset++;
        }
        return true;
    }

    // TODO: Update copy() so it creates the correct subclass
    // (Pawn, Rook, Knight, etc.) rather than a generic Piece
}