"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BowTrapRoundStepExecutor = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    BowTrapController_1 = require("../Controller/GameplayEntity/BowTrapController");
class BowTrapRoundStepExecutor {
    constructor(o, t) {
        this.ek0 = o, this.tk0 = t
    }
    async Execute(o, t, e) {
        this.ek0() === e && (0 !== (e = t.filter(o => o instanceof BowTrapController_1.BowTrapController))
            .length && (this.tk0(void 0, "BowTrapBatch:" + e.length), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "WuWaGo", 18, "开始批量行动", ["step", o], ["count", e.length]), await Promise.all(e.map(
            async o => o.ExecuteAction())), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("WuWaGo", 18, "结束批量行动", [
                "step", o
            ], ["count", e.length]), this.tk0())
    }
}
exports.BowTrapRoundStepExecutor = BowTrapRoundStepExecutor;
//# sourceMappingURL=BowTrapRoundStepExecutor.js.map
