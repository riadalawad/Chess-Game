// A class representing a chess piece, which is inherited by specific piece types.

import Position from "../Position.js";
import Move from "../Move.js";

export default class Piece {
    #isWhite;
    #symbol;
    #moved;

    // Constructor method to declare and intialise pieces
    constructor(isWhite, symbol) {
        this.#isWhite = isWhite;
        this.#symbol = symbol;
        this.#moved = false;
    }

    // Returns the colour of a piece
    get isWhite() {
        return this.#isWhite;
    }

    // Method to check whether another peice belongs to the same colour
    isSameColour(otherPiece) {
        return this.isWhite === otherPiece.isWhite;
    }

    // Returns the symbol (type) of piece
    get symbol() {
        return this.#symbol;
    }

    // Returns whether a piece has moved yet
    hasMoved() {
        return this.#moved;
    }

    // Method to update a piece that has moved
    setMoved() {
        this.#moved = true;
    }


    // Method to make copies of a piece to simulate moves without modifying the real game
    copy() {
        const copiedPiece = new this.constructor(this.isWhite);

        if (this.hasMoved()) {
            copiedPiece.setMoved();
        }

        return copiedPiece;
    }

    // Given start and end positions, check if the piece can legally move to the destination square from the source squares
    // (This method is overriden by Pawn)
    canMove(board, move) {
        // Confirm the end position is on the board
        if (!move.endPos.isOnBoard()) {
            return false;
        }

        // Confirm the piece can attack that square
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
    // Otherwise, return false.
    isPathClear(board, move) {
        const from = move.startPos;
        const to = move.endPos;

        // Get the signed differences between the two positions
        const signedRowDiff = move.calculateRowDiff();
        const signedColDiff = move.calculateColDiff();

        // Get the absolute difference between the two positions
        const rowDiff = Math.abs(signedRowDiff);
        const colDiff = Math.abs(signedColDiff);

        // Get the direction of movement for rows and columns
        const rowDir = Math.sign(signedRowDiff);
        const colDir = Math.sign(signedColDiff);

        // Find the maximum distance moved in either direction
        const maxDist = Math.max(rowDiff, colDiff);

        // Verify each square along the path is empty (excluding the starting and ending squares)
        let offset = 1;

        while (offset < maxDist) {
            const row = from.row + (offset * rowDir);
            const col = from.col + (offset * colDir);

            // Check if there is a piece at the position
            const pos = new Position(row, col);
            if (board.getPieceAtPosition(pos)) {
                return false;
            }

            offset++;
        }

        return true;
    }
}