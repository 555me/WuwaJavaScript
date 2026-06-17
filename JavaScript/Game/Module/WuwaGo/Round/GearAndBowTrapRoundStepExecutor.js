"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GearAndBowTrapRoundStepExecutor = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    BowTrapController_1 = require("../Controller/GameplayEntity/BowTrapController"),
    GearTrapController_1 = require("../Controller/GameplayEntity/GearTrapController");
class GearAndBowTrapRoundStepExecutor {
    constructor(o, r, e) {
        this.ZB0 = o, this.ek0 = r, this.tk0 = e
    }
    async Execute(o, r, e) {
        this.ek0() === e && (6 !== o && (e = this.ZB0(6) ?? [], r = r.filter(o => o instanceof GearTrapController_1
                .GearTrapController), e = e.filter(o => o instanceof BowTrapController_1.BowTrapController),
            0 !== r.length || 0 !== e.length) && (this.tk0(void 0, `GearAndBowTrapBatch:G${r.length}:B` + e
            .length), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "开始联合批量行动", ["step", o], [
            "gearCount", r.length
        ], ["bowCount", e.length]), await Promise.all([...r.map(async o => o.ExecuteAction()), ...e.map(
            async o => o.ExecuteAction())]), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("WuWaGo", 18,
            "结束联合批量行动", ["step", o], ["gearCount", r.length], ["bowCount", e.length]), this.tk0())
    }
}
exports.GearAndBowTrapRoundStepExecutor = GearAndBowTrapRoundStepExecutor;
//# sourceMappingURL=GearAndBowTrapRoundStepExecutor.js.map
