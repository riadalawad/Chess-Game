
import Piece from "./Piece.js";
import Position from "../Position.js";

export default class King extends Piece
{
    isPinned = undefined;
    isTaken = undefined;
    
    constructor(isWhite)
    {
        `
        :rtype: void
        :type: isWhite: bool = ${isWhite}

        - the king cannot be pinned
        - castling rights are lost if the king moves or both rooks move
        - the king cannot move into check
        - the king cannot be captured
        - by default, the king can only move one square in any direction
        - the king is blocked from castling if
            - enemy pieces are attacking the squares it would move through OR
            - the king is in check OR
            - the king has already moved OR
            - the rook has already moved OR
            - there are pieces between the king and the rook
        - if the king is in check, it must move out of check or block/capture the checking piece
        - if the king is not in check and has no legal moves, it is a draw (by stalemate) and the game is over
        - no piece can ever take the king
        - if the king and its servant piece(s) are on the same line, that piece is pinned
        - if there are only two kings left on the board, it is a draw (by insufficient material) and the game is over
        - if the king is in check and has legal moves, it must move out of check
        - if the king is in check and has no legal moves, it is a checkmate and the game is over
        `
        super(isWhite, "K");
    }

    attacks(board, src, dest)
    {
        // King can attack one square in any direction
        const rowDifference = Math.abs(dest.row - src.row);
        const colDifference = Math.abs(dest.col - src.col);

        return rowDifference && colDifference;
    }

    inCheck(board, src)
    {
        // Check if the king is under attack by any enemy piece
        for (let row = 0; row < BOARD_SIZE; row++)
        {
            for (let col = 0; col < BOARD_SIZE; col++)
            {
                const piece = board.getPieceAt(row, col);
                if (piece !== null && !this.isSameColour(piece))
                {
                    if (piece.attacks(board, { row, col }, src))
                    {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    canMove(board, from, to)
    {
        // King can move one square in any direction
        const rowDifference = Math.abs(to.row - from.row);
        const colDifference = Math.abs(to.col - from.col);

        // King can move one square in any direction
        if (rowDifference && colDifference)
        {
            const targetPiece = board.getPieceAt(to.row, to.col);
            return targetPiece === null || !this.isSameColour(targetPiece);
        }

        return false;
    }

    inCheckAfterMove(board, from, to)
    {
        // Temporarily move the king to the new position
        const originalPiece = board.getPieceAt(to.row, to.col);
        board.setPieceAtPosition(to, this);
        board.setPieceAtPosition(from, null);
        const isInCheck = this.inCheck(board, to);
        // Revert the move
        board.setPieceAtPosition(from, this);
        board.setPieceAtPosition(to, originalPiece);
        return isInCheck;
    }

    inCheckMate(board, src)
    {
        // Check if the king is in checkmate
        if (this.inCheckAfterMove(board, src, src) && this.inCheck(board, src))
        {
            return true;
        }
        return false;
    }

    inStalemate(board, src)
    {
        // Check if the king is in stalemate
        if (this.inCheckAfterMove(board, src, src) && !this.inCheck(board, src))
        {
            return false;
        }
        return true;
    }

    isPinned(board = null, src = null)
    {
        throw new Error("King piece cannot be pinned");
    }
    
    isTaken(board = null, src = null)
    {
        throw new Error("King piece cannot be taken");
    }
}