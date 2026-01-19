"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameBudgetCenterRoleController = void 0;
const ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    GameBudgetInterfaceController_1 = require("../../../Core/GameBudgetAllocator/GameBudgetInterfaceController"),
    TsBaseCharacter_1 = require("../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager");
class GameBudgetCenterRoleController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.SK), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CameraModeChanged, this.IK), super.OnInit()
    }
    static OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.SK), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CameraModeChanged, this.IK), this.uZm = void 0, super.OnClear()
    }
    static OpenStreamingSourceMode() {
        var e = GameBudgetInterfaceController_1.GameBudgetInterfaceController.CenterRole ? new WeakRef(GameBudgetInterfaceController_1.GameBudgetInterfaceController.CenterRole) : void 0;
        this.uZm = {
            CenterActor: e,
            Model: GameBudgetInterfaceController_1.GameBudgetInterfaceController.BudgetMode
        }, this.BK(3)
    }
    static CloseStreamingSourceMode() {
        var e = this.uZm?.Model,
            t = this.uZm?.CenterActor?.deref();
        this.uZm = void 0, e ? this.BK(e) : this.BK(1), t && this.aMf(t)
    }
    static SetCenterRole(e) {
        e && (3 === GameBudgetInterfaceController_1.GameBudgetInterfaceController.BudgetMode && this.uZm ? this.uZm.CenterActor = new WeakRef(e) : this.aMf(e))
    }
    static BK(e) {
        3 === GameBudgetInterfaceController_1.GameBudgetInterfaceController.BudgetMode && this.uZm ? this.uZm.Model = e : GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnBudgetModelChange(e)
    }
    static SetCenterOffset(e) {
        3 !== GameBudgetInterfaceController_1.GameBudgetInterfaceController.BudgetMode && GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnChangeCenterRole(void 0, e)
    }
    static aMf(e, t = void 0) {
        let r = t;
        !t && e && e instanceof TsBaseCharacter_1.default && (t = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(e.EntityId)?.Entity) && (r = t.GetComponent(306)?.GetCenterActorLocationOffset()), GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnChangeCenterRole(e, r)
    }
}
exports.GameBudgetCenterRoleController = GameBudgetCenterRoleController, (_a = GameBudgetCenterRoleController).uZm = void 0, GameBudgetCenterRoleController.SK = (e, t) => {
    _a.SetCenterRole(Global_1.Global.BaseCharacter)
}, GameBudgetCenterRoleController.IK = (e, t) => {
    1 === e && ModelManager_1.ModelManager.PlotModel?.IsInPlot ? _a.BK(2) : _a.BK(1)
};
//# sourceMappingURL=GameBudgetCenterRoleController.js.map