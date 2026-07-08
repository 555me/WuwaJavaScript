"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MovableFloorRoundStepExecutor = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MovableFloorController_1 = require("../Controller/GameplayEntity/MovableFloorController");
class MovableFloorRoundStepExecutor
{
    constructor(o, t, e, r)
    {
        this.ik0 = o;
        this.ek0 = t;
        this.tk0 = e;
        this.ihv = r
    }
    async Execute(o, t, e)
    {
        var r;
        this.ek0() === e && (0 !== (t = t.filter(o => o instanceof MovableFloorController_1.MovableFloorController)).length && (this.tk0(void 0, "MovableFloorBatch:" + t.length), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "开始批量行动", ["step", o], ["count", t.length]); r = await this.ik0.ExecuteMovableFloorBatch(t, "RoundStep"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "结束批量行动", ["step", o], ["count", t.length]); this.ek0() === e) && await this.ihv?.(r, e); this.tk0())
    }
}
exports.MovableFloorRoundStepExecutor = MovableFloorRoundStepExecutor;
//# sourceMappingURL=MovableFloorRoundStepExecutor.js.map
