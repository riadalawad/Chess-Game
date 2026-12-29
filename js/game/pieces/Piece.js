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

    // Return true if the horizontal/vertical/diagonal path between the 'from' and 'to' positions is clear of pieces (excluding positions from and to themselves)
    // Otherwise, return false.
    isPathClear(board, move) {
        // Get the signed and differences between the two positions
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
            const row = move.startPos.row + (offset * rowDir);
            const col = move.startPos.col + (offset * colDir);

            // Check if there is a piece at the position
            const pos = new Position(row, col);
            if (board.getPieceAtPosition(pos)) {
                return false;
            }

            offset++;
        }

        return true;
    }

    // Checks if the move has the right shape for this piece (each subclass implements this)
    followsAttackPattern(move) {
        throw new Error("followsAttackPattern() must be implemented by each piece type");
    }

    // Checks if this piece threatens the end square of the move
    attacks(board, move) {
        if (!move.startPos.isOnBoard() || !move.endPos.isOnBoard() || move.startPos.equals(move.endPos)) {
            return false;
        }

        return this.followsAttackPattern(move) && this.isPathClear(board, move);
    }

    // Checks if the piece can reach the end square by its own movement rules
    // It is pseudo legal as it does NOT account for check or special moves
    // (Overriden by Pawn, since its moves differ from its attacks)
    isMovePseudoLegal(board, move) {
        if (!this.attacks(board, move)) {
            return false;
        }

        const target = board.getPieceAtPosition(move.endPos);
        return !target || !this.isSameColour(target);
    }
}