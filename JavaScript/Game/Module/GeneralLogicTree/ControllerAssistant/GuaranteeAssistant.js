"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuaranteeAssistant = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    GuaranteeActionCenter_1 = require("../../../LevelGamePlay/Guarantee/GuaranteeActionCenter"),
    LevelGeneralContextDefine_1 = require("../../../LevelGamePlay/LevelGeneralContextDefine"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ControllerAssistantBase_1 = require("./ControllerAssistantBase");
class GuaranteeAssistant extends ControllerAssistantBase_1.ControllerAssistantBase {
    constructor() {
        super(...arguments), this.rIe = (e, t, n, r = 0) => {
            let o = t;
            var a;
            (o = t && 13 === t.Type ? t.FinalContext : o) && 6 === o.Type && o.TreeIncId && (t =
                ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o.TreeIncId)) && (a =
                GuaranteeActionCenter_1.GuaranteeActionCenter.GetActionFilterMode(n.Name), t
                .AddGuaranteeActionInfo(e, o.NodeId, n, a))
        }, this.nIe = (e, t, n, r = 0) => {
            let o = t;
            var a;
            (o = t && 13 === t.Type ? t.FinalContext : o) && 6 === o.Type && o.TreeIncId && (t =
                ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o.TreeIncId)) && (a =
                GuaranteeActionCenter_1.GuaranteeActionCenter.GetActionFilterMode(n.Name), t
                .PopGuaranteeActionInfo(e, n, a), ModelManager_1.ModelManager.GeneralLogicTreeModel
                .PopGuaranteeActionsWhenLogicTreeRemove(o.TreeIncId, n))
        }, this.DQt = (e, t, n) => {
            if (6 === e.Type && e.TreeIncId) {
                var r = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(e.TreeIncId);
                if (r) {
                    var o = r.GetRollbackPoint();
                    switch (n) {
                        case Protocol_1.Aki.Protocol.BNs._5n:
                            o && e.NodeId === o && r.ClearGuaranteeActions();
                            break;
                        case Protocol_1.Aki.Protocol.BNs.Proto_CompletedSuccess:
                        case Protocol_1.Aki.Protocol.BNs.Proto_CompletedFailed:
                            o || r.ClearGuaranteeActions(e.NodeId)
                    }
                }
            }
        }, this.HQe = (e, t) => {
            var n = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(e);
            n && (n.ExecuteTreeGuaranteeActions(t), ModelManager_1.ModelManager.GeneralLogicTreeModel
                    .GuaranteeActionsWhenLogicTreeRemove?.has(e)) && (n = ModelManager_1.ModelManager
                    .GeneralLogicTreeModel.GuaranteeActionsWhenLogicTreeRemove.get(e), ModelManager_1
                    .ModelManager.GeneralLogicTreeModel.GuaranteeActionsWhenLogicTreeRemove.delete(e), n) &&
                0 !== n.length && (e = 1 === t ? LevelGeneralContextDefine_1.GuaranteeContext.Create(void 0,
                        1) : LevelGeneralContextDefine_1.GuaranteeContext.Create(void 0, 2),
                    ControllerHolder_1.ControllerHolder.GuaranteeController.ExecuteActions(n, e))
        }, this.jro = (e, t, n) => {
            e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(e);
            if (e) {
                for (const r of e.GetBlackBoard()
                        .GetCurrentExecuteActions()) ControllerHolder_1.ControllerHolder
                    .LevelGeneralController.StopActionsExecute(r);
                e.ExecuteTreeGuaranteeActions()
            }
        }
    }
    OnDestroy() {}
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddGuaranteeAction, this.rIe), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RemGuaranteeAction, this.nIe), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnGeneralLogicTreeRemove, this.HQe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this.DQt), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.GeneralLogicTreeSuspend, this.jro)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddGuaranteeAction, this.rIe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RemGuaranteeAction, this.nIe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnGeneralLogicTreeRemove, this.HQe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this.DQt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.GeneralLogicTreeSuspend, this.jro)
    }
}
exports.GuaranteeAssistant = GuaranteeAssistant;
//# sourceMappingURL=GuaranteeAssistant.js.map
