"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GearTrapRoundStepExecutor = void 0;
const Log_1 = require("../../../../Core/Common/Log");
GearTrapController_1 = require("../Controller/GameplayEntity/GearTrapController");
class GearTrapRoundStepExecutor
{
    constructor(o, t, e)
    {
        this.xk0 = o;
        this.Bk0 = t;
        this.kk0 = e
    }
    async Execute(o, t, e)
    {
        if (this.Bk0() === e)
        {
            const r = this.xk0(o);
            r && (0 !== (e = t.filter(o => o instanceof GearTrapController_1.GearTrapController && r.includes(o))).length && (this.kk0(void 0, "GearTrapBatch:" + e.length), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "开始批量行动", ["step", o], ["count", e.length]), await Promise.all(e.map(async o => o.ExecuteAction())), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("WuWaGo", 19, "结束批量行动", ["step", o], ["count", e.length]); this.kk0())
        }
    }
}
exports.GearTrapRoundStepExecutor = GearTrapRoundStepExecutor;
//# sourceMappingURL=GearTrapRoundStepExecutor.js.map
