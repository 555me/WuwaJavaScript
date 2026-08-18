"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotAutoSelectOptionComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
TalkOptionIconById_1 = require("../../../../../Core/Define/ConfigQuery/TalkOptionIconById");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
PublicUtil_1 = require("../../../../Common/PublicUtil");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
InputManager_1 = require("../../../../Ui/Input/InputManager");
INVALID_OPTION_INDEX = -1;
MIN_AUTO_SELECT_WAIT_TIME = 3e3;
DEFAULT_IMPORTANT_TEXT_KEY = "ImportantSelectionDefault";
DEFAULT_IMPORTANT_ICON_PATH = "/Game/Aki/UI/UIResources/Common/Image/InteractionIcon/T_InteractionExclamation.T_InteractionExclamation";
LOCKED_OPTION_TIPS_TEXT_ID = "LockedOptionPauseAutoSelection";
class PlotAutoSelectOptionComponent
{
    constructor()
    {
        this.Bxm = void 0;
        this.G90 = void 0;
        this.q40 = void 0;
        this.G40 = void 0;
        this.O40 = void 0;
        this.F40 = void 0;
        this.N40 = void 0;
        this.V40 = void 0;
        this.try = void 0;
        this.iry = void 0;
        this.H40 = void 0;
        this.j40 = void 0;
        this.mUv = void 0;
        this.$40 = 0;
        this.vxm = 0;
        this.yxm = 0;
        this.W40 = INVALID_OPTION_INDEX;
        this.K40 = !1;
        this.Q40 = !1
    }
    Init(t)
    {
        this.Bxm = t.OptionLimitBar;
        this.G90 = t.AutoSelectTimeBar;
        this.q40 = t.ImportantList;
        this.G40 = t.ImportantOptionTipsIcon;
        this.O40 = t.ImportantOptionTipsText;
        this.F40 = t.GetCurrentContentDelegate;
        this.N40 = t.GetSelectedOptionDelegate;
        this.V40 = t.GetOptionItemsDelegate;
        this.try = t.GetAudioRemainingTimeDelegate;
        this.iry = t.GetAutoSelectExtraWaitTimeDelegate;
        this.H40 = t.SelectOptionByIndexDelegate;
        this.j40 = t.SetTextureByPathDelegate;
        this.mUv = t.RefreshAutoPlayButtonDelegate;
        this.Clear()
    }
    static GetDefaultSelectedOptionItem(t, i)
    {
        t = t?.filter(t => t.GetActive());
        if (t?.length)
        {
            var e = t.find(t => !t.CheckToggleGray());
            if (e) return e;
            e = [...t].sort((t, i) => t.OptionIndex - i.OptionIndex);
            const o = i ? Math.max(0, ControllerHolder_1.ControllerHolder.FlowController.GetRecommendedOption(i)) : e[0].OptionIndex;
            return e.find(t => t.OptionIndex >= o) ?? e[0]
        }
    }
    Clear()
    {
        this.K40 = !1;
        this.X40(!0);
        this.Y40()
    }
    OnOptionsShow()
    {
        this.K40 = !0;
        this.X40(!0);
        this.Y40();
        var t = this.F40?.();
        !t?.Options || 0 === t.Options.length || this.z40(t) || this.J40(t) || this.Z40(t)
    }
    OnOptionSelected()
    {
        this.K40 = !1;
        this.eV0(!1);
        this.tV0()
    }
    OnAutoPlayStateChanged()
    {
        var t;
        this.K40 && (this.tV0(), 1 !== this.$40) && (this.X40(!0); this.Y40(); t = this.F40?.()) && !t.TimeLimitOptionGroup && !this.J40(t) && this.Z40(t)
    }
    OnImmersiveInputStateChange()
    {
        this.tV0()
    }
    OnSelectedOptionChanged()
    {
        var t;
        2 === this.$40 && (t = this.F40?.()) && this.O90(t)
    }
    OnTick(t, i)
    {
        0 === this.$40 || i || (this.yxm += t; this.rry(); this.F90()?.SetValue(Math.max(0, 1 - this.yxm / this.vxm)); this.yxm >= this.vxm && this.eV0(!0))
    }
    z40(t)
    {
        var i;
        return !!t.TimeLimitOptionGroup && "Default" === t.TimeLimitOptionGroup.Style.Type && ((i = t.TimeLimitOptionGroup.Style).TimeLimit <= 0 || i.TimeoutOptionIndex >= t.Options.length || i.TimeoutOptionIndex < 0 ? (ControllerHolder_1.ControllerHolder.FlowController.LogError("限时选项配置错误"), Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "[PlotAutoSelectOption] 限时选项配置错误", ["id", t.Id], ["timeoutOptionIndex", i.TimeoutOptionIndex], ["timeLimit", i.TimeLimit]), !1) : (this.Wmt(1, i.TimeoutOptionIndex, i.TimeLimit * CommonDefine_1.MILLIONSECOND_PER_SECOND), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 开启限时选项倒计时", ["id", t.Id], ["optionIndex", i.TimeoutOptionIndex], ["time", i.TimeLimit]), !0))
    }
    J40(t)
    {
        var i = this.rV0(t);
        return !!i && (this.oV0(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 选项组禁止自动选择", ["id", t.Id]), !0)
    }
    Z40(t)
    {
        var i, e, o, s, n, r;
        return !(!this.iV0(t) || ((i = this.nV0(t)) ? (o = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.AutoSelectOptionCharPerSec) <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "[PlotAutoSelectOption] 自动选择选项速度配置错误", ["AutoSelectOptionCharPerSec", o]), 1) : (e = this.sV0(); o = Math.max(e / o * CommonDefine_1.MILLIONSECOND_PER_SECOND, MIN_AUTO_SELECT_WAIT_TIME); s = this.ory(); n = this.nry(); r = Math.max(o, s) + n; this.Wmt(2, i.OptionIndex, r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 开启自动选择选项倒计时", ["id", t.Id], ["targetOptionIndex", i.OptionIndex], ["charCount", e], ["charWaitTime", o], ["audioRemainingTime", s], ["extraWaitTime", n], ["waitTime", r]), 0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "[PlotAutoSelectOption] 找不到可自动选择的选项", ["id", t.Id]), 1)))
    }
    O90(t)
    {
        var i;
        return !!this.iV0(t) && ((i = this.nV0(t)) ? (this.W40 = i.OptionIndex, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 刷新自动选择选项目标", ["id", t.Id], ["targetOptionIndex", i.OptionIndex]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "[PlotAutoSelectOption] 找不到可自动选择的选项", ["id", t.Id]), !1))
    }
    Wmt(t, i, e)
    {
        this.Y40();
        this.N90();
        this.$40 = t;
        this.W40 = i;
        this.vxm = e;
        this.yxm = 0;
        i = this.V90(t);
        i?.GetRootComponent().SetUIActive(!0), i?.SetValue(1);
        this.tV0()
    }
    eV0(i)
    {
        if (0 !== this.$40)
        {
            var e = this.$40;
            const n = this.W40;
            var o;
            s = this.F40?.();
            this.X40(!0);
            let t = !1;
            i && (2 === e ? (o = this.V40?.()?.find(t => t.OptionIndex === n)) ? o.IsOptionConditionSatisfied() ? (o.OptionClick(); t = !0) : this.gUv(s, n) : this.fUv(s, n) ? this.gUv(s, n) : (this.H40?.(n); t = !0) : (this.aV0(n); t = !0), t) && (this.K40 = !1; this.tV0()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 选项倒计时完成", ["id", s?.Id], ["mode", e], ["optionIndex", n], ["bSelected", i])
        }
    }
    aV0(i)
    {
        var t = this.V40?.()?.find(t => t.OptionIndex === i);
        t ? t.OptionClick() : (t = this.F40?.()) && (ModelManager_1.ModelManager.PlotModel.MarkGrayOption(t.Id, i); this.H40?.(i))
    }
    X40(t)
    {
        this.$40 = 0;
        this.vxm = 0;
        this.yxm = 0;
        this.W40 = INVALID_OPTION_INDEX, t && this.N90();
        this.tV0()
    }
    F90()
    {
        return this.V90(this.$40)
    }
    V90(t)
    {
        return 2 === t ? this.G90 ?? this.Bxm : this.Bxm
    }
    N90()
    {
        this.Bxm?.GetRootComponent().SetUIActive(!1);
        this.G90?.GetRootComponent().SetUIActive(!1)
    }
    tV0()
    {
        var t = this.hV0();
        this.Q40 !== t && ((this.Q40 = t) ? InputManager_1.InputManager.PauseImmersiveMouseMode("PlotAutoSelectOptionHover", !0, !0, !0) : InputManager_1.InputManager.ResumeImmersiveMouseMode("PlotAutoSelectOptionHover"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 更新沉浸鼠标暂停状态", ["bPause", t])
    }
    hV0()
    {
        return this.K40 && 2 === ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && InputManager_1.InputManager.GetImmersiveInputWakeState() && this.lV0()
    }
    lV0()
    {
        return this.V40?.()?.some(t => t.GetActive()) ?? !1
    }
    sV0()
    {
        var t = this.V40?.();
        if (!t?.length) return 0;
        let i = 0;
        for (const e of t) e.GetActive() && (i += e.GetDisplayCharLength());
        return i
    }
    ory()
    {
        return Math.max(0; this.try?.() ?? 0)
    }
    nry()
    {
        return Math.max(0; this.iry?.() ?? 0)
    }
    rry()
    {
        var t, i;
        2 !== this.$40 || (i = this.ory()) <= 0 || (t = this.vxm - this.yxm, (i = i + this.nry()) <= t) || (this.vxm = this.yxm + i)
    }
    nV0(t)
    {
        var i = this.N40?.();
        return i?.GetActive() && !i.CheckToggleGray() ? i : PlotAutoSelectOptionComponent.GetDefaultSelectedOptionItem(this.V40?.(), t)
    }
    fUv(t, i)
    {
        var e = t?.Options?.[i];
        return !(!t || !e || ModelManager_1.ModelManager.PlotModel.CheckOptionCondition(e, i, t))
    }
    gUv(t, i)
    {
        var e = ModelManager_1.ModelManager.PlotModel.PlotConfig;
        e.AutoPlayState = 0;
        e.AutoPlayStateCache = 0;
        this.X40(!0);
        this.Y40();
        this.mUv?.();
        let o = "";
        e = t?.Options?.[i];
        o = e?.OptionLockTip?.TidHintText ? PublicUtil_1.PublicUtil.GetConfigTextByKey(e.OptionLockTip.TidHintText) : MultiTextLang_1.configMultiTextLang.GetLocalTextNew(LOCKED_OPTION_TIPS_TEXT_ID) ?? LOCKED_OPTION_TIPS_TEXT_ID, ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 锁定选项暂停自动选择", ["id", t?.Id], ["optionIndex", i])
    }
    iV0(t)
    {
        return 2 === ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && "SystemOption" !== t.Type
    }
    rV0(t)
    {
        return t.AutoPlayConfig?.DisableAutoSelectOptionGroup
    }
    oV0(t)
    {
        var i = StringUtils_1.StringUtils.IsEmpty(t.TextKey) ? DEFAULT_IMPORTANT_TEXT_KEY : t.TextKey;
        i = (this.O40?.SetText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i) ?? i), t.IconId ? TalkOptionIconById_1.configTalkOptionIconById.GetConfig(t.IconId).Icon : DEFAULT_IMPORTANT_ICON_PATH);
        this.G40 && this.j40?.(i; this.G40);
        this.q40?.SetUIActive(!0)
    }
    Y40()
    {
        this.q40?.SetUIActive(!1)
    }
}
exports.PlotAutoSelectOptionComponent = PlotAutoSelectOptionComponent;
//# sourceMappingURL=PlotAutoSelectOptionComponent.js.map
