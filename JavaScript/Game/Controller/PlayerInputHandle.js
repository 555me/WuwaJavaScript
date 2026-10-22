"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerInputHandle = void 0;
const Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
Vector_1 = require("../../Core/Utils/Math/Vector");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
InputSettings_1 = require("../InputSettings/InputSettings");
InputSettingsManager_1 = require("../InputSettings/InputSettingsManager");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
LguiEventSystemManager_1 = require("../Ui/LguiEventSystem/LguiEventSystemManager");
TouchFingerManager_1 = require("../Ui/TouchFinger/TouchFingerManager");
CombinationActionHandle_1 = require("./CombinationActionHandle");
CombinationAxisHandle_1 = require("./CombinationAxisHandle");
CustomKeyActionData_1 = require("./CustomKeyActionData");
class PlayerInputHandle
{
    constructor()
    {
        this.Zde = new Map;
        this.IsPrintKeyName = !1;
        this.IsRecording = !1;
        this.eCe = void 0;
        this.tCe = void 0;
        this.wDa = new Map;
        this.JQa = new Map;
        this.mq1 = new CustomKeyActionData_1.CustomKeyActionData;
        this.ZQa = !1;
        this.QJa = !1;
        this.fZt = t =>
        {
            this.ZQa !== t && (this.ZQa = t) && (this.QJa = !0)
        };
        this.$Q_ = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("MobileInputSwitch", 10, "手柄断开,清理输入缓存");
            for (const t of this.wDa) ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(t[0], 0);
            this.wDa.clear();
            for (const e of this.JQa) ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(e[0], 0);
            this.JQa.clear()
        };
        this.P3M = t =>
        {
            this.wDa.delete(t);
            this.JQa.delete(t), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(t, 0, !0)
        };
        this.fq1 = t =>
        {
            this.mq1.DisableCustomInputData(t)
        };
        this.gq1 = t =>
        {
            this.mq1.EnableCustomInputData(t)
        };
        this.N9u = t =>
        {
            this.IsRecording = t
        };
        this.m_S = []
    }
    Initialize()
    {
        this.eCe = new CombinationActionHandle_1.CombinationActionHandle;
        this.tCe = new CombinationAxisHandle_1.CombinationAxisHandle, Info_1.Info.AxisInputOptimize && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnShowMouseCursor; this.fZt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MobileGamepadDisconnect; this.$Q_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ClearAxisInputCache; this.P3M), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DisableCustomInputData; this.fq1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EnableCacheCustomInputData; this.gq1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EnableActionRecord; this.N9u)
    }
    Clear()
    {
        this.eCe.Clear();
        this.eCe = void 0;
        this.tCe.Clear();
        this.tCe = void 0;
        this.wDa.clear();
        this.mq1.Clear(), Info_1.Info.AxisInputOptimize && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnShowMouseCursor; this.fZt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MobileGamepadDisconnect; this.$Q_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearAxisInputCache; this.P3M), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DisableCustomInputData; this.fq1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EnableCacheCustomInputData; this.gq1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EnableActionRecord; this.N9u)
    }
    Tick(t)
    {
        if (this.tCe?.Tick(t), Info_1.Info.AxisInputOptimize)
            if (this.QJa)
            {
                this.QJa = !1;
                for (const e of this.wDa) ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(e[0], 0);
                for (const n of this.JQa) ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(n[0], 0)
            }
        else
        {
            for (const i of this.wDa) ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(i[0], i[1]);
            if (ModelManager_1.ModelManager.InputModel.LastClearAxisValue)
            {
                for (const o of this.JQa) ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(o[0], o[1], !0);
                ModelManager_1.ModelManager.InputModel.ResetLastTemporaryClearAxisValues()
            }
        }
    }
    InputAction(t, e, n)
    {
        var i;
        this.mq1.IsActionEnable(t) && (i = n.KeyName.toString(); this.c$a(i)) && this.iCe(i) && (this.IsRecording && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CharInputAction, t, e, n), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Test", 90, "Record:" + t + e), !this.m$a(t) || this.g_S(i) ? this.yF_(t, e) : ControllerHolder_1.ControllerHolder.InputDistributeController.InputAction(t, e))
    }
    InputAxis(t, e; n = !1)
    {
        Info_1.Info.IsMobileInputModel() && Info_1.Info.IsInTouch() || (this.tCe.CheckCombinationAxis(t) && this.eCe.CheckCombinationActionByAxisName(t) && !this.f_S(t) ? Info_1.Info.AxisInputOptimize ? n ? this.wDa.set(t, e) : (this.JQa.set(t, e), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(t, e)) : ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(t, e) : this.KWf(t, e, n))
    }
    TouchBegin(t, e)
    {
        var t = Number(t);
        n = {
            TouchType: 0,
            TouchId: t,
            TouchPosition: this.oCe(t, e)
        };
        TouchFingerManager_1.TouchFingerManager.StartTouch(t, e), LguiEventSystemManager_1.LguiEventSystemManager.InputTouchTrigger(!0, t, e), ControllerHolder_1.ControllerHolder.InputDistributeController.InputTouch(t, n)
    }
    TouchEnd(t, e)
    {
        var t = Number(t);
        n = {
            TouchType: 1,
            TouchId: t,
            TouchPosition: this.oCe(t, e)
        };
        TouchFingerManager_1.TouchFingerManager.EndTouch(t), LguiEventSystemManager_1.LguiEventSystemManager.InputTouchTrigger(!1, t, e), ControllerHolder_1.ControllerHolder.InputDistributeController.InputTouch(t, n)
    }
    TouchMove(t, e)
    {
        var t = Number(t);
        n = {
            TouchType: 2,
            TouchId: t,
            TouchPosition: this.oCe(t, e)
        };
        TouchFingerManager_1.TouchFingerManager.MoveTouch(t, e), LguiEventSystemManager_1.LguiEventSystemManager.InputLguiTouchMove(t, e), ControllerHolder_1.ControllerHolder.InputDistributeController.InputTouch(t, n)
    }
    PressAnyKey(t)
    {
        var e;
        Info_1.Info.IsMobileInputModel() && Info_1.Info.IsInTouch() && ModelManager_1.ModelManager.PlatformModel?.IsKeyFromGamepadKey(t.KeyName.toString()) || (e = t.KeyName.toString(); this.eCe.PressAnyKey(e); this.tCe.PressAnyKey(e); this.d$a(e, !0); this.IsPrintKeyName && Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "按下按键", ["KeyName", e]), ControllerHolder_1.ControllerHolder.InputDistributeController.InputKey(e, !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputAnyKey, !0, t))
    }
    ReleaseAnyKey(t)
    {
        var e;
        Info_1.Info.IsMobileInputModel() && Info_1.Info.IsInTouch() && ModelManager_1.ModelManager.PlatformModel?.IsKeyFromGamepadKey(t.KeyName.toString()) || (e = t.KeyName.toString(); this.eCe.ReleaseAnyKey(e); this.tCe.ReleaseAnyKey(e); this.d$a(e, !1); this.IsPrintKeyName && Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "抬起按键", ["KeyName", e]), ControllerHolder_1.ControllerHolder.InputDistributeController.InputKey(e, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputAnyKey, !1, t))
    }
    d$a(t, e)
    {
        var n = this.mq1.GetCustomActionName(t);
        if (n && this.c$a(t) && this.iCe(t) && (!e || !this.g_S(t)))
            for (const i of n)
            {
                if (!this.m$a(i) && e) return;
                ControllerHolder_1.ControllerHolder.InputDistributeController.InputAction(i, e)
            }
    }
    c$a(t)
    {
        if (Info_1.Info.IsMobileInputModel())
        {
            if (InputSettings_1.InputSettings.IsKeyboardKey(t) || InputSettings_1.InputSettings.IsMouseButton(t)) return !1;
            if (Info_1.Info.IsInTouch() && ModelManager_1.ModelManager.PlatformModel?.IsKeyFromGamepadKey(t)) return !1;
            if (Info_1.Info.IsInGamepad() && !ModelManager_1.ModelManager.PlatformModel?.IsKeyFromGamepadKey(t)) return !1
        }
        return !0
    }
    m$a(t)
    {
        return this.eCe.CheckCombinationAction(t)
    }
    g_S(t)
    {
        return this.eCe.GetBlockInputKeySet().has(t) || this.tCe.GetBlockInputKeySet().has(t)
    }
    f_S(t)
    {
        var e = this.eCe.GetBlockInputKeySet();
        n = this.tCe.GetBlockInputKeySet();
        if (!(e.size <= 0 && n.size <= 0))
        {
            t = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(t);
            if (t)
            {
                this.m_S.length = 0;
                t.GetKeyNameList(this.m_S);
                for (const i of this.m_S)
                    if (e.has(i) || n.has(i)) return !0
            }
        }
        return !1
    }
    yF_(t, e)
    {
        e || ModelManager_1.ModelManager.InputDistributeModel.IsActionInPress(t) && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAction(t, !1)
    }
    KWf(t, e, n)
    {
        0 !== e && ModelManager_1.ModelManager.InputDistributeModel.IsAxisInPress(t) && (Info_1.Info.AxisInputOptimize ? n ? this.wDa.set(t, 0) : (this.JQa.set(t, 0), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(t, 0)) : ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(t, 0))
    }
    rCe(t)
    {
        return this.Zde.get(t)
    }
    oCe(t, e)
    {
        var n = this.rCe(t);
        return n ? (n.Set(e.X, e.Y, e.Z), n) : this.nCe(t, e)
    }
    nCe(t, e)
    {
        e = Vector_1.Vector.Create(e);
        return this.Zde.set(t, e), e
    }
    iCe(t)
    {
        return !!Info_1.Info.IsGmLockGamepad || !(Info_1.Info.IsInGamepad() && InputSettings_1.InputSettings.IsKeyboardKey(t) || Info_1.Info.IsInKeyBoard() && InputSettings_1.InputSettings.IsGamepadKey(t))
    }
    SetCustomAction(t, e)
    {
        this.mq1.SetCustomAction(t, e)
    }
    ResetAllCustomAction(t)
    {
        this.d$a(t, !1);
        this.mq1.ResetAllCustomAction(t)
    }
    ResetCustomAction(t, e)
    {
        this.mq1.ResetCustomAction(t, e)
    }
    GetCurrentPlatformCustomActionKeyNameList(t)
    {
        return this.mq1.GetCurrentPlatformCustomActionKeyNameList(t)
    }
    SetActionEnable(t, e)
    {
        this.mq1.SetActionEnable(t, e)
    }
}
exports.PlayerInputHandle = PlayerInputHandle;
//# sourceMappingURL=PlayerInputHandle.js.map
