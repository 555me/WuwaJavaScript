"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotAutoSelectOptionComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TalkOptionIconById_1 = require("../../../../../Core/Define/ConfigQuery/TalkOptionIconById"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    InputManager_1 = require("../../../../Ui/Input/InputManager"),
    INVALID_OPTION_INDEX = -1,
    MIN_AUTO_SELECT_CHAR_COUNT = 1,
    DEFAULT_IMPORTANT_TEXT_KEY = "Tmp_ImportantText",
    DEFAULT_IMPORTANT_ICON_PATH =
    "/Game/Aki/UI/UIResources/Common/Image/InteractionIcon/T_InteractionExclamation.T_InteractionExclamation";
class PlotAutoSelectOptionComponent {
    constructor() {
        this.Bxm = void 0, this.Y70 = void 0, this.t40 = void 0, this.i40 = void 0, this.r40 = void 0, this.o40 =
            void 0, this.n40 = void 0, this.s40 = void 0, this.a40 = void 0, this.h40 = void 0, this.l40 = 0, this
            .vxm = 0, this.yxm = 0, this._40 = INVALID_OPTION_INDEX, this.u40 = !1, this.c40 = !1
    }
    Init(t) {
        this.Bxm = t.OptionLimitBar, this.Y70 = t.AutoSelectTimeBar, this.t40 = t.ImportantList, this.i40 = t
            .ImportantOptionTipsIcon, this.r40 = t.ImportantOptionTipsText, this.o40 = t.GetCurrentContentDelegate,
            this.n40 = t.GetSelectedOptionDelegate, this.s40 = t.GetOptionItemsDelegate, this.a40 = t
            .SelectOptionByIndexDelegate, this.h40 = t.SetTextureByPathDelegate, this.Clear()
    }
    Clear() {
        this.u40 = !1, this.d40(!0), this.m40()
    }
    OnOptionsShow() {
        this.u40 = !0, this.d40(!0), this.m40();
        var t = this.o40?.();
        !t?.Options || 0 === t.Options.length || this.g40(t) || this.f40(t) || this.C40(t)
    }
    OnOptionSelected() {
        this.u40 = !1, this.p40(!1), this.v40()
    }
    OnAutoPlayStateChanged() {
        var t;
        this.u40 && (this.v40(), 1 !== this.l40) && (this.d40(!0), this.m40(), t = this.o40?.()) && !t
            .TimeLimitOptionGroup && !this.f40(t) && this.C40(t)
    }
    OnImmersiveInputStateChange() {
        this.v40()
    }
    OnSelectedOptionChanged() {
        var t;
        2 === this.l40 && (t = this.o40?.()) && this.z70(t)
    }
    OnTick(t, i) {
        0 === this.l40 || i || (this.yxm += t, this.J70()
            ?.SetValue(Math.max(0, 1 - this.yxm / this.vxm)), this.yxm >= this.vxm && this.p40(!0))
    }
    g40(t) {
        var i;
        return !!t.TimeLimitOptionGroup && "Default" === t.TimeLimitOptionGroup.Style.Type && ((i = t
                .TimeLimitOptionGroup.Style)
            .TimeLimit <= 0 || i.TimeoutOptionIndex >= t.Options.length || i.TimeoutOptionIndex < 0 ? (
                ControllerHolder_1.ControllerHolder.FlowController.LogError("限时选项配置错误"), Log_1.Log
            .CheckError() && Log_1.Log.Error("Plot", 26, "[PlotAutoSelectOption] 限时选项配置错误", ["id", t.Id], [
                    "timeoutOptionIndex", i.TimeoutOptionIndex
                ], ["timeLimit", i.TimeLimit]), !1) : (this.Wmt(1, i.TimeoutOptionIndex, i.TimeLimit *
                CommonDefine_1.MILLIONSECOND_PER_SECOND), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot",
                26, "[PlotAutoSelectOption] 开启限时选项倒计时", ["id", t.Id], ["optionIndex", i.TimeoutOptionIndex],
                ["time", i.TimeLimit]), !0))
    }
    f40(t) {
        var i;
        return !!this.y40(t) && !!(i = this.S40(t)) && (this.M40(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "Plot", 26, "[PlotAutoSelectOption] 选项组禁止自动选择", ["id", t.Id]), !0)
    }
    C40(t) {
        var i, e, o;
        return !(!this.y40(t) || ((i = this.E40()) ? (o = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig
            .AutoSelectOptionCharPerSec) <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 26,
            "[PlotAutoSelectOption] 自动选择选项速度配置错误", ["AutoSelectOptionCharPerSec", o]), 1) : (o = (e =
                Math.max(this.I40(), MIN_AUTO_SELECT_CHAR_COUNT)) / o * CommonDefine_1
            .MILLIONSECOND_PER_SECOND, this.Wmt(2, i.OptionIndex, o), Log_1.Log.CheckDebug() && Log_1
            .Log.Debug("Plot", 26, "[PlotAutoSelectOption] 开启自动选择选项倒计时", ["id", t.Id], [
                "lockedOptionIndex", i.OptionIndex
            ], ["charCount", e], ["waitTime", o]), 0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot",
            26, "[PlotAutoSelectOption] 找不到可自动选择的选项", ["id", t.Id]), 1)))
    }
    z70(t) {
        var i;
        return !!this.y40(t) && ((i = this.E40()) ? (this._40 = i.OptionIndex, Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Plot", 26, "[PlotAutoSelectOption] 刷新自动选择选项锁定目标", ["id", t.Id], ["lockedOptionIndex", i
                .OptionIndex
            ]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26,
            "[PlotAutoSelectOption] 找不到可自动选择的选项", ["id", t.Id]), !1))
    }
    Wmt(t, i, e) {
        this.m40(), this.Z70(), this.l40 = t, this._40 = i, this.vxm = e, this.yxm = 0;
        i = this.e90(t);
        i?.GetRootComponent()
            .SetUIActive(!0), i?.SetValue(1), this.v40()
    }
    p40(t) {
        if (0 !== this.l40) {
            var i = this.l40;
            const s = this._40;
            var e, o = this.o40?.();
            this.d40(!0), t && (2 === i ? (e = this.s40?.()
                    ?.find(t => t.OptionIndex === s)) ? e.OptionClick() : this.a40?.(s) : this.T40(s), this
                .u40 = !1, this.v40()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
                "[PlotAutoSelectOption] 选项倒计时完成", ["id", o?.Id], ["mode", i], ["optionIndex", s], ["bSelected",
                    t
                ])
        }
    }
    T40(i) {
        var t = this.s40?.()
            ?.find(t => t.OptionIndex === i);
        t ? t.OptionClick() : (t = this.o40?.()) && (ModelManager_1.ModelManager.PlotModel.MarkGrayOption(t.Id, i),
            this.a40?.(i))
    }
    d40(t) {
        this.l40 = 0, this.vxm = 0, this.yxm = 0, this._40 = INVALID_OPTION_INDEX, t && this.Z70(), this.v40()
    }
    J70() {
        return this.e90(this.l40)
    }
    e90(t) {
        return 2 === t ? this.Y70 ?? this.Bxm : this.Bxm
    }
    Z70() {
        this.Bxm?.GetRootComponent()
            .SetUIActive(!1), this.Y70?.GetRootComponent()
            .SetUIActive(!1)
    }
    v40() {
        var t = this.R40();
        this.c40 !== t && ((this.c40 = t) ? InputManager_1.InputManager.PauseImmersiveMouseMode(
            "PlotAutoSelectOptionHover", !0, !0, !0) : InputManager_1.InputManager.ResumeImmersiveMouseMode(
            "PlotAutoSelectOptionHover"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 26,
            "[PlotAutoSelectOption] 更新沉浸鼠标暂停状态", ["bPause", t])
    }
    R40() {
        return this.u40 && 2 === ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && InputManager_1
            .InputManager.GetImmersiveInputWakeState() && this.L40()
    }
    L40() {
        return this.s40?.()
            ?.some(t => t.GetActive()) ?? !1
    }
    I40() {
        var t = this.s40?.();
        if (!t?.length) return 0;
        let i = 0;
        for (const e of t) e.GetActive() && (i += e.GetDisplayCharLength());
        return i
    }
    E40() {
        var t = this.n40?.();
        return t?.GetActive() ? t : this.s40?.()
            ?.find(t => t.GetActive() && t.OptionIndex === ControllerHolder_1.ControllerHolder.FlowController
                .GetRecommendedOption(this.o40?.()))
    }
    y40(t) {
        return 2 === ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && "SystemOption" !== t.Type
    }
    S40(t) {
        return t.AutoPlayConfig?.DisableAutoSelectOptionGroup
    }
    M40(t) {
        var i = StringUtils_1.StringUtils.IsEmpty(t.TextKey) ? DEFAULT_IMPORTANT_TEXT_KEY : t.TextKey,
            i = (this.r40?.SetText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i) ?? i), t.IconId ?
                TalkOptionIconById_1.configTalkOptionIconById.GetConfig(t.IconId)
                .Icon : DEFAULT_IMPORTANT_ICON_PATH);
        this.i40 && this.h40?.(i, this.i40), this.t40?.SetUIActive(!0)
    }
    m40() {
        this.t40?.SetUIActive(!1)
    }
}
exports.PlotAutoSelectOptionComponent = PlotAutoSelectOptionComponent;
//# sourceMappingURL=PlotAutoSelectOptionComponent.js.map
