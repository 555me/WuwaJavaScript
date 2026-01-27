"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventPlayBubble = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterFlowComponent_1 = require("../../NewWorld/Character/Common/Component/Flow/CharacterFlowComponent"),
    DynamicFlowController_1 = require("../../NewWorld/Character/Common/Component/Flow/DynamicFlowController"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventPlayBubble extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(o, t, e) {
        if (o) {
            let r = void 0;
            if (o.EntityId) 6 === t?.Type && ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(t.TreeIncId)?.AddDynamicFlowNpc(o.EntityId), r = this.ejf(o.EntityId, o.Flow);
            else {
                let e = 0;
                1 === t?.Type ? e = t.EntityId ?? 0 : 5 === t?.Type && (e = t.TriggerEntityId ?? 0);
                var l = (EntitySystem_1.EntitySystem.Get(e ?? 0)?.GetComponent(1))?.CreatureData.GetCreatureDataId();
                l && (r = this.tjf(l, o.Flow))
            }
            r ? (ControllerHolder_1.ControllerHolder.DynamicFlowController.AddDynamicFlow(r), this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "添加动态冒泡失败,无法创建动态冒泡数据", ["EntityId", o.EntityId], ["FlowId", o.Flow.FlowId], ["FlowName", o.Flow.FlowListName], ["State", o.Flow.StateId], ["ContextType", t.Type]), this.FinishExecute(!1))
        } else this.FinishExecute(!1)
    }
    ejf(e, r) {
        var o = new DynamicFlowController_1.CharacterDynamicFlowData,
            r = {
                EntityIds: [e],
                EnterRadius: CharacterFlowComponent_1.DEFAULT_BUBBLE_ENTER_RANGE,
                LeaveRadius: CharacterFlowComponent_1.DEFAULT_BUBBLE_LEAVE_RANGE,
                Flow: r,
                WaitTime: 0
            };
        const t = new DynamicFlowController_1.DynamicFlowActorInfo;
        return t.PbDataId = e, o.MasterInfo = t, o.BubbleData = r, o.Type = 2, o.Callback = () => {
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
exports.LevelEventPlayBubble = LevelEventPlayBubble;
//# sourceMappingURL=LevelEventPlayBubble.js.map