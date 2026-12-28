
import * as CONSTANTS from "./constants.js";
import Position from "./Position.js";

// A class that handles special moves, such as castling and en passant.
export default class SpecialMoves {
    static canCastle(board, move) {
        const king = board.getPieceAtPosition(move.startPos);

        // The moving piece must be a king
        if (king === null || king.getSymbol() !== "K") {
            return false;
        }

        // King must be on its original starting square
        const startingRow = king.isWhite() ? CONSTANTS.WHITE_START : CONSTANTS.BLACK_START;

        if (move.startPos.row !== startingRow ||
            move.startPos.col !== CONSTANTS.KING_START_COL) {
            return false;
        }

        // King must not have moved before
        if (king.hasMoved()) {
            return false;
        }

        // King must move exactly two squares horizontally
        if (move.startPos.row !== move.endPos.row ||
            Math.abs(move.endPos.col - move.startPos.col) !== 2) {
            return false;
        }

        // Determine the direction of castling
        const direction = move.endPos.col > move.startPos.col ? 1 : -1;

        // Rook is in the corner on the same side
        const rookCol = direction === 1 ? CONSTANTS.BOARD_SIZE - 1 : 0;

        const rookPos = new Position(move.startPos.row, rookCol);
        const rook = board.getPieceAtPosition(rookPos);

        if (rook === null || rook.getSymbol() !== "R") {
            return false;
        }

        // Rook must be the same colour and must not have moved
        if (!king.isSameColour(rook) || rook.hasMoved()) {
            return false;
        }

        // Check that every square between King and Rook is empty
        for (let col = move.startPos.col + direction;
            col !== rookCol;
            col += direction) {
            const position = new Position(move.startPos.row, col);

            if (board.getPieceAtPosition(position) !== null) {
                return false;
            }
        }

        return true;
    }

    static applyCastle(board, move) {
        const king = board.getPieceAtPosition(move.startPos);

        const direction = move.endPos.col > move.startPos.col ? 1 : -1;

        const rookCol = direction === 1 ? CONSTANTS.BOARD_SIZE - 1 : 0;
        const rookPos = new Position(move.startPos.row, rookCol);
        const rook = board.getPieceAtPosition(rookPos);

        // Rook moves to the square next to the King
        const newRookCol = move.endPos.col - direction;
        const newRookPos = new Position(move.startPos.row, newRookCol);

        // Remove King and Rook from their original squares
        board.removePieceAtPosition(move.startPos);
        board.removePieceAtPosition(rookPos);

        // Place King and Rook in their new squares
        board.setPieceAtPosition(move.endPos, king);
        board.setPieceAtPosition(newRookPos, rook);

        // Both pieces have now moved
        king.setMoved();
        rook.setMoved();
    }

    static canEnPassant(board, move, lastMove) {
        // there must be a previous move to check
        if (!lastMove) {
            return false;
        }

        const pawn = board.getPieceAtPosition(move.startPos);

        // The moving piece must be a pawn
        if (pawn === null || pawn.getSymbol() !== "P") {
            return false;
        }

        // En passant must move diagonally forward by one square
        const direction = pawn.getMoveDirection();

        const rowDifference = move.endPos.row - move.startPos.row;
        const colDifference = move.endPos.col - move.startPos.col;

        if (rowDifference !== direction || Math.abs(colDifference) !== 1) {
            return false;
        }

        // The destination square must be empty
        if (board.getPieceAtPosition(move.endPos) !== null) {
            return false;
        }

        // The opponent's previous move must have been a two-square pawn move
        const lastStart = lastMove.startPos;
        const lastEnd = lastMove.endPos;

        if (lastStart.col !== lastEnd.col || Math.abs(lastEnd.row - lastStart.row) !== 2) {
            return false;
        }

        const capturedPawn = board.getPieceAtPosition(lastEnd);

        // The piece that moved two squares must still be an enemy pawn
        if (capturedPawn === null || capturedPawn.getSymbol() !== "P" || pawn.isSameColour(capturedPawn)) {
            return false;
        }

        // The enemy pawn must be beside the moving pawn
        if (move.startPos.row !== lastEnd.row || Math.abs(move.startPos.col - lastEnd.col) !== 1) {
            return false;
        }

        // Destination must be the square the enemy pawn passed over
        const expectedRow = lastEnd.row + direction;
        const expectedCol = lastEnd.col;

        return move.endPos.equals(new Position(expectedRow, expectedCol));
    }
}