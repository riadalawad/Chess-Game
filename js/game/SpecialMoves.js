
import * as CONSTANTS from "./constants.js";
import Position from "./Position.js";

// A class that handles special moves, such as castling and en passant.
export default class SpecialMoves
{
    static canCastle(board, move)
    {
        const king = board.getPieceAtPosition(move.startPos);

        // The moving piece must be a king
        if (king === null || king.getSymbol() !== "K")
        {
            return false;
        }

        // King must be on its original starting square
        const startingRow = king.isWhite() ? 7 : 0;

        if (move.startPos.getRow() !== startingRow ||
            move.startPos.getCol() !== 4)
        {
            return false;
        }

        // King must not have moved before
        if (king.hasMoved())
        {
            return false;
        }

        // King must move exactly two squares horizontally
        if (move.startPos.getRow() !== move.endPos.getRow() ||
            Math.abs(move.endPos.getCol() - move.startPos.getCol()) !== 2)
        {
            return false;
        }

        // Determine the direction of castling
        const direction = move.endPos.getCol() > move.startPos.getCol() ? 1 : -1;

        // Rook is in the corner on the same side
        const rookCol = direction === 1 ? CONSTANTS.BOARD_SIZE - 1 : 0;

        const rookPos = new Position(move.startPos.getRow(), rookCol);
        const rook = board.getPieceAtPosition(rookPos);

        if (rook === null || rook.getSymbol() !== "R")
        {
            return false;
        }

        // Rook must be the same colour and must not have moved
        if (!king.isSameColour(rook) || rook.hasMoved())
        {
            return false;
        }

        // Check that every square between King and Rook is empty
        for (let col = move.startPos.getCol() + direction;
             col !== rookCol;
             col += direction)
        {
            const position = new Position(move.startPos.getRow(), col);

            if (board.getPieceAtPosition(position) !== null)
            {
                return false;
            }
        }

        return true;
    }

    static applyCastle(board, move)
    {
        const king = board.getPieceAtPosition(move.startPos);

        const direction = move.endPos.getCol() > move.startPos.getCol() ? 1 : -1;

        const rookCol = direction === 1 ? CONSTANTS.BOARD_SIZE - 1 : 0;
        const rookPos = new Position(move.startPos.getRow(), rookCol);
        const rook = board.getPieceAtPosition(rookPos);

        // Rook moves to the square next to the King
        const newRookCol = move.endPos.getCol() - direction;
        const newRookPos = new Position(move.startPos.getRow(), newRookCol);

        // Remove King and Rook from their original squares
        board.setPieceAtPosition(move.startPos, null);
        board.setPieceAtPosition(rookPos, null);

        // Place King and Rook in their new squares
        board.setPieceAtPosition(move.endPos, king);
        board.setPieceAtPosition(newRookPos, rook);

        // Both pieces have now moved
        king.setMoved();
        rook.setMoved();
    }

    static canEnPassant(board, move, lastMove)
    {
        // there must be a previous move to check
        if (lastMove === null)
        {
            return false;
        }

        const pawn = board.getPieceAtPosition(move.startPos);

        // The moving peice must be a pawn
        if(pawn === null | pawn.getSymbol() !== "P")
        {
            return false;
        }

        // En passant must move diagonally forward by one square
        const direction = pawn.isWhite() ? -1 : 1;

        const rowDifference = move.endPos.getRow() - move.startPos.getRow();
        const colDifference = move.endPos.getCol() - move.startPos.getCol();

        if (rowDifference !== direction || Math.abs(colDifference) !== 1)
        {
            return false;
        }

        // The destination square must be empty
        if (board.getPieceAtPosition(move.endPos) !== null)
        {
            return false;
        }

        // The opponet's previous move must have been a two-square pawn move
        const lastStart = lastMove.startPos;
        const lastEnd = lastMove.endPos;

        if (lastStart.getCol() !== lastEnd.getCol() || Math.abs(lastEnd.getRow() - lastStart.getRow()) !== 2)
        {
            return false;
        }

        const capturedPawn = board.getPieceAtPosition(lastEnd);

        // The peice that moved two sqaures must still be an enemy pawn
        if (capturedPawn === null || capturedPawn.getSymbol() !== "P" || pawn.isSameColour(capturedPawn))
        {
            return false;
        }

        // The enemy pawn must be beside the moving pawn
        if (move.startPos.getRow() !== lastEnd.getRow() || Math.abs(move.startPos.getCol() - lastEnd.getCol()) !== 1)
        {
            return false;
        }

        // Desintination must be the square the enemy pawn passed over
        const expectedRow = lastEnd.getRow() + direction;
        const expectedCol = lstEnd.getCol();

        return move.endPos.getRow() === expectedRow && move.endPos.getCol() == expectedCol;
    }
}