// A class that handles special moves, such as castling and en passant.

import * as CONSTANTS from "./constants.js";

class SpecialMoves {
    static canCastle(board, move) {
        const king = board.getPieceAt(move.startPos.getRow(), move.startPos.getCol());

        // The moving piece must be a king
        if (king === null || king.getSymbol() !== "K") {
            return false;
        }

        // King must be on its original starting square
        const startingRow = king.isWhite()? 7: 0;

        if (move.start.row !== startingRow || move.start.col !== 4)
        {
            return false;
        }

        // King must not have moved before
        if (king.hasMoved()) {
            return false;
        }

        // King must move exactly two squares horizontally
        if (move.startPos.getRow() !== move.endPos.getRow() || Math.abs(move.endPos.getCol() - move.startPos.getCol()) !== 2) {
            return false;
        }

        // Determine the direction of castling
        const direction = move.endPos.getCol() > move.startPos.getCol() ? 1 : -1;

        // Rook is in the corner on the same side
        const rookCol = direction === 1 ? (CONSTANTS.BOARD_SIZE - 1) : 0;
        const rook = board.getPieceAt(move.startPos.getRow(), rookCol);

        if (rook === null || rook.getSymbol() !== "R")
        {
            return false;
        }

        // Rook must be the same colour and must not have moved
        if (king.isSameColour(rook) === false || rook.hasMoved()) {
            return false;
        }

        // Check that every square between king and rook is empty
        for (let col = move.startPos.getCol() + direction; col !== rookCol; col += direction) {
            if (board.getPieceAt(move.startPos.getRow(), col) !== null) {
                return false;
            }
        }

        return true;
    }

    static applyCastle(board, move)
    {
        const king = board.getPieceAt(move.start.row, move.start.col);

        const direction = move.end.col > move.start.col ? 1: -1;

        const rookCol = direction === 1 ? 7: 0;
        const rook = board.getPieceAt(move.start.row, rookCol);

        // Rook moves to the square next to the king
        const newRookCol = move.end.col - direction;

        // Remove king and rook from their original squares
        board.setPieceAt(move.start.row, move.start.col, null);
        board.setPieceAt(move.start.row, rookCol, null);

        // Place king and rook in their new sqaures
        board.setPieceAt(move.end.row, move.end.col, king);
        board.setPieceAt(move.start.row, newRookCol, rook);

        // Both pieces have now moved
        king.setMoved();
        rook.setMoved();
    }
}