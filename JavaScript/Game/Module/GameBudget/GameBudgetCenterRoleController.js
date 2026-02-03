"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameBudgetCenterRoleController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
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
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.SK), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CameraModeChanged, this.IK), this.ztf = void 0, super.OnClear()
    }
    static Z5g(e) {
        var t;
        this.eVg || (t = GameBudgetInterfaceController_1.GameBudgetInterfaceController.CenterRole ? new WeakRef(GameBudgetInterfaceController_1.GameBudgetInterfaceController.CenterRole) : void 0, this.ztf = {
            CenterActor: t,
            Model: GameBudgetInterfaceController_1.GameBudgetInterfaceController.BudgetMode
        }, this.BK(e), this.eVg = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Game", 61, "[GameBudget]LockGameBudgetMode", ["gameBudgetMode", e]))
    }
    static tVg() {
        var e, t;
        this.eVg && (this.eVg = !1, e = this.ztf?.Model, t = this.ztf?.CenterActor?.deref(), this.ztf = void 0, e ? this.BK(e) : this.BK(1), t && this.hTf(t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Game", 61, "[GameBudget]UnLockGameBudgetMode")
    }
    static OpenStreamingSourceMode() {
        try {
            this.Z5g(3)
        } catch (e) {
            Log_1.Log.CheckError() && Log_1.Log.Error("Game", 61, "[GameBudget]OpenStreamingSourceMode Error: ", ["error", e]), this.CloseStreamingSourceMode()
        }
    }
    static CloseStreamingSourceMode() {
        this.tVg()
    }
    static iVg(e = void 0, t = void 0) {
        return this.eVg && (this.ztf || (this.ztf = {
            CenterActor: void 0,
            Model: 1
        }), e && (this.ztf.Model = e), t) && (this.ztf.CenterActor = new WeakRef(t)), this.eVg
    }
    static SetCenterRole(e) {
        !e || this.iVg(void 0, e) || this.hTf(e)
    }
    static BK(e) {
        this.iVg(e) || GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnBudgetModelChange(e)
    }
    static SetCenterOffset(e) {
        this.iVg() || GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnChangeCenterRole(void 0, e)
    }
    static hTf(e, t = void 0) {
        let r = t;
        !t && e && e instanceof TsBaseCharacter_1.default && (t = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(e.EntityId)?.Entity) && (r = t.GetComponent(308)?.GetCenterActorLocationOffset()), GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnChangeCenterRole(e, r)
    }
}
exports.GameBudgetCenterRoleController = GameBudgetCenterRoleController, (_a = GameBudgetCenterRoleController).ztf = void 0, GameBudgetCenterRoleController.eVg = !1, GameBudgetCenterRoleController.SK = (e, t) => {
    _a.SetCenterRole(Global_1.Global.BaseCharacter)
}, GameBudgetCenterRoleController.IK = (e, t) => {
    1 === e && ModelManager_1.ModelManager.PlotModel?.IsInPlot ? _a.BK(2) : _a.BK(1)
};
//# sourceMappingURL=GameBudgetCenterRoleController.js.map