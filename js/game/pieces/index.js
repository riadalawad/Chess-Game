// Collects all piece classes and exports them for easy access

// import Pieces from "./pieces/index.js"
// e.g. Pieces.Pawn, Pieces.Knight, etc.

import { Pawn } from "./Pawn.js";
import { Knight } from "./Knight.js";
import { Bishop } from "./Bishop.js";
import { Rook } from "./Rook.js";
import { Queen } from "./Queen.js";
import { King } from "./King.js";

export default { Pawn, Knight, Bishop, Rook, Queen, King };