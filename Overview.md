# A list of all the classes and their interfaces
More detailed documentation can be found in the individual classes

Key:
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
.isSameColour(otherPiece)
.symbol¹
.hasMoved()
.setMoved()
.copy()
.isPathClear(board, move)
.followsAttackPattern(move)
.attacks(board, move)
.isMovePseudoLegal(board, move)


## Board
board = new Board()
.squares¹
.initialiseStartingPosition()
.getPieceAtPosition(pos)
.setPieceAtPosition(pos, piece)
.removePieceAtPosition(pos)

