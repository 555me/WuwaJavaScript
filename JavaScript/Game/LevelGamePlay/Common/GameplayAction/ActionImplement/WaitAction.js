"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WaitAction = void 0;
const GameplayAction_1 = require("../GameplayAction");
class WaitAction extends GameplayAction_1.GameplayAction {
    constructor() {
        super(...arguments), this.NeedTickInner = !0, this.F4f = 0
    }
    Init(t) {
        this.F4f = t
    }
    OnExecuteAction() {}
    OnInterruptAction() {}
    TickAction(t) {
        this.F4f -= t, this.F4f <= 0 && this.FinishExecute()
    }
}
exports.WaitAction = WaitAction;
//# sourceMappingURL=WaitAction.js.map