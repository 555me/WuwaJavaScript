"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelAiTaskPlayBubble = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
DynamicFlowController_1 = require("../../../NewWorld/Character/Common/Component/Flow/DynamicFlowController");
LevelAiTask_1 = require("../LevelAiTask");
class LevelAiTaskPlayBubble extends LevelAiTask_1.LevelAiTask
{
    ExecuteTask()
    {
        var e;
        r = this.Params;
        if (!r) return 1;
        let o = void 0;
        return r.EntityId ? o = this.gig(r.EntityId, r) : (e = this.CharacterPlanComponent.Entity.GetComponent(1)?.CreatureData.GetCreatureDataId()) && (o = this.Cig(e, r)), o ? (ControllerHolder_1.ControllerHolder.DynamicFlowController.AddDynamicFlow(o), 0) : 1
    }
    gig(e, r)
    {
        var o = new DynamicFlowController_1.CharacterDynamicFlowData;
        r = {
            EntityIds: [e],
            Flow: r.Flow,
            WaitTime: 0,
            RedDot: !1,
            IsRangeFollowEntity: r.IsRangeFollowEntity,
            IsAudioOccludedByScene: r.IsAudioOccludedByScene
        };
        const l = new DynamicFlowController_1.DynamicFlowActorInfo;
        return l.PbDataId = e;
        o.MasterInfo = l;
        o.BubbleData = r;
        o.Type = 1;
        o.Callback = () =>
        {
            ControllerHolder_1.ControllerHolder.DynamicFlowController.RemoveDynamicFlow(l)
        }, o
    }
    Cig(e, r)
    {
        var o = new DynamicFlowController_1.CharacterDynamicFlowData;
        r = {
            EntityIds: [],
            Flow: r.Flow,
            WaitTime: 0,
            IsRangeFollowEntity: r.IsRangeFollowEntity,
            IsAudioOccludedByScene: r.IsAudioOccludedByScene
        };
        const l = new DynamicFlowController_1.DynamicFlowActorInfo;
        return l.CreatureId = e;
        o.MasterInfo = l;
        o.BubbleData = r;
        o.Type = 2;
        o.Callback = () =>
        {
            ControllerHolder_1.ControllerHolder.DynamicFlowController.RemoveDynamicFlow(l)
        }, o
    }
}
exports.LevelAiTaskPlayBubble = LevelAiTaskPlayBubble;
//# sourceMappingURL=LevelAiTaskPlayBubble.js.map
