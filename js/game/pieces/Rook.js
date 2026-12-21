// can move horizontally or vertically; canMove() -> in piece class (overridable)
//      check if rows are equal or cols are equal
//      from and to positions must be different

// check if there are any obstructions; isPathClear() -> in piece class (overridable)

// check if out of bounds; board isPositionValid() -> in board class (overridable)

class Rook extends Piece
{
    // Constructor method to declare and intialise pieces
    constructor(isWhite)
    {
        super(isWhite, "R");
    }

    isPathClear(board, from, to) {
        
    }
}













