"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelAiTaskPlayBubble = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    CharacterFlowComponent_1 = require("../../../NewWorld/Character/Common/Component/Flow/CharacterFlowComponent"),
    DynamicFlowController_1 = require("../../../NewWorld/Character/Common/Component/Flow/DynamicFlowController"),
    LevelAiTask_1 = require("../LevelAiTask");
class LevelAiTaskPlayBubble extends LevelAiTask_1.LevelAiTask {
    ExecuteTask() {
        var e, r = this.Params;
        if (!r) return 1;
        let o = void 0;
        return r.EntityId ? o = this.ejf(r.EntityId, r.Flow) : (e = this.CharacterPlanComponent.Entity.GetComponent(1)?.CreatureData.GetCreatureDataId()) && (o = this.tjf(e, r.Flow)), o ? (ControllerHolder_1.ControllerHolder.DynamicFlowController.AddDynamicFlow(o), 0) : 1
    }
    ejf(e, r) {
        var o = new DynamicFlowController_1.CharacterDynamicFlowData,
            r = {
                EntityIds: [e],
                EnterRadius: CharacterFlowComponent_1.DEFAULT_BUBBLE_ENTER_RANGE,
                LeaveRadius: CharacterFlowComponent_1.DEFAULT_BUBBLE_LEAVE_RANGE,
                Flow: r,
                WaitTime: 0,
                RedDot: !1
            };
        const t = new DynamicFlowController_1.DynamicFlowActorInfo;
        return t.PbDataId = e, o.MasterInfo = t, o.BubbleData = r, o.Type = 1, o.Callback = () => {
            ControllerHolder_1.ControllerHolder.DynamicFlowController.RemoveDynamicFlow(t)
        }, o
    }
    tjf(e, r) {
        var o = new DynamicFlowController_1.CharacterDynamicFlowData,
            r = {
                EntityIds: [],
                EnterRadius: CharacterFlowComponent_1.DEFAULT_BUBBLE_ENTER_RANGE,
                LeaveRadius: CharacterFlowComponent_1.DEFAULT_BUBBLE_LEAVE_RANGE,
                Flow: r,
                WaitTime: 0
            };
        const t = new DynamicFlowController_1.DynamicFlowActorInfo;
        return t.CreatureId = e, o.MasterInfo = t, o.BubbleData = r, o.Type = 2, o.Callback = () => {
            ControllerHolder_1.ControllerHolder.DynamicFlowController.RemoveDynamicFlow(t)
        }, o
    }
}
exports.LevelAiTaskPlayBubble = LevelAiTaskPlayBubble;
//# sourceMappingURL=LevelAiTaskPlayBubble.js.map