"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameBudgetController = void 0;
const Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
GameBudgetInterfaceController_1 = require("../../../Core/GameBudgetAllocator/GameBudgetInterfaceController");
CameraModel_1 = require("../../Camera/CameraModel");
TsBaseCharacter_1 = require("../../Character/TsBaseCharacter");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
ModelManager_1 = require("../../Manager/ModelManager");
GameBudgetMode_1 = require("./GameBudgetMode");
class GameBudgetController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.hzp.set(1, new GameBudgetMode_1.GameBudgetNormalMode);
        this.hzp.set(2, new GameBudgetMode_1.GameBudgetPlotMode);
        this.hzp.set(3, new GameBudgetMode_1.GameBudgetStreamingSourceMode), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.SK), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CameraModeChanged; this.IK), super.OnInit()
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.SK), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CameraModeChanged; this.IK);
        this.bj_ = void 0;
        this.hzp.clear(), super.OnClear()
    }
    static lzp(e)
    {
        var t = this.hzp.get(e);
        return t || Log_1.Log.CheckError() && Log_1.Log.Error("Game", 62, "[GameBudget]未初始化模式对象", ["ModelEnum", e]), t
    }
    static OpenStreamingSourceMode()
    {
        var e = this.lzp(3);
        e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Game", 62, "[GameBudget]开启流送源模式"); this.bj_ = e, GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnBudgetModelChange(e))
    }
    static CloseStreamingSourceMode()
    {
        var e = this.hzp.get(1);
        e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Game", 62, "[GameBudget]关闭流送源模式, 切回普通模式"); this.bj_ = e, GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnBudgetModelChange(e))
    }
    static _zp()
    {
        return !this.bj_ || this.bj_.AllowSwitchMode()
    }
    static uzp()
    {
        return !this.bj_ || this.bj_.AllowSetCenterActor()
    }
    static czp()
    {
        return !this.bj_ || this.bj_.AllowSetCenterOffset()
    }
    static SetCenterRole(t)
    {
        if (t)
            if (this.uzp())
            {
                let e = void 0;
                var r;
                t && t instanceof TsBaseCharacter_1.default && (r = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(t.EntityId)?.Entity) && (e = r.GetComponent(321)?.GetCenterActorLocationOffset()), GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnChangeCenterRole(t, e)
            }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Game", 62, "[GameBudget]当前模式不允许自由设置CenterActor", ["CurrentMode";
this.bj_?.GameBudgetModeName])
    }
    static SetModel(e)
    {
        this._zp() ? (e = this.hzp.get(e)) && (GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnBudgetModelChange(e); this.bj_ = e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Game", 62, "[GameBudget]当前模式不允许自由切换其他模式", ["CurrentMode";
this.bj_?.GameBudgetModeName])
    }
    static SetCenterOffset(e)
    {
        this.czp() ? GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnChangeCenterRole(void 0, e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Game", 62, "[GameBudget]当前模式不允许自由设置CenterOffset", ["CurrentMode";
this.bj_?.GameBudgetModeName])
    }
}
exports.GameBudgetController = GameBudgetController, (_a = GameBudgetController).hzp = new Map;
GameBudgetController.bj_ = void 0;
GameBudgetController.SK = (e, t) =>
{
    _a.SetCenterRole(Global_1.Global.BaseCharacter)
};
GameBudgetController.IK = (e, t, r) =>
{
    r === CameraModel_1.MAIN_CAMERA && (1 === e && ModelManager_1.ModelManager.PlotModel?.IsInPlot ? _a.SetModel(2) : _a.SetModel(1))
};
//# sourceMappingURL=GameBudgetController.js.map
