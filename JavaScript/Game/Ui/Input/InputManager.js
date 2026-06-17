"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputManager = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Global_1 = require("../../../Game/Global"),
    ModelManager_1 = require("../../../Game/Manager/ModelManager"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    UiConfig_1 = require("../Define/UiConfig"),
    UiLayerType_1 = require("../Define/UiLayerType"),
    InputMappingsDefine_1 = require("../InputDistribute/InputMappingsDefine"),
    LguiEventSystemManager_1 = require("../LguiEventSystem/LguiEventSystemManager"),
    UiManager_1 = require("../UiManager"),
    UiModel_1 = require("../UiModel"),
    ViewHotKeyHandleDefine_1 = require("./Handle/ViewHotKeyHandleDefine"),
    ImmersiveMouseModule_1 = require("./ImmersiveMouseModule"),
    Input_1 = require("./Input"),
    InputExtraShowCursorCenter_1 = require("./InputExtraShowCursorCenter"),
    InputViewRecord_1 = require("./InputViewRecord"),
    ViewHotKeyHandleContainer_1 = require("./ViewHotKeyHandleContainer");
class InputManager {
    static Init() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UiManagerInit, this.il), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.UiManagerDestroy, this.ht)
    }
    static VZc(e) {
        var t;
        this.$ya.IsDataExist(e.Id) || (t = {
                ConfigId: e.Id,
                ActionName: e.ActionName,
                InputControllerType: e.InputControllerType,
                ViewName: e.ViewName,
                ViewParam: e.ViewParam,
                IsPressTrigger: e.IsPressTrigger,
                PressStartTime: e.PressStartTime,
                PressTriggerTime: e.PressTriggerTime,
                IsReleaseTrigger: e.IsReleaseTrigger,
                ReleaseInvalidTime: e.ReleaseInvalidTime,
                IsPressClose: e.IsPressClose,
                IsReleaseClose: e.IsReleaseClose,
                IsAllowOpenViewByShortcutKey: () => this.IsAllowOpenViewByShortcutKey(),
                IsAllowCloseViewByShortcutKey: () => this.IsAllowCloseViewByShortcutKey(),
                IsLockShortcutKey: (e, t) => {
                    for (const n of InputManager.m9m.values())
                        if (n(e, t)) return !0;
                    return !1
                }
            }, (t = ViewHotKeyHandleDefine_1.ViewHotKeyHandleFactory.CreateViewHotKeyHandle(t, e.HandleType))
            .Bind(), this.$ya.Add(t))
    }
    static jZc(e) {
        e = this.$ya.Get(e.ViewName);
        if (e)
            for (const t of e) this.$ya.Remove(t)
    }
    static AddViewHotKeyActionByType(e) {
        var t = ConfigManager_1.ConfigManager.ViewHotKeyConfig.GetAllOpenAndCloseViewHotKeyConfig();
        if (t)
            for (const n of t) n.EffectiveTypeList.includes(e) && this.VZc(n)
    }
    static RemoveViewHotKeyActionByType(e) {
        var t = ConfigManager_1.ConfigManager.ViewHotKeyConfig.GetAllOpenAndCloseViewHotKeyConfig();
        if (t)
            for (const n of t) n.EffectiveTypeList.includes(e) && this.jZc(n)
    }
    static RegisterLockShortcutKeyReason(e, t = InputManager.f9m) {
        InputManager.m9m.set(e, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("InputManager", 10, "锁定快捷键输入的原因", [
            "reason", e
        ])
    }
    static RemoveLockShortcutKeyReason(e) {
        InputManager.m9m.delete(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("InputManager", 10, "解锁快捷键输入的原因", [
            "reason", e
        ])
    }
    static RegisterOpenViewFunc(e, t) {
        this.$ya.RegisterOpenViewFunc(e, t);
        e = this.$ya.Get(e);
        if (e)
            for (const n of e) n.BindOpenViewCallback(t)
    }
    static RegisterCloseViewFunc(e, t) {
        this.$ya.RegisterCloseViewFunc(e, t);
        e = this.$ya.Get(e);
        if (e)
            for (const n of e) n.BindCloseViewCallback(t)
    }
    static GetViewHotKeyHandle(e) {
        return this.$ya.Get(e)
    }
    static GetAllViewHotKeyHandle() {
        return this.$ya.GetAll()
    }
    static smr() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1
                .actionMappings.Gm指令, this.amr), ControllerHolder_1.ControllerHolder.InputDistributeController
            .BindAction(InputMappingsDefine_1.actionMappings.显示鼠标, this.hmr), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .CloseView, this.$Ge), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ResetModuleByResetToBattleView, this.REt),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCursor, this.umr), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.MoveCursorToRightDown, this.sX1), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.InputControllerChange, this.RefreshStateOnPlatformChanged)
    }
    static Bfe() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1
                .actionMappings.Gm指令, this.amr), ControllerHolder_1.ControllerHolder.InputDistributeController
            .UnBindAction(InputMappingsDefine_1.actionMappings.显示鼠标, this.hmr), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CloseView, this.$Ge), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .WorldDone, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .ResetModuleByResetToBattleView, this.REt), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.RefreshCursor, this.umr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .MoveCursorToRightDown, this.sX1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .InputControllerChange, this.RefreshStateOnPlatformChanged)
    }
    static mmr(e, t) {
        this.ImmersiveMouseModule?.RefreshMouseImmersiveMode(), InputManager.dmr(e, t), InputManager.Cmr(e, t),
            InputManager.gmr(e, t)
    }
    static fmr(e, t) {
        this.ImmersiveMouseModule?.RefreshMouseImmersiveMode(), InputManager.pmr(e, t), InputManager.vmr(e, t),
            InputManager.Mmr(e, t)
    }
    static gmr(e, t) {
        var n = UiConfig_1.UiConfig.TryGetViewInfo(e);
        n && !n.CanOpenViewByShortcutKey && (n = this.DisableShortcutKeyViewRecord.Add(e), Log_1.Log.CheckInfo()) &&
            Log_1.Log.Info("InputManager", 10, "添加不允许打开界面快捷键的界面", ["viewName", e], ["length", this
                .DisableShortcutKeyViewRecord.Size()
            ], ["count", n])
    }
    static vmr(e, t) {
        var n;
        this.DisableShortcutKeyViewRecord.Has(e) && (n = this.DisableShortcutKeyViewRecord.Remove(e), Log_1.Log
            .CheckInfo()) && Log_1.Log.Info("InputManager", 10, "删除不允许打开界面快捷键的界面", ["viewName", e], ["length",
            this.DisableShortcutKeyViewRecord.Size()
        ], ["count", n ?? 0])
    }
    static IsAllowOpenViewByShortcutKey() {
        return !this.DisableShortcutKeyViewRecord.HasAny()
    }
    static IsAllowCloseViewByShortcutKey() {
        return !this.DisableCloseViewByShortcutKeyViewRecord.HasAny()
    }
    static SetMouseCursorVisibleType(e) {
        switch (this.ymr = e) {
            case 1:
                this.SetShowCursor(!0);
                break;
            case 2:
                this.SetShowCursor(!1);
                break;
            default:
                this.Imr()
        }
    }
    static dmr(e, t) {
        var n;
        e === UiModel_1.UiModel.MainViewName ? InputManager.Tmr() : InputManager.Lmr() && (n = InputManager
            .IsShowMouseCursor(), InputManager.Dmr(e, t)) && !n && InputManager.MoveCursorToCenter()
    }
    static Cmr(e, t) {
        var n = UiConfig_1.UiConfig.TryGetViewInfo(e);
        n && n.IsShortKeysExitView && n.Type !== UiLayerType_1.ELayerType.Normal && this
            .DisableCloseViewByShortcutKeyViewRecord.Add(e)
    }
    static Mmr(e, t) {
        this.DisableCloseViewByShortcutKeyViewRecord.Remove(e)
    }
    static Dmr(e, t) {
        var n, a = UiConfig_1.UiConfig.TryGetViewInfo(e);
        return !(!a || (2 === a.ShowCursorType ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputManager", 10,
            "打开界面时显示鼠标 失败，原因是因为此界面的显示鼠标类型为：不影响鼠标显隐", ["viewName", e]), 1) : 0 === a.ShowCursorType ? (
            Log_1.Log.CheckInfo() && Log_1.Log.Info("InputManager", 10,
                "打开界面时显示鼠标 失败，原因是因为此界面的显示鼠标类型为：隐藏鼠标", ["viewName", e]), this.Zpc(e), 1) : (n = this.Umr
            .Add(e), 0 !== InputManager.ymr || (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputManager",
                10, "打开界面时尝试显示鼠标成功", ["ViewName", e], ["ShowCursorType", a.ShowCursorType], [
                    "count", n
                ]), this.Zpc(e), 0))))
    }
    static pmr(e, t) {
        var n = UiConfig_1.UiConfig.TryGetViewInfo(e);
        n && (2 === n.ShowCursorType ? Log_1.Log.CheckInfo() && Log_1.Log.Info("InputManager", 10,
                "关闭界面时尝试隐藏失败，原因是因为UI表中，此界面的显示鼠标类型为：不影响鼠标显隐藏", ["viewName", e]) : 0 !== InputManager.ymr ? Log_1
            .Log.CheckInfo() && Log_1.Log.Info("InputManager", 10, "关闭界面时尝试隐藏失败，原因是因为运行了总是显示鼠标的GM指令") : this.Umr
            .Has(e) ? (this.Umr.Remove(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("InputManager", 10,
                "关闭界面时尝试隐藏鼠标成功", ["viewName", e], ["ShowCursorType", n.ShowCursorType]), this.Zpc(e)) : Log_1
            .Log.CheckInfo() && Log_1.Log.Info("InputManager", 10, "关闭界面时尝试隐藏失败，原因是因为此界面没有再显示鼠标界面列表中", [
                "viewName", e
            ], ["ShowMouseViewList", this.Umr]))
    }
    static Zpc(e) {
        var t = this.IsImmersiveMouseModeEnabled() && !this.IsImmersiveInputPaused(),
            t = this.Umr.HasAny() && !t;
        this.SetAlwaysShowCursor(t), "NetWorkMaskView" !== e && (t ? GameSettingsDeviceRender_1
            .GameSettingsDeviceRender.TemporaryDisableFrameGeneration("CursorVisialbe") :
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelTemporaryDisableFrameGeneration(
                "CursorVisialbe"))
    }
    static Imr() {
        var e = this.Umr.HasAny();
        this.SetAlwaysShowCursor(e)
    }
    static Tmr() {
        InputManager.Umr.Clear(), InputManager.SetAlwaysShowCursor(!1), GameSettingsDeviceRender_1
            .GameSettingsDeviceRender.CancelTemporaryDisableFrameGeneration("CursorVisialbe")
    }
    static SetAlwaysShowCursor(e) {
        var t;
        InputExtraShowCursorCenter_1.InputExtraShowCursorCenter.HasExtraShowCursorData() ? (t =
                InputExtraShowCursorCenter_1.InputExtraShowCursorCenter.CheckShowCursorData(), this.Amr = t) : this
            .Amr = e, this.Amr !== this.Pmr && this.SetShowCursor(this.Amr)
    }
    static SetShowCursor(e, t = !0) {
        var n, a;
        this.Lmr() ? (this.Pmr = e, n = this.Pmr && !Info_1.Info.IsInGamepad(), Log_1.Log.CheckInfo() && Log_1.Log
                .Info("InputManager", 10, "实际设置鼠标可见性", ["realSetValue", n], ["value", e]), a = Global_1.Global
                .CharacterController, n ? (a.bShowMouseCursor = !0, this.g9s()) : (a.bShowMouseCursor = !1, this
                    .f9s()), t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnShowMouseCursor, e)) :
            Log_1.Log.CheckInfo() && Log_1.Log.Info("InputManager", 10, "设置鼠标可见性失败，因为PlayerController不可用", ["value",
                e
            ])
    }
    static g9s() {
        var e = Global_1.Global.CharacterController;
        this.m9s || UE.KuroInputFunctionLibrary.HasInputModeReply(this.m9s) || (this.m9s = UE
            .KuroInputFunctionLibrary.SetGameAndUIInputMode(e, "InputManager设置输入模式"))
    }
    static f9s() {
        var e;
        this.m9s && (e = Global_1.Global.CharacterController, UE.KuroInputFunctionLibrary.ReplyInputMode(e, this
            .m9s), this.m9s = void 0)
    }
    static Bmr() {
        var e, t, n;
        if (this.Lmr()) return e = Global_1.Global.CharacterController, t = (0, puerts_1.$ref)(0), n = (0, puerts_1
            .$ref)(0), e.GetViewportSize(t, n), {
            X: (0, puerts_1.$unref)(t) / 2,
            Y: (0, puerts_1.$unref)(n) / 2
        }
    }
    static MoveCursorToCenter() {
        var e;
        this.IsAutoMoveCursorToCenter && (e = this.Bmr()) && InputManager.IEd(e)
    }
    static aX1() {
        var e, t, n;
        if (this.Lmr()) return e = Global_1.Global.CharacterController, t = (0, puerts_1.$ref)(0), n = (0, puerts_1
            .$ref)(0), e.GetViewportSize(t, n), {
            X: (0, puerts_1.$unref)(t),
            Y: (0, puerts_1.$unref)(n)
        }
    }
    static SetEventDataPrevPosition(e) {
        e && LguiEventSystemManager_1.LguiEventSystemManager.SetEventDataPrevPosition(e.X, e.Y)
    }
    static IsShowMouseCursor() {
        return !!this.Lmr() && Global_1.Global.CharacterController.bShowMouseCursor
    }
    static Lmr() {
        var e = Global_1.Global.CharacterController;
        return !(!e || !e.IsValid())
    }
    static IEd(e) {
        Global_1.Global.CharacterController.SetMouseLocation(e.X, e.Y), InputManager.SetEventDataPrevPosition(e)
    }
    static SetInputRespondToKey(e) {
        "" !== e && (Input_1.Input.OnlyRespondToKey = e)
    }
    static ResetInputRespondToKey(e) {
        e === Input_1.Input.OnlyRespondToKey && (Input_1.Input.OnlyRespondToKey = "")
    }
    static PauseImmersiveMouseMode(e, t = !0, n = !0, a = !1) {
        this.ImmersiveMouseModule && this.ImmersiveMouseModule.PauseImmersiveMode(e, t, n), a && this
            .SetImmersiveInputWakeState(Info_1.Info.InputControllerMainType, !0)
    }
    static ResumeImmersiveMouseMode(e) {
        this.ImmersiveMouseModule && this.ImmersiveMouseModule.ResumeImmersiveMode(e)
    }
    static IsImmersiveMouseModeEnabled() {
        return void 0 !== this.ImmersiveMouseModule && this.ImmersiveMouseModule.IsImmersiveModeEnabled()
    }
    static IsImmersiveInputPaused() {
        return void 0 !== this.ImmersiveMouseModule && this.ImmersiveMouseModule.IsImmersiveInputPaused()
    }
    static GetImmersiveInputWakeState() {
        return this.xPC
    }
    static SetImmersiveInputWakeState(e, t) {
        this.xPC !== t && (this.xPC = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnImmersiveInputStateChange, e, t))
    }
}
exports.InputManager = InputManager, (_a = InputManager)
    .ymr = 0, InputManager.Amr = !1, InputManager.Pmr = !1, InputManager.gU = !1, InputManager.Umr =
    new InputViewRecord_1.InputViewRecord, InputManager.DisableShortcutKeyViewRecord = new InputViewRecord_1
    .InputViewRecord, InputManager.DisableCloseViewByShortcutKeyViewRecord = new InputViewRecord_1.InputViewRecord,
    InputManager.m9s = void 0, InputManager.$ya = new ViewHotKeyHandleContainer_1.ViewHotKeyHandleContainer,
    InputManager.IsAutoMoveCursorToCenter = !0, InputManager.IsAltPress = !1, InputManager.ImmersiveMouseModule =
    void 0, InputManager.m9m = new Map, InputManager.xPC = !1, InputManager.il = () => {
        InputManager.gU || (InputManager.smr(), InputManager.gU = !0, InputManager.Umr.Clear(), InputManager
            .DisableShortcutKeyViewRecord.Clear(), InputManager.DisableCloseViewByShortcutKeyViewRecord.Clear(),
            InputManager.IsAltPress = !1, _a.ImmersiveMouseModule = new ImmersiveMouseModule_1.ImmersiveMouseModule,
            _a.ImmersiveMouseModule.Initialize()), UE.KuroInputFunctionLibrary.ClearInputModeReply()
    }, InputManager.ht = () => {
        InputManager.gU && (InputManager.Bfe(), InputManager.Umr.Clear(), InputManager.DisableShortcutKeyViewRecord
            .Clear(), InputManager.DisableCloseViewByShortcutKeyViewRecord.Clear(), InputManager.$ya?.Clear(),
            InputManager.gU = !1, InputManager.IsAltPress = !1)
    }, InputManager.f9m = (e, t) => !0, InputManager.amr = (e, t) => {
        1 === t && ModelManager_1.ModelManager.SundryModel.GmBlueprintGmIsOpen && ModelManager_1.ModelManager
            .SundryModel.CanOpenGmView && (UiManager_1.UiManager.IsViewOpen("GmView") ? UiManager_1.UiManager.CloseView(
                "GmView") : UiManager_1.UiManager.OpenView("GmView"))
    }, InputManager.hmr = (e, t) => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputManager", 10, "按Alt尝试显示鼠标", ["是否通过GM总是显示鼠标", InputManager.ymr],
            ["是否已经打开总是显示鼠标界面", InputManager.Amr], ["是否尝试显示鼠标", 0 === t]);
        var n = 0 === t;
        n !== InputManager.IsAltPress && (InputManager.IsAltPress = n, ControllerHolder_1.ControllerHolder
            .InputDistributeController.RefreshInputTag()), 1 !== InputManager.ymr && (n = 0 === t, InputManager
            .Amr ? n && InputManager.SetShowCursor(!0) : (InputManager.MoveCursorToCenter(), InputManager
                .SetShowCursor(n)))
    }, InputManager.FQe = (e, t) => {
        InputManager.mmr(e, t)
    }, InputManager.$Ge = (e, t) => {
        InputManager.fmr(e, t)
    }, InputManager.REt = () => {
        InputManager.Tmr(), InputManager.DisableShortcutKeyViewRecord.Clear(), InputManager
            .DisableCloseViewByShortcutKeyViewRecord.Clear()
    }, InputManager.umr = () => {
        InputManager.Imr()
    }, InputManager.sX1 = () => {
        var e = _a.aX1();
        e && InputManager.IEd(e)
    }, InputManager.nye = () => {
        InputManager.Tmr()
    }, InputManager.RefreshStateOnPlatformChanged = () => {
        _a.SetShowCursor(_a.Pmr)
    };
//# sourceMappingURL=InputManager.js.map
