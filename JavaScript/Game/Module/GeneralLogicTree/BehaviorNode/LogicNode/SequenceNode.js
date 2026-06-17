"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SequenceNode = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GameBudgetController_1 = require("../../../GameBudget/GameBudgetController"),
    LogicNodeBase_1 = require("./LogicNodeBase");
class SequenceNode extends LogicNodeBase_1.LogicNodeBase {
    constructor(e) {
        super(e), this.NodeType = "Sequence"
    }
    OnNodeActive() {
        super.OnNodeActive();
        var e = this.Config;
        e && e.PerformanceSetting?.EnableOptimize && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .ChangePerformanceLimitMode, !0, !1), "Role" === this.Config.BudgetCameraType && ((e =
                ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity) ? (e = e.Entity.GetComponent(1)
                ?.Owner)
            ?.IsValid() ? GameBudgetController_1.GameBudgetController.SetCenterRole(e) : Log_1.Log
            .CheckError() && Log_1.Log.Error("Event", 24,
                "SetRoleAsCameraToGameBudget: Current entity's actor is not valid!") : Log_1.Log
            .CheckError() && Log_1.Log.Error("Event", 24,
                "SetRoleAsCameraToGameBudget: ModelManager.FormationModel!.GetCurrentEntity is undefined!"))
    }
    OnNodeDeActive(e) {
        super.OnNodeDeActive(e);
        e = this.Config;
        e && e.PerformanceSetting?.EnableOptimize && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .ChangePerformanceLimitMode, !1, !1)
    }
}
exports.SequenceNode = SequenceNode;
//# sourceMappingURL=SequenceNode.js.map
