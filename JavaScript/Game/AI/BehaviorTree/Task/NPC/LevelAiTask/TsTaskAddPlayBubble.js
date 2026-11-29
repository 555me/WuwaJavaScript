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
class TsTaskAddPlayBubble extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.FlowListName = "";
        this.FlowId = 0;
        this.StateId = 0;
        this.WaitTime = 0;
        this.PbDataIds = void 0;
        this.IsRangeFollowEntity = !1;
        this.EnterRadius = 0;
        this.LeaveRadius = 0;
        this.EnterHeight = 0;
        this.LeaveHeight = 0;
        this.IsInitTsVariables = !1;
        this.TsFlowListName = "";
        this.TsFlowId = 0;
        this.TsStateId = 0;
        this.TsPbDataIds = new Array;
        this.TsIsRangeFollowEntity = !1;
        this.TsEnterRadius = 0;
        this.TsLeaveRadius = 0;
        this.TsEnterHeight = 0;
        this.TsLeaveHeight = 0
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsFlowListName = "";
        this.TsFlowId = 0;
        this.TsStateId = 0;
        this.TsPbDataIds = new Array;
        this.TsIsRangeFollowEntity = !1;
        this.TsEnterRadius = 0;
        this.TsLeaveRadius = 0;
        this.TsEnterHeight = 0;
        this.TsLeaveHeight = 0
    }
    InitTsVariables()
    {
        if (!this.IsInitTsVariables || GlobalData_1.GlobalData.IsPlayInEditor)
        {
            this.IsInitTsVariables = !0;
            this.TsFlowListName = this.FlowListName;
            this.TsFlowId = this.FlowId;
            this.TsStateId = this.StateId;
            this.TsIsRangeFollowEntity = this.IsRangeFollowEntity;
            this.TsEnterRadius = this.EnterRadius;
            this.TsLeaveRadius = this.LeaveRadius;
            this.TsEnterHeight = this.EnterHeight;
            this.TsLeaveHeight = this.LeaveHeight;
            this.TsPbDataIds.length = 0;
            var i = this.PbDataIds?.Num() ?? 0;
            for (let t = 0; t < i; t++)
            {
                var s = this.PbDataIds.Get(t);
                this.TsPbDataIds.push(s)
            }
        }
    }
    ReceiveExecuteAI(t, i)
    {
        if (this.InitTsVariables(), t instanceof TsAiController_1.default)
        {
            if (this.TsPbDataIds.length)
                if (this.TsFlowListName)
                {
                    var s = t.AiController.CharActorComp;
                    if (s)
                    {
                        var e = s.CreatureData.GetPbDataId();
                        o = [e];
                        let t = !1;
                        for (const r of this.TsPbDataIds) r === e ? t = !0 : o.push(r);
                        t ? (s = this.CreateCharacterFlowData(), ControllerHolder_1.ControllerHolder.DynamicFlowController.AddDynamicFlow(s)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 51, "禁止添加非自身参与的多人冒泡", ["PbDataId", e], ["FlowName";
this.TsFlowListName], ["FlowId";
this.TsFlowId], ["StateId";
this.TsStateId])
                    }
                    else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[TsTaskPlayBubble]无效的ActorComp", ["Type";
t.GetClass().GetName()])
                }
            else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[TsTaskPlayBubble]无效的FlowListName", ["Type";
t.GetClass().GetName()])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
t.GetClass().GetName()]);
        this.FinishExecute(!0)
    }
    CreateCharacterFlowData()
    {
        var t = this.TsPbDataIds.slice();
        i = new DynamicFlowController_1.CharacterDynamicFlowData;
        s = {
            FlowListName: this.TsFlowListName,
            FlowId: this.TsFlowId,
            StateId: this.TsStateId
        };
        e = {
            Radius: this.TsEnterRadius,
            Height: this.TsEnterHeight
        };
        o = {
            Radius: this.TsLeaveRadius,
            Height: this.TsLeaveHeight
        };
        e = {
            EntityIds: t,
            EnterRadius: this.TsEnterRadius || void 0,
            LeaveRadius: this.TsLeaveRadius || void 0,
            IsRangeFollowEntity: this.TsIsRangeFollowEntity,
            TriggerCylinderConfig: this.TsLeaveHeight ?
            {
                InnerConfig: e,
                OuterConfig: o
            } : void 0,
            Flow: s,
            WaitTime: this.WaitTime,
            RedDot: !1
        };
        o = new DynamicFlowController_1.DynamicFlowActorInfo;
        return o.PbDataId = t[0];
        i.MasterInfo = o;
        i.BubbleData = e;
        i.Type = 1, i
    }
}
exports.default = TsTaskAddPlayBubble;
//# sourceMappingURL=TsTaskAddPlayBubble.js.map
