"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
ModelManager_1 = require("../../../Manager/ModelManager");
class TsTaskResetAiNoMoveTime extends UE.BTTask_BlueprintBase
{
    Constructor()
    {}
    ReceiveExecuteAI(e, o)
    {
        var r = e.AiController;
        r ? (r = r.CharActorComp)?.Valid ? (r = r.Entity.Id, ModelManager_1.ModelManager.IdlePerformModel?.ResetAiNoMoveTime(r); this.FinishExecute(!0)) : this.FinishExecute(!1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type";
e.GetClass().GetName()]); this.FinishExecute(!1))
    }
}
exports.default = TsTaskResetAiNoMoveTime;
//# sourceMappingURL=TsTaskResetAiNoMoveTime.js.map
