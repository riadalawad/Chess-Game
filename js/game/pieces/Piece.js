// A class representing a chess piece, which is inherited by specific piece types.

import Position from "../Position.js";
import Move from "../Move.js";

export default class Piece {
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

    // Given start and end positions, check if the piece can legally move to the destination square from the source squares
    // This method is overriden by Pawn
    canMove(board, move) {
        if (!this.attacks(board, move)) {
            return false;
        }

        const target = board.getPieceAtPosition(move.endPos);
        return !target || !this.isSameColour(target);
    }

    attacks(board, move) {
        throw new Error("attacks() must be implemented by each piece type");
    }

    // Return true if the horizontal/vertical/diagonal path between the 'from' and 'to' positions is clear of pieces (excluding positions from and to themselves)
    //      Otherwise, return false.
    isPathClear(board, move) {
        const from = move.startPos;
        const to = move.endPos;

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