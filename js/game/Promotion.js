// A class that handles the promotion of a pawn piece.

import * as CONSTANTS from "./constants.js";
import * as HELPERS from "./helpers.js";

export default class Promotion {
    // Checks whether a pawn has reached the final row
    static isPromotionMove(piece, pos) {
        if (!HELPERS.isPieceType(piece, "P")) {
            return false;
        }

        // The promotion row is the opposite colour's starting (back) row
        const promotionRow = HELPERS.getStartingRow(!piece.isWhite);

        return (pos.row === promotionRow);
    }

    // Checks whether the chosen promotion piece is valid
    static isValidChoice(choice) {
        return (choice === "Q" || choice === "R" || choice === "B" || choice === "N")
    }
}