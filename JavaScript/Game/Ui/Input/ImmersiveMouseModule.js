"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ImmersiveMouseModule = void 0;
const puerts_1 = require("puerts"),
    Log_1 = require("../../../Core/Common/Log"),
    TickSystem_1 = require("../../../Core/Tick/TickSystem"),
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
        this.KLd = !1, this.Wgu = .1, this.XLd = 3e3, this.YLd = 0, this.sKe = TickSystem_1.TickSystem.InvalidId, this._Lm = [InputMappingsDefine_1.actionMappings.Ui左键点击, InputMappingsDefine_1.actionMappings.Ui右键点击], this.zLd = [UiLayerType_1.ELayerType.Pop, UiLayerType_1.ELayerType.Loading, UiLayerType_1.ELayerType.Plot, UiLayerType_1.ELayerType.Normal], this.JLd = new Set, this.kPt = !1, this.ZLd = void 0, this.qua = new Set, this.uLm = !0, this.j6f = !1, this.Tick = e => {
            var i, s, t;
            !this.KLd || 0 < this.qua.size || (i = this.j6f, this.j6f = this.$6f(), this.j6f ? (t = (0, puerts_1.$ref)(0), s = (0, puerts_1.$ref)(0), Global_1.Global.CharacterController.GetInputMouseDelta(t, s), 0 < (t = Math.abs((0, puerts_1.$unref)(t)) + Math.abs((0, puerts_1.$unref)(s))) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] Mouse Input Delta: ", ["Distance", t]), s = this.cLm(), t = t > this.Wgu, Global_1.Global.CharacterController.bShowMouseCursor ? t || s ? this.YLd = 0 : (this.YLd += e, this.YLd >= this.XLd && (InputManager_1.InputManager.SetShowCursor(!1), this.YLd = 0)) : (t || s) && (InputManager_1.InputManager.SetShowCursor(!0), this.YLd = 0)) : (this.YLd = 0, i && !Global_1.Global.CharacterController.bShowMouseCursor && InputManager_1.InputManager.SetShowCursor(!0)))
        }, this.Ndr = (e, i) => {
            this.KLd && !Global_1.Global.CharacterController.bShowMouseCursor && (InputManager_1.InputManager.SetShowCursor(!0), this.YLd = 0)
        }
    }
    Initialize() {
        if (!this.kPt) {
            this.kPt = !0, this.Reset();
            for (const e of ConfigManager_1.ConfigManager.ImmersiveMouseConfig.GetAllImmersiveMouseViewConfig()) this.JLd.add(e.ViewName)
        }
    }
    EnableImmersiveMode() {
        !this.KLd && this.uLm && (this.KLd = !0, this.sKe = TickSystem_1.TickSystem.Add(this.Tick, "ImmersiveMouseModule", 0, !0, void 0, !0).Id, ControllerHolder_1.ControllerHolder.InputDistributeController.BindActions(this._Lm, this.Ndr), this.j6f = this.$6f(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 开启鼠标沉浸模式 ")
    }
    DisableImmersiveMode() {
        this.KLd && (this.KLd = !1, this.Reset(), this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe), this.sKe = TickSystem_1.TickSystem.InvalidId), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindActions(this._Lm, this.Ndr), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 关闭鼠标沉浸模式 ")
    }
    IsImmersiveModeEnabled() {
        return this.KLd
    }
    PauseImmersiveMode(e, i = !0, s = !0) {
        this.qua.add(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 暂停鼠标沉浸模式 ", ["Reason", e], ["bReset", i], ["bShowCursor", s]), this.KLd && (i && this.Reset(), s) && InputManager_1.InputManager.SetShowCursor(!0)
    }
    ResumeImmersiveMode(e) {
        this.qua.delete(e) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 恢复鼠标沉浸模式 ", ["Reason", e]) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 43, "[ImmersiveMouseModule] 恢复鼠标沉浸模式失败 ", ["Reason", e])
    }
    Reset() {
        this.YLd = 0
    }
    cLm() {
        for (const e of this._Lm)
            if (ModelManager_1.ModelManager.InputDistributeModel.IsActionInPress(e)) return !0;
        return !1
    }
    $6f() {
        var e = (0, puerts_1.$ref)(0),
            i = (0, puerts_1.$ref)(0);
        return Global_1.Global.CharacterController.GetMousePosition(e, i)
    }
    RefreshMouseImmersiveMode() {
        let e = void 0;
        for (const s of this.zLd)
            if (e = UiModel_1.UiModel.GetTopView(s)) break;
        var i;
        e && (i = e.Info.Name) !== this.ZLd && (this.ZLd = i, this.JLd.has(i) ? (this.ePd(i), this.KLd || this.EnableImmersiveMode()) : this.KLd && this.DisableImmersiveMode())
    }
    ePd(e) {
        e = ConfigManager_1.ConfigManager.ImmersiveMouseConfig.GetImmersiveMouseViewConfigByViewName(e);
        e && (this.XLd = e.AutoHideTime, this.Wgu = e.DeadZone)
    }
    SetFunctionEnabled(e, i = !0, s = !0) {
        this.uLm = e, this.uLm ? (i && this.Reset(), s && InputManager_1.InputManager.SetShowCursor(!0)) : this.DisableImmersiveMode()
    }
    IsFunctionEnabled() {
        return this.uLm
    }
}
exports.ImmersiveMouseModule = ImmersiveMouseModule;
//# sourceMappingURL=ImmersiveMouseModule.js.map