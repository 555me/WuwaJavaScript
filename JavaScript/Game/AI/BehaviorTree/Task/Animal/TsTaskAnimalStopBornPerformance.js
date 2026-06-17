"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    ServerGmController_1 = require("../../../../World/Controller/ServerGmController"),
    TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
class TsTaskAnimalStopBornPerformance extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.GuaranteeTime = 15, this.ReceiveExecuteTime = -0
    }
    Constructor() {
        super.Constructor(), this.ReceiveExecuteTime = -0
    }
    ReceiveExecuteAI(e, r) {
        var o = e.AiController;
        o ? (o = o.CharActorComp.Entity.GetComponent(16), ServerGmController_1.ServerGmController.AnimalDebug &&
            Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 6, "AnimalDebug StopBornPerformance1", ["Tree",
                this.TreeAsset?.GetName()
            ], ["CurrentState", o.CurrentState()]), 0 !== o.CurrentTsState() ? this.FinishExecute(!0) : (o
                .GetState(0)
                .InterruptBornPerformance(() => {
                    this.FinishExecute(!0)
                }), this.ReceiveExecuteTime = Time_1.Time.WorldTimeSeconds)) : (Log_1.Log.CheckError() &&
            Log_1.Log.Error("BehaviorTree", 29, "错误的Controller类型", ["Type", e.GetClass()
                .GetName()
            ]), this.FinishExecute(!1))
    }
    ReceiveTickAI(e, r, o) {
        var t = e.AiController;
        t ? this.ReceiveExecuteTime + this.GuaranteeTime < Time_1.Time.WorldTimeSeconds && (t = t.CharActorComp
            .Entity.GetComponent(16), ServerGmController_1.ServerGmController.AnimalDebug && Log_1.Log
            .CheckInfo() && Log_1.Log.Info("AI", 6, "AnimalDebug StopBornPerformance3", ["Tree", this
                .TreeAsset?.GetName()
            ], ["CurrentState", t.CurrentState()]), this.FinishExecute(!0)) : (Log_1.Log.CheckError() &&
            Log_1.Log.Error("BehaviorTree", 29, "错误的Controller类型", ["Type", e.GetClass()
                .GetName()
            ]), this.FinishExecute(!1))
    }
}
exports.default = TsTaskAnimalStopBornPerformance;
//# sourceMappingURL=TsTaskAnimalStopBornPerformance.js.map
