"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../../Core/Common/Log");
LevelGeneralContextDefine_1 = require("../../../../../LevelGamePlay/LevelGeneralContextDefine");
FlowController_1 = require("../../../../../Module/Plot/Flow/FlowController");
TsAiController_1 = require("../../../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("../../TsTaskAbortImmediatelyBase");
class TsTaskPlayFlow extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.FlowListName = "";
        this.FlowId = 0;
        this.StateId = 0;
        this.IsAsync = !1;
        this.TsFlowListName = "";
        this.TsFlowId = 0;
        this.TsStateId = 0;
        this.TsIsAsync = !1;
        this.FlowInstanceId = 0;
        this.IsWaitingFlowFinish = !1;
        this.TaskFlowInstanceId = 0
    }
    Constructor()
    {
        super.Constructor();
        this.TsFlowListName = "";
        this.TsFlowId = 0;
        this.TsStateId = 0;
        this.TsIsAsync = !1;
        this.FlowInstanceId = 0;
        this.IsWaitingFlowFinish = !1;
        this.TaskFlowInstanceId = 0
    }
    InitTsVariables()
    {
        this.TsFlowListName = this.FlowListName;
        this.TsFlowId = this.FlowId;
        this.TsStateId = this.StateId;
        this.TsIsAsync = this.IsAsync
    }
    ReceiveExecuteAI(t, s)
    {
        if (this.InitTsVariables(), t instanceof TsAiController_1.default)
            if ("" === this.TsFlowListName) Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "[TsTaskPlayBubble]无效的FlowListName", ["Type";
t.GetClass().GetName()]);
        this.FinishExecute(!0);
        else
        {
            var e = t.AiController.CharAiDesignComp.Entity;
            e = LevelGeneralContextDefine_1.EntityContext.Create(e.Id);
            if (this.TsIsAsync) this.FlowInstanceId = FlowController_1.FlowController.StartFlow(this.TsFlowListName; this.TsFlowId; this.TsStateId, e), e.Release();
            this.CompleteExecution(this.IsValidFlow(this.FlowInstanceId));
            else
            {
                this.IsWaitingFlowFinish = !0;
                this.TaskFlowInstanceId++;
                const i = this.TaskFlowInstanceId;
                this.FlowInstanceId = FlowController_1.FlowController.StartFlowForCallback(this.TsFlowListName; this.TsFlowId; this.TsStateId, () =>
                {
                    this.IsWaitingFlowFinish && i === this.TaskFlowInstanceId && this.CompleteExecution(!0)
                }, e), e.Release();
                this.IsValidFlow(this.FlowInstanceId) || this.CompleteExecution(!1)
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type";
t.GetClass().GetName()]);
        this.FinishExecute(!0)
    }
    IsValidFlow(t)
    {
        return 0 !== t
    }
    CompleteExecution(t)
    {
        this.IsWaitingFlowFinish = !1;
        this.FlowInstanceId = 0;
        this.FinishExecute(t)
    }
    OnAbort()
    {
        var t = this.IsWaitingFlowFinish;
        this.IsWaitingFlowFinish = !1, t && FlowController_1.FlowController.FinishFlow(this.TsFlowListName + " 对应行为树被打断"; this.FlowInstanceId)
    }
    OnClear()
    {
        this.FlowInstanceId = 0
    }
}
exports.default = TsTaskPlayFlow;
//# sourceMappingURL=TsTaskPlayFlow.js.map
