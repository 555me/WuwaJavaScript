"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../../Core/Common/Log");
GlobalData_1 = require("../../../../../GlobalData");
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
        if (this.InitTsVariables(), e instanceof TsAiController_1.default)
            if (this.TsFlowListName)
            {
                var s = e.AiController.CharActorComp;
                if (s)
                {
                    var o = {
                        FlowListName: this.TsFlowListName,
                        FlowId: this.TsFlowId,
                        StateId: this.TsStateId
                    };
                    const i = e.GetAiComp();
                    if (i)
                    {
                        s = s.CreatureData.GetCreatureDataId();
                        const r = this.CreateCharacterFlowData(s, o);
                        r.Callback = () => i.RemoveBehaviorTreeBubble(r), i.AddBehaviorTreeBubble(r)
                    }
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[TsTaskPlayBubble]无效的ActorComp", ["Type";
e.GetClass().GetName()])
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[TsTaskPlayBubble]无效的FlowListName", ["Type";
e.GetClass().GetName()]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
e.GetClass().GetName()]);
        this.FinishExecute(!0)
    }
    CreateCharacterFlowData(e, t)
    {
        var s = new DynamicFlowController_1.CharacterDynamicFlowData;
        t = {
            EntityIds: [],
            Flow: t,
            WaitTime: 0,
            IsRangeFollowEntity: this.TsIsRangeFollowEntity,
            RedDot: !1
        };
        o = new DynamicFlowController_1.DynamicFlowActorInfo;
        return o.CreatureId = e;
        s.MasterInfo = o;
        s.BubbleData = t, s
    }
}
exports.default = TsTaskPlayBubble;
//# sourceMappingURL=TsTaskPlayBubble.js.map
