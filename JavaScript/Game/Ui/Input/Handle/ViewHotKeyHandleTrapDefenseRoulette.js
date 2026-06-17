"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ViewHotKeyHandleTrapDefenseRoulette = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    TrapDefenseRouletteMainViewProxy_1 = require("../../../Module/Roulette/ViewProxy/TrapDefenseRouletteMainViewProxy"),
    ViewHotKeyHandleRoulette_1 = require("./ViewHotKeyHandleRoulette");
class ViewHotKeyHandleTrapDefenseRoulette extends ViewHotKeyHandleRoulette_1.ViewHotKeyHandleRoulette {
    OnOpenViewImplement() {
        var e = new TrapDefenseRouletteMainViewProxy_1.TrapDefenseRouletteMainViewProxy;
        e.ActionType = Number(this.ViewParam[0]), ControllerHolder_1.ControllerHolder.RouletteController
            .OpenRouletteMainView(e)
    }
}
exports.ViewHotKeyHandleTrapDefenseRoulette = ViewHotKeyHandleTrapDefenseRoulette;
//# sourceMappingURL=ViewHotKeyHandleTrapDefenseRoulette.js.map
