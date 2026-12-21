class promotion
{
    // Checks whether a pawn has reached the final row
    static isPromotionMove(piece, to)
    {
        if (piece.getSymbol() !== "P")
        {
            return false;
        }

        const promotionRow = piece.isWhite() ? 0: 7;

        return to.row === promotionRow;
    }

    // Checks whether the chosen promotion peice is valid
    static isValidChoice(choice)
    {
        return choice === "Q" || choice === "R" || choice === "B" || choice === "N"
    }
}