# A list of all the classes and their interfaces
More detailed documentation can be found in the individual classes

Special Cases:
¹ = read only


## Position
pos = new Position(row, col)
.row¹
.col¹
.equals(otherPos)
.isOnBoard()


## Move
move = new Move(startPos, endPos, promotion?)
.startPos¹
.endPos¹
.calculateRowDiff()
.calculateColDiff()
.isStraight()
.isDiagonal()


## Piece
piece = new Piece(isWhite, symbol)
.isWhite¹
.isSameColour()
.symbol¹
.hasMoved()
.setMoved()
.copy()
.isPathClear(board, move)
.followsMovePattern(move)
.attacks(board, move)
.canMove(board, move)


## Board
board = new Board()
.squares¹
.initialiseStartingPosition()
.getPieceAtPosition(pos)
.setPieceAtPosition(pos, piece)
.removePieceAtPosition(pos)

