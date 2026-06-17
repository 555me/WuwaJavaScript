"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MovableFloorRoundStepExecutor = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    MovableFloorController_1 = require("../Controller/GameplayEntity/MovableFloorController");
class MovableFloorRoundStepExecutor {
    constructor(o, t, e) {
        this.ik0 = o, this.ek0 = t, this.tk0 = e
    }
    async Execute(o, t, e) {
        this.ek0() === e && (0 !== (e = t.filter(o => o instanceof MovableFloorController_1.MovableFloorController))
            .length && (this.tk0(void 0, "MovableFloorBatch:" + e.length), Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("WuWaGo", 18, "开始批量行动", ["step", o], ["count", e.length]), await this.ik0
                .ExecuteMovableFloorBatch(e, "RoundStep"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("WuWaGo",
                18, "结束批量行动", ["step", o], ["count", e.length]), this.tk0())
    }
}
exports.MovableFloorRoundStepExecutor = MovableFloorRoundStepExecutor;
//# sourceMappingURL=MovableFloorRoundStepExecutor.js.map
