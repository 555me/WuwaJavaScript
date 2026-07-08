"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GearAndBowTrapRoundStepExecutor = void 0;
const Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
BowTrapController_1 = require("../Controller/GameplayEntity/BowTrapController");
GearTrapController_1 = require("../Controller/GameplayEntity/GearTrapController");
DAMAGE_BATCH_REASON = "GearAndBowTrapRoundStep";
class GearAndBowTrapRoundStepExecutor
{
    constructor(e, t, o)
    {
        this.ZB0 = e;
        this.ek0 = t;
        this.tk0 = o
    }
    async Execute(e, t, o)
    {
        if (this.ek0() === o)
            if (6 === e) this.tk0();
            else
            {
                var r = this.ZB0(6) ?? [];
                t = t.filter(e => e instanceof GearTrapController_1.GearTrapController);
                r = r.filter(e => e instanceof BowTrapController_1.BowTrapController);
                if (0 === t.length && 0 === r.length) this.tk0();
                else if (this.tk0(void 0, `GearAndBowTrapBatch:G${t.length}:B` + r.length), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "开始联合批量行动", ["step", e], ["gearCount", t.length], ["bowCount", r.length]), await Promise.all(t.map(async e => e.PrepareBeforeBatchExecuteAction())); this.ek0() === o)
                {
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged, !0, DAMAGE_BATCH_REASON);
                    try
                    {
                        await Promise.all([...t.map(async e => e.ExecuteAction()), ...r.map(async e => e.ExecuteAction())])
                    }
                    finally
                    {
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged, !1, DAMAGE_BATCH_REASON)
                    }
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "结束联合批量行动", ["step", e], ["gearCount", t.length], ["bowCount", r.length]);
                    this.tk0()
                }
            }
    }
}
exports.GearAndBowTrapRoundStepExecutor = GearAndBowTrapRoundStepExecutor;
//# sourceMappingURL=GearAndBowTrapRoundStepExecutor.js.map
