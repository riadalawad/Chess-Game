
import * as CONSTANTS from "./constants.js";

// A class that handles special moves, such as castling and en passant.
class SpecialMoves
{
    static canCastle(board, move)
    {
        const king = board.getPieceAt(
            move.startPos.getRow(),
            move.startPos.getCol()
        );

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

        const rook = board.getPieceAt(move.startPos.getRow(), rookCol);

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
            if (board.getPieceAt(move.startPos.getRow(), col) !== null)
            {
                return false;
            }
        }

        return true;
    }

    static applyCastle(board, move)
    {
        const king = board.getPieceAt(
            move.startPos.getRow(),
            move.startPos.getCol()
        );

        const direction = move.endPos.getCol() > move.startPos.getCol() ? 1 : -1;

        const rookCol = direction === 1 ? CONSTANTS.BOARD_SIZE - 1 : 0;

        const rook = board.getPieceAt(move.startPos.getRow(), rookCol);

        // Rook moves to the square next to the King
        const newRookCol = move.endPos.getCol() - direction;

        // Remove King and Rook from their original squares
        board.setPieceAt(move.startPos.getRow(), move.startPos.getCol(), null);
        board.setPieceAt(move.startPos.getRow(), rookCol, null);

        // Place King and Rook in their new squares
        board.setPieceAt(move.endPos.getRow(), move.endPos.getCol(), king);
        board.setPieceAt(move.startPos.getRow(), newRookCol, rook);

        // Both pieces have now moved
        king.setMoved();
        rook.setMoved();
    }
}

export default SpecialMoves;