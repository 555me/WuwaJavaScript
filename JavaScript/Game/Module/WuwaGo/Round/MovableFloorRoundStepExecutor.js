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
        this.qk0 = o;
        this.Bk0 = t;
        this.kk0 = e;
        this.jcv = r
    }
    async Execute(o, t, e)
    {
        var r;
        this.Bk0() === e && (0 !== (t = t.filter(o => o instanceof MovableFloorController_1.MovableFloorController)).length && (this.kk0(void 0, "MovableFloorBatch:" + t.length), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "开始批量行动", ["step", o], ["count", t.length]); r = await this.qk0.ExecuteMovableFloorBatch(t, "RoundStep"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "结束批量行动", ["step", o], ["count", t.length]); this.Bk0() === e) && await this.jcv?.(r, e); this.kk0())
    }
}
exports.MovableFloorRoundStepExecutor = MovableFloorRoundStepExecutor;
//# sourceMappingURL=MovableFloorRoundStepExecutor.js.map
