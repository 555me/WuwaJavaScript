"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log");
GlobalData_1 = require("../../../GlobalData");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskAddBuffToSelf extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.BuffId = void 0;
        this.IsInitTsVariables = !1;
        this.TsBuffId = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsBuffId = void 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsBuffId = this.BuffId)
    }
    ReceiveExecuteAI(s, e)
    {
        this.InitTsVariables();
        var t;
        o = s.AiController;
        o ? this.TsBuffId ? (t = o.CharActorComp?.Entity.GetComponent(193))?.Valid ? (t.AddBuffFromAi(o.AiCombatMessageId, Number(this.TsBuffId),
        {
            InstigatorId: t.CreatureDataId,
            Reason: "行为树TsTaskAddBuffToSelf节点"
        }); this.FinishExecute(!0)) : this.FinishExecute(!1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskAddBuffToSelf 未配置BuffId"); this.FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type";
s.GetClass().GetName()]); this.FinishExecute(!1))
    }
}
exports.default = TsTaskAddBuffToSelf;
//# sourceMappingURL=TsTaskAddBuffToSelf.js.map
