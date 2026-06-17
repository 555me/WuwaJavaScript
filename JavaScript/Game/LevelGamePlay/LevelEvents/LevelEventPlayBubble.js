"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventPlayBubble = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    DynamicFlowController_1 = require("../../NewWorld/Character/Common/Component/Flow/DynamicFlowController"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventPlayBubble extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(t, o, e) {
        if (t) {
            let r = void 0;
            if (t.EntityId) 6 === o?.Type && ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o
                    .TreeIncId)
                ?.AddDynamicFlowNpc(t.EntityId), r = this.gig(t.EntityId, t.Flow);
            else {
                let e = 0;
                1 === o?.Type ? e = o.EntityId ?? 0 : 5 === o?.Type && (e = o.TriggerEntityId ?? 0);
                var l = (EntitySystem_1.EntitySystem.Get(e ?? 0)
                        ?.GetComponent(1))
                    ?.CreatureData.GetCreatureDataId();
                l && (r = this.Cig(l, t.Flow))
            }
            r ? (ControllerHolder_1.ControllerHolder.DynamicFlowController.AddDynamicFlow(r), this
                .FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50,
                "添加动态冒泡失败,无法创建动态冒泡数据", ["EntityId", t.EntityId], ["FlowId", t.Flow.FlowId], ["FlowName",
                    t.Flow.FlowListName
                ], ["State", t.Flow.StateId], ["ContextType", o.Type]), this.FinishExecute(!1))
        } else this.FinishExecute(!1)
    }
    gig(e, r) {
        var t = new DynamicFlowController_1.CharacterDynamicFlowData,
            r = {
                EntityIds: [e],
                Flow: r,
                WaitTime: 0
            };
        const o = new DynamicFlowController_1.DynamicFlowActorInfo;
        return o.PbDataId = e, t.MasterInfo = o, t.BubbleData = r, t.Type = 2, t.Callback = () => {
            ControllerHolder_1.ControllerHolder.DynamicFlowController.RemoveDynamicFlow(o)
        }, t
    }
    Cig(e, r) {
        var t = new DynamicFlowController_1.CharacterDynamicFlowData,
            r = {
                EntityIds: [],
                Flow: r,
                WaitTime: 0
            };
        const o = new DynamicFlowController_1.DynamicFlowActorInfo;
        return o.CreatureId = e, t.MasterInfo = o, t.BubbleData = r, t.Type = 2, t.Callback = () => {
            ControllerHolder_1.ControllerHolder.DynamicFlowController.RemoveDynamicFlow(o)
        }, t
    }
}
exports.LevelEventPlayBubble = LevelEventPlayBubble;
//# sourceMappingURL=LevelEventPlayBubble.js.map
