// A class that handles the promotion of a pawn piece.

import * as CONSTANTS from "./constants.js";

class Promotion {
    // Checks whether a pawn has reached the final row
    static isPromotionMove(piece, pos) {
        if (piece.getSymbol() !== "P") {
            return false;
        }

        // The promotion is the the opposite color's starting row
        const promotionRow = piece.isWhite() ? CONSTANTS.BLACK_START : CONSTANTS.WHITE_START;

        return (pos.getRow() === promotionRow);
    }

    // Checks whether the chosen promotion peice is valid
    static isValidChoice(choice) {
        return (choice === "Q" || choice === "R" || choice === "B" || choice === "N")
    }
}