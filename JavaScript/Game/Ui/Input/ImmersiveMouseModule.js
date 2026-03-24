"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ImmersiveMouseModule = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    TickSystem_1 = require("../../../Core/Tick/TickSystem"),
    EventDefine_1 = require("../../../Game/Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Game/Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiLayerType_1 = require("../Define/UiLayerType"),
    InputMappingsDefine_1 = require("../InputDistribute/InputMappingsDefine"),
    UiModel_1 = require("../UiModel"),
    InputManager_1 = require("./InputManager");
class ImmersiveMouseModule {
    constructor() {
        this.KLd = !1, this.Wgu = .1, this.XLd = 3e3, this.YLd = 0, this.sKe = TickSystem_1.TickSystem.InvalidId, this.LLm = [InputMappingsDefine_1.actionMappings.Ui左键点击, InputMappingsDefine_1.actionMappings.Ui右键点击], this.zLd = [UiLayerType_1.ELayerType.Pop, UiLayerType_1.ELayerType.Loading, UiLayerType_1.ELayerType.Plot, UiLayerType_1.ELayerType.Normal], this.JLd = new Set, this.kPt = !1, this.ZLd = void 0, this.qua = new Set, this.PLm = !0, this.hJf = !1, this.lvC = 0, this._vC = !1, this.uvC = !1, this.IvC = new Set, this.Tick = e => {
            if (this.KLd && !(0 < this.qua.size)) {
                if (1 === this.lvC) {
                    var t = this.hJf;
                    if (this.hJf = this.lJf(), !this.hJf) return this.YLd = 0, void(t && !Global_1.Global.CharacterController.bShowMouseCursor && this.pEC(!0))
                }
                t = this.cvC();
                InputManager_1.InputManager.GetImmersiveInputWakeState() ? t ? (this.YLd = 0, Global_1.Global.CharacterController.bShowMouseCursor || this.pEC(!0)) : (this.YLd += e, this.YLd >= this.XLd && (this.pEC(!1), this.YLd = 0, InputManager_1.InputManager.SetImmersiveInputWakeState(this.lvC, !1))) : t && (this.pEC(!0), this.YLd = 0, InputManager_1.InputManager.SetImmersiveInputWakeState(this.lvC, !0))
            }
        }, this.Ndr = (e, t) => {
            this.KLd && 1 === this.lvC && !InputManager_1.InputManager.GetImmersiveInputWakeState() && (this.pEC(!0), this.YLd = 0, InputManager_1.InputManager.SetImmersiveInputWakeState(this.lvC, !0))
        }, this.Etl = (e, t) => {
            this.lvC !== t && (this.lvC = t, this.dvC())
        }, this.mvC = (e, t) => {
            !e || !UE.KismetInputLibrary.Key_IsGamepadKey(t) || (e = t.KeyName?.toString()) && this.IvC.has(e) || this.gvC()
        }, this.fvC = (e, t) => {
            this.gvC()
        }
    }
    Initialize() {
        if (!this.kPt) {
            this.kPt = !0, this.Reset();
            for (const e of ConfigManager_1.ConfigManager.ImmersiveMouseConfig.GetAllImmersiveMouseViewConfig()) this.JLd.add(e.ViewName);
            this.TvC(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange, this.Etl), this.lvC = Info_1.Info.InputControllerMainType, this.dvC()
        }
    }
    TvC() {
        this.IvC.clear();
        for (const e of [InputMappingsDefine_1.actionMappings.UI键盘F手柄A, InputMappingsDefine_1.actionMappings.Ui返回])
            for (const t of ModelManager_1.ModelManager.UiNavigationModel.GetGamepadKeyNameListByActionName(e)) this.IvC.add(t);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 初始化手柄忽略按键列表", ["IgnoreKeys", Array.from(this.IvC)])
    }
    EnableImmersiveMode() {
        !this.KLd && this.PLm && (this.KLd = !0, this.sKe = TickSystem_1.TickSystem.Add(this.Tick, "ImmersiveMouseModule", 0, !0, void 0, !0).Id, ControllerHolder_1.ControllerHolder.InputDistributeController.BindActions(this.LLm, this.Ndr), this.hJf = this.lJf(), this.CvC(), InputManager_1.InputManager.SetImmersiveInputWakeState(this.lvC, !0), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 开启鼠标沉浸模式 ")
    }
    DisableImmersiveMode() {
        this.KLd && (this.KLd = !1, this.Reset(), this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe), this.sKe = TickSystem_1.TickSystem.InvalidId), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindActions(this.LLm, this.Ndr), this.pvC(), InputManager_1.InputManager.SetImmersiveInputWakeState(this.lvC, !1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 关闭鼠标沉浸模式 ")
    }
    IsImmersiveModeEnabled() {
        return this.KLd
    }
    IsImmersiveInputPaused() {
        return 0 < this.qua.size
    }
    PauseImmersiveMode(e, t = !0, i = !0) {
        this.qua.add(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 暂停鼠标沉浸模式 ", ["Reason", e], ["bReset", t], ["bShowCursor", i]), this.KLd && (t && this.Reset(), i) && this.pEC(!0)
    }
    ResumeImmersiveMode(e) {
        this.qua.delete(e) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 恢复鼠标沉浸模式 ", ["Reason", e]) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 恢复鼠标沉浸模式失败 ", ["Reason", e])
    }
    Reset() {
        this.YLd = 0
    }
    ALm() {
        for (const e of this.LLm)
            if (ModelManager_1.ModelManager.InputDistributeModel.IsActionInPress(e)) return !0;
        return !1
    }
    lJf() {
        var e = (0, puerts_1.$ref)(0),
            t = (0, puerts_1.$ref)(0);
        return Global_1.Global.CharacterController.GetMousePosition(e, t)
    }
    RefreshMouseImmersiveMode() {
        let e = void 0;
        for (const i of this.zLd)
            if (e = UiModel_1.UiModel.GetTopView(i)) break;
        var t;
        e && (t = e.Info.Name) !== this.ZLd && (this.ZLd = t, this.JLd.has(t) ? (this.ePd(t), this.KLd || this.EnableImmersiveMode()) : this.KLd && this.DisableImmersiveMode())
    }
    ePd(e) {
        e = ConfigManager_1.ConfigManager.ImmersiveMouseConfig.GetImmersiveMouseViewConfigByViewName(e);
        e && (this.XLd = e.AutoHideTime, this.Wgu = e.DeadZone)
    }
    SetFunctionEnabled(e, t = !0, i = !0) {
        this.PLm = e, this.PLm ? (t && this.Reset(), i && this.pEC(!0)) : this.DisableImmersiveMode()
    }
    IsFunctionEnabled() {
        return this.PLm
    }
    dvC() {
        this.KLd && (this.pvC(), this.CvC())
    }
    CvC() {
        2 === this.lvC ? (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputAnyKey, this.mvC), this._vC = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 绑定手柄输入监听")) : 3 === this.lvC && (ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouch(InputMappingsDefine_1.touchIdMappings.Touch1, this.fvC), this.uvC = !0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 绑定触屏输入监听")
    }
    pvC() {
        this._vC && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputAnyKey, this.mvC), this._vC = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 解绑手柄输入监听"), this.uvC && (ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouch(InputMappingsDefine_1.touchIdMappings.Touch1, this.fvC), this.uvC = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 解绑触屏输入监听")
    }
    gvC() {
        !this.KLd || 0 < this.qua.size || (InputManager_1.InputManager.GetImmersiveInputWakeState() ? this.YLd = 0 : (this.pEC(!0), this.YLd = 0, InputManager_1.InputManager.SetImmersiveInputWakeState(this.lvC, !0)))
    }
    cvC() {
        return 1 === this.lvC && (this.ALm() || this.vvC())
    }
    vvC() {
        var e = (0, puerts_1.$ref)(0),
            t = (0, puerts_1.$ref)(0),
            e = (Global_1.Global.CharacterController.GetInputMouseDelta(e, t), Math.abs((0, puerts_1.$unref)(e)) + Math.abs((0, puerts_1.$unref)(t)));
        return e > this.Wgu
    }
    pEC(e) {
        InputManager_1.InputManager.SetShowCursor(e), e && (e = Global_1.Global.CharacterController, UE.KuroInputFunctionLibrary.TryUseHighPrecisionMouseMovement(e, !0))
    }
}
exports.ImmersiveMouseModule = ImmersiveMouseModule;
//# sourceMappingURL=ImmersiveMouseModule.js.map