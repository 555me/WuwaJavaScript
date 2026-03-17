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
    static o6g(e) {
        var t;
        this.n6g || (t = GameBudgetInterfaceController_1.GameBudgetInterfaceController.CenterRole ? new WeakRef(GameBudgetInterfaceController_1.GameBudgetInterfaceController.CenterRole) : void 0, this.ztf = {
            CenterActor: t,
            Model: GameBudgetInterfaceController_1.GameBudgetInterfaceController.BudgetMode
        }, this.BK(e), this.n6g = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Game", 61, "[GameBudget]LockGameBudgetMode", ["gameBudgetMode", e]))
    }
    static s6g() {
        var e, t;
        this.n6g && (this.n6g = !1, e = this.ztf?.Model, t = this.ztf?.CenterActor?.deref(), this.ztf = void 0, e ? this.BK(e) : this.BK(1), t && this.PTf(t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Game", 61, "[GameBudget]UnLockGameBudgetMode")
    }
    static OpenStreamingSourceMode() {
        try {
            this.o6g(3)
        } catch (e) {
            Log_1.Log.CheckError() && Log_1.Log.Error("Game", 61, "[GameBudget]OpenStreamingSourceMode Error: ", ["error", e]), this.CloseStreamingSourceMode()
        }
    }
    static CloseStreamingSourceMode() {
        this.s6g()
    }
    static a6g(e = void 0, t = void 0) {
        return this.n6g && (this.ztf || (this.ztf = {
            CenterActor: void 0,
            Model: 1
        }), e && (this.ztf.Model = e), t) && (this.ztf.CenterActor = new WeakRef(t)), this.n6g
    }
    static SetCenterRole(e) {
        !e || this.a6g(void 0, e) || this.PTf(e)
    }
    static BK(e) {
        this.a6g(e) || GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnBudgetModelChange(e)
    }
    static SetCenterOffset(e) {
        this.a6g() || GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnChangeCenterRole(void 0, e)
    }
    static PTf(e, t = void 0) {
        let r = t;
        !t && e && e instanceof TsBaseCharacter_1.default && (t = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(e.EntityId)?.Entity) && (r = t.GetComponent(310)?.GetCenterActorLocationOffset()), GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnChangeCenterRole(e, r)
    }
}
exports.GameBudgetCenterRoleController = GameBudgetCenterRoleController, (_a = GameBudgetCenterRoleController).ztf = void 0, GameBudgetCenterRoleController.n6g = !1, GameBudgetCenterRoleController.SK = (e, t) => {
    _a.SetCenterRole(Global_1.Global.BaseCharacter)
}, GameBudgetCenterRoleController.IK = (e, t) => {
    1 === e && ModelManager_1.ModelManager.PlotModel?.IsInPlot ? _a.BK(2) : _a.BK(1)
};
//# sourceMappingURL=GameBudgetCenterRoleController.js.map