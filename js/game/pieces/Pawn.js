class Pawn extends Piece
{
    constructor(isWhite)
    {
        super(isWhite, "P");
    }

    canMove(board, from, to)
    {
        // -1 for white as white moves towards smaller row numbers, vice versa for black
        const direction = this.isWhite() ? -1: 1;

        // How many rows the pawn moves
        const rowDifference = to.row -from.row;

        // How many columns the pawn moves
        const colDifference = to.col - from.col;

        // Pawn can only move straight forwards into an empty square
        if (colDifference === 0 && rowDifference === direction)
        {
            return board.getPieceAt(to.row, to.col) === null;
        }

        // Pawn can move two squares forward from its starting position
        if (colDifference === 0 && rowDifference === direction * 2)
        {
            const startingRow = this.isWhite() ? 6 : 1;
            const middleRow = from.row + direction;

            // Pawn must be on its starting row and must not have moved
            if (from.row !== startingRow || this.hasMoved())
            {
                return false;
            }

            return board.getPieceAt(middleRow, from.col) === null && board.getPieceAt(to.row, to.col) === null;
        }

        return false;
    }
}