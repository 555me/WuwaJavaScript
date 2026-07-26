"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskPlayGazePerform extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.PerceptionMontage = void 0;
        this.TurnMontage = void 0;
        this.PerformMontage = void 0;
        this.IsAdditiveTurnAndPerform = !1
    }
    Constructor()
    {
        super.Constructor()
    }
    ReceiveExecuteAI(e, s)
    {
        var o = e.AiController;
        o ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BehaviorTree", 105, "TsTaskPlayGazePerform 占位空壳，待实现", ["EntityId", o.CharActorComp?.Entity.Id]); this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
e.GetClass().GetName()]); this.FinishExecute(!1))
    }
}
exports.default = TsTaskPlayGazePerform;
//# sourceMappingURL=TsTaskPlayGazePerform.js.map
