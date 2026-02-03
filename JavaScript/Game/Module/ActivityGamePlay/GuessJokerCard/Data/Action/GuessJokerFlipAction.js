"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerFlipAction = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerFlipAction extends GuessJokerActionBase_1.GuessJokerActionBase {
    constructor(e, s) {
        super(), this.nY1 = 0, this.G$f = !1, this.nY1 = e, this.G$f = s
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        (e = e && e.GetCardItemById(this.nY1)) && e.CardFlip(this.G$f), this.Done = !0
    }
}
exports.GuessJokerFlipAction = GuessJokerFlipAction;
//# sourceMappingURL=GuessJokerFlipAction.js.map