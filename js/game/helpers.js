// Shared helper functions used across the game

import * as CONSTANTS from "./constants.js";

// Returns the starting row for back-row pieces based on colour
export function getStartingRow(isWhite) {
    return isWhite ? CONSTANTS.WHITE_START : CONSTANTS.BLACK_START;
}

// Returns the starting row for pawn pieces based on colour
export function getPawnRow(isWhite) {
    return isWhite ? CONSTANTS.WHITE_START - 1 : CONSTANTS.BLACK_START + 1;
}


// Checks if a given piece is of a certain type based on its symbol
export function isPieceType(piece, symbol) {
    return piece != null && piece.symbol === symbol;
}
