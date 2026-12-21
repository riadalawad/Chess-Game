class SpecialMoves
{
    static canCastle(board, move)
    {
        const king = board.getPieceAt(move.start.row, move.start.col);

        // The moving piece must be a king
        if (king === null || king.getSymbol() !== "K")
        {
            return false;
        }

        // King must be on its original starting square
        const startingRow = king.isWhite()? 7: 0;

        if (move.start.row !== startingRow || move.start.col !== 4)
        {
            return false;
        }

        // King must not have moved before
        if (king.hasMoved())
        {
            return false;
        }

        // King must move exactly two squares horizontally
        if (move.start.row !== move.end.row || Math.abs(move.end.col - move.start.col) !== 2)
        {
            return false;
        }

        // Determine the direction of castling
        const direction = move.end.col > move.start.col ? 1: -1;

        // Rook is in the corner on the same side
        const rookCol = direction === 1 ? 7 : 0;
        const rook = board.getPieceAt(move.start.row, rookCol);

        if (rook === null || rook.getSymbol() !== "R")
        {
            return false;
        }

        // Rook must be the same colour and must not have moved
        if (king.isSameColour(rook) === false || rook.hasMoved())
        {
            return false;
        }

        // Check that every square between king and rook is empty
        for (let col = move.start.col + direction; col !== rookCol; col += direction)
        {
            if (board.getPieceAt(move.start.row, col) !== null)
            {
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