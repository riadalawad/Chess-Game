

import Pieces from "./pieces/index.js";


class GameInstance {
    constructor() {
        this.board = this.pieces.getBoard();
        this.currentTurn = "white";
        this.gameOver = false;
    }

}


export default class Game extends EventTarget {
    constructor() {
        super();
        this.pieces = new Pieces();
    }

    start() {
        // Initialize the game state, pieces, and board
        this.pieces.initialize();
        this.addEventListener("move", this.handleMove.bind(this));
        this.addEventListener("check", this.handleCheck.bind(this));
        this.addEventListener("checkmate", this.handleCheckmate.bind(this));
        this.addEventListener("stalemate", this.handleStalemate.bind(this));
        this.addEventListener("draw", this.handleDraw.bind(this));
        this.addEventListener("promotion", this.handlePromotion.bind(this));
        this.addEventListener("resign", this.handleResign.bind(this));
        this.addEventListener("offerDraw", this.handleOfferDraw.bind(this));
        this.addEventListener("acceptDraw", this.handleAcceptDraw.bind(this));
        this.addEventListener("declineDraw", this.handleDeclineDraw.bind(this));
        this.addEventListener("undo", this.handleUndo.bind(this));
        this.addEventListener("redo", this.handleRedo.bind(this));
        this.addEventListener("restart", this.handleRestart.bind(this));
        this.addEventListener("quit", this.handleQuit.bind(this));
        this.addEventListener("save", this.handleSave.bind(this));
        this.addEventListener("load", this.handleLoad.bind(this));
        this.addEventListener("settings", this.handleSettings.bind(this));
        this.addEventListener("help", this.handleHelp.bind(this));
        this.addEventListener("about", this.handleAbout.bind(this));
        this.addEventListener("statistics", this.handleStatistics.bind(this));
        this.addEventListener("leaderboard", this.handleLeaderboard.bind(this));
        this.addEventListener("chat", this.handleChat.bind(this));
        this.addEventListener("spectate", this.handleSpectate.bind(this));
        this.addEventListener("invite", this.handleInvite.bind(this));
        this.addEventListener("acceptInvite", this.handleAcceptInvite.bind(this));
        this.addEventListener("declineInvite", this.handleDeclineInvite.bind(this));
        
    }
}






















