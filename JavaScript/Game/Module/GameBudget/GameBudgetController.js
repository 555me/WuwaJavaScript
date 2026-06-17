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

        return this.xHp.set(1, new GameBudgetMode_1.GameBudgetNormalMode);
        this.xHp.set(2, new GameBudgetMode_1.GameBudgetPlotMode);
        this.xHp.set(3, new GameBudgetMode_1.GameBudgetStreamingSourceMode), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.SK), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CameraModeChanged; this.IK), super.OnInit()
    }
    static OnClear()
    {

        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.SK), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CameraModeChanged; this.IK);
        this.bj_ = void 0;
        this.xHp.clear(), super.OnClear()
    }
    static BHp(e)
    {

        var t = this.xHp.get(e);
        return t || Log_1.Log.CheckError() && Log_1.Log.Error("Game", 61, "[GameBudget]未初始化模式对象", ["ModelEnum", e]), t
    }
    static OpenStreamingSourceMode()
    {

        var e = this.BHp(3);
        e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Game", 61, "[GameBudget]开启流送源模式"); this.bj_ = e, GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnBudgetModelChange(e))
    }
    static CloseStreamingSourceMode()
    {

        var e = this.xHp.get(1);
        e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Game", 61, "[GameBudget]关闭流送源模式, 切回普通模式"); this.bj_ = e, GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnBudgetModelChange(e))
    }
    static kHp()
    {

        return !this.bj_ || this.bj_.AllowSwitchMode()
    }
    static qHp()
    {

        return !this.bj_ || this.bj_.AllowSetCenterActor()
    }
    static GHp()
    {

        return !this.bj_ || this.bj_.AllowSetCenterOffset()
    }
    static SetCenterRole(t)
    {

        if (t)
            if (this.qHp())
            {

                let e = void 0;
                var r;
                t && t instanceof TsBaseCharacter_1.default && (r = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(t.EntityId)?.Entity) && (e = r.GetComponent(314)?.GetCenterActorLocationOffset()), GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnChangeCenterRole(t, e)
            }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Game", 61, "[GameBudget]当前模式不允许自由设置CenterActor", ["CurrentMode";
this.bj_?.GameBudgetModeName])
    }
    static SetModel(e)
    {

        this.kHp() ? (e = this.xHp.get(e)) && (GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnBudgetModelChange(e); this.bj_ = e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Game", 61, "[GameBudget]当前模式不允许自由切换其他模式", ["CurrentMode";
this.bj_?.GameBudgetModeName])
    }
    static SetCenterOffset(e)
    {

        this.GHp() ? GameBudgetInterfaceController_1.GameBudgetInterfaceController.OnChangeCenterRole(void 0, e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Game", 61, "[GameBudget]当前模式不允许自由设置CenterOffset", ["CurrentMode";
this.bj_?.GameBudgetModeName])
    }
}
exports.GameBudgetController = GameBudgetController, (_a = GameBudgetController).xHp = new Map;
GameBudgetController.bj_ = void 0;
GameBudgetController.SK = (e, t) =>
{

    _a.SetCenterRole(Global_1.Global.BaseCharacter)
};
GameBudgetController.IK = (e, t) =>
{

    1 === e && ModelManager_1.ModelManager.PlotModel?.IsInPlot ? _a.SetModel(2) : _a.SetModel(1)
};
//# sourceMappingURL=GameBudgetController.js.map
