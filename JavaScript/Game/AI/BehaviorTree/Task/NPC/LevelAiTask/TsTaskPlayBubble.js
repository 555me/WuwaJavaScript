"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../../Core/Common/Log");
GlobalData_1 = require("../../../../../GlobalData");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
DynamicFlowController_1 = require("../../../../../NewWorld/Character/Common/Component/Flow/DynamicFlowController");
TsAiController_1 = require("../../../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("../../TsTaskAbortImmediatelyBase");
class TsTaskPlayBubble extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.FlowListName = "";
        this.FlowId = 0;
        this.StateId = 0;
        this.IsRangeFollowEntity = !1;
        this.IsInitTsVariables = !1;
        this.TsFlowListName = "";
        this.TsFlowId = 0;
        this.TsStateId = 0;
        this.TsIsRangeFollowEntity = !1
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsFlowListName = "";
        this.TsFlowId = 0;
        this.TsStateId = 0;
        this.TsIsRangeFollowEntity = !1
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsFlowListName = this.FlowListName; this.TsFlowId = this.FlowId; this.TsStateId = this.StateId; this.TsIsRangeFollowEntity = this.IsRangeFollowEntity)
    }
    ReceiveExecuteAI(e, t)
    {
        var o, r;
        this.InitTsVariables(), e instanceof TsAiController_1.default ? this.TsFlowListName ? (r = e.AiController.CharActorComp) ? (o = {
            FlowListName: this.TsFlowListName,
            FlowId: this.TsFlowId,
            StateId: this.TsStateId
        }; r = r.CreatureData.GetCreatureDataId(); r = this.CreateCharacterFlowData(r, o), ControllerHolder_1.ControllerHolder.DynamicFlowController.AddDynamicFlow(r)) : Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[TsTaskPlayBubble]无效的ActorComp", ["Type";
e.GetClass().GetName()]) : Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[TsTaskPlayBubble]无效的FlowListName", ["Type";
e.GetClass().GetName()]) : Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
e.GetClass().GetName()]);
        this.FinishExecute(!0)
    }
    CreateCharacterFlowData(e, t)
    {
        var o = new DynamicFlowController_1.CharacterDynamicFlowData;
        t = {
            EntityIds: [],
            Flow: t,
            WaitTime: 0,
            IsRangeFollowEntity: this.TsIsRangeFollowEntity,
            RedDot: !1
        };
        const r = new DynamicFlowController_1.DynamicFlowActorInfo;
        return r.CreatureId = e;
        o.MasterInfo = r;
        o.BubbleData = t;
        o.Callback = () =>
        {
            ControllerHolder_1.ControllerHolder.DynamicFlowController.RemoveDynamicFlow(r)
        }, o
    }
}
exports.default = TsTaskPlayBubble;
//# sourceMappingURL=TsTaskPlayBubble.js.map
