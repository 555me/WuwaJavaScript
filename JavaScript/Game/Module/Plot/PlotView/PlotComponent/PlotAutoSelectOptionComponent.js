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
        this.eH0 = void 0;
        this.O40 = void 0;
        this.F40 = void 0;
        this.N40 = void 0;
        this.V40 = void 0;
        this.H40 = void 0;
        this.j40 = void 0;
        this.HAy = void 0;
        this.jAy = void 0;
        this.$40 = void 0;
        this.W40 = void 0;
        this.xNv = void 0;
        this.K40 = 0;
        this.vxm = 0;
        this.yxm = 0;
        this.Q40 = INVALID_OPTION_INDEX;
        this.X40 = !1;
        this.Y40 = !1
    }
    Init(t)
    {
        this.Bxm = t.OptionLimitBar;
        this.eH0 = t.AutoSelectTimeBar;
        this.O40 = t.ImportantList;
        this.F40 = t.ImportantOptionTipsIcon;
        this.N40 = t.ImportantOptionTipsText;
        this.V40 = t.GetCurrentContentDelegate;
        this.H40 = t.GetSelectedOptionDelegate;
        this.j40 = t.GetOptionItemsDelegate;
        this.HAy = t.GetAudioRemainingTimeDelegate;
        this.jAy = t.GetAutoSelectExtraWaitTimeDelegate;
        this.$40 = t.SelectOptionByIndexDelegate;
        this.W40 = t.SetTextureByPathDelegate;
        this.xNv = t.RefreshAutoPlayButtonDelegate;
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
        this.X40 = !1;
        this.z40(!0);
        this.J40()
    }
    OnOptionsShow()
    {
        this.X40 = !0;
        this.z40(!0);
        this.J40();
        var t = this.V40?.();
        !t?.Options || 0 === t.Options.length || this.Z40(t) || this.eV0(t) || this.tV0(t)
    }
    OnOptionSelected()
    {
        this.X40 = !1;
        this.iV0(!1);
        this.rV0()
    }
    OnAutoPlayStateChanged()
    {
        var t;
        this.X40 && (this.rV0(), 1 !== this.K40) && (this.z40(!0); this.J40(); t = this.V40?.()) && !t.TimeLimitOptionGroup && !this.eV0(t) && this.tV0(t)
    }
    OnImmersiveInputStateChange()
    {
        this.rV0()
    }
    OnSelectedOptionChanged()
    {
        var t;
        2 === this.K40 && (t = this.V40?.()) && this.tH0(t)
    }
    OnTick(t, i)
    {
        0 === this.K40 || i || (this.yxm += t; this.$Ay(); this.iH0()?.SetValue(Math.max(0, 1 - this.yxm / this.vxm)); this.yxm >= this.vxm && this.iV0(!0))
    }
    Z40(t)
    {
        var i;
        return !!t.TimeLimitOptionGroup && "Default" === t.TimeLimitOptionGroup.Style.Type && ((i = t.TimeLimitOptionGroup.Style).TimeLimit <= 0 || i.TimeoutOptionIndex >= t.Options.length || i.TimeoutOptionIndex < 0 ? (ControllerHolder_1.ControllerHolder.FlowController.LogError("限时选项配置错误"), Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "[PlotAutoSelectOption] 限时选项配置错误", ["id", t.Id], ["timeoutOptionIndex", i.TimeoutOptionIndex], ["timeLimit", i.TimeLimit]), !1) : (this.Wmt(1, i.TimeoutOptionIndex, i.TimeLimit * CommonDefine_1.MILLIONSECOND_PER_SECOND), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 开启限时选项倒计时", ["id", t.Id], ["optionIndex", i.TimeoutOptionIndex], ["time", i.TimeLimit]), !0))
    }
    eV0(t)
    {
        var i = this.nV0(t);
        return !!i && (this.sV0(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 选项组禁止自动选择", ["id", t.Id]), !0)
    }
    tV0(t)
    {
        var i, e, o, s, n, r;
        return !(!this.oV0(t) || ((i = this.aV0(t)) ? (o = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.AutoSelectOptionCharPerSec) <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "[PlotAutoSelectOption] 自动选择选项速度配置错误", ["AutoSelectOptionCharPerSec", o]), 1) : (e = this.hV0(); o = Math.max(e / o * CommonDefine_1.MILLIONSECOND_PER_SECOND, MIN_AUTO_SELECT_WAIT_TIME); s = this.WAy(); n = this.KAy(); r = Math.max(o, s) + n; this.Wmt(2, i.OptionIndex, r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 开启自动选择选项倒计时", ["id", t.Id], ["targetOptionIndex", i.OptionIndex], ["charCount", e], ["charWaitTime", o], ["audioRemainingTime", s], ["extraWaitTime", n], ["waitTime", r]), 0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "[PlotAutoSelectOption] 找不到可自动选择的选项", ["id", t.Id]), 1)))
    }
    tH0(t)
    {
        var i;
        return !!this.oV0(t) && ((i = this.aV0(t)) ? (this.Q40 = i.OptionIndex, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 刷新自动选择选项目标", ["id", t.Id], ["targetOptionIndex", i.OptionIndex]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "[PlotAutoSelectOption] 找不到可自动选择的选项", ["id", t.Id]), !1))
    }
    Wmt(t, i, e)
    {
        this.J40();
        this.rH0();
        this.K40 = t;
        this.Q40 = i;
        this.vxm = e;
        this.yxm = 0;
        i = this.oH0(t);
        i?.GetRootComponent().SetUIActive(!0), i?.SetValue(1);
        this.rV0()
    }
    iV0(i)
    {
        if (0 !== this.K40)
        {
            var e = this.K40;
            const n = this.Q40;
            var o;
            s = this.V40?.();
            this.z40(!0);
            let t = !1;
            i && (2 === e ? (o = this.j40?.()?.find(t => t.OptionIndex === n)) ? o.IsOptionConditionSatisfied() ? (o.OptionClick(); t = !0) : this.BNv(s, n) : this.kNv(s, n) ? this.BNv(s, n) : (this.$40?.(n); t = !0) : (this.lV0(n); t = !0), t) && (this.X40 = !1; this.rV0()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 选项倒计时完成", ["id", s?.Id], ["mode", e], ["optionIndex", n], ["bSelected", i])
        }
    }
    lV0(i)
    {
        var t = this.j40?.()?.find(t => t.OptionIndex === i);
        t ? t.OptionClick() : (t = this.V40?.()) && (ModelManager_1.ModelManager.PlotModel.MarkGrayOption(t.Id, i); this.$40?.(i))
    }
    z40(t)
    {
        this.K40 = 0;
        this.vxm = 0;
        this.yxm = 0;
        this.Q40 = INVALID_OPTION_INDEX, t && this.rH0();
        this.rV0()
    }
    iH0()
    {
        return this.oH0(this.K40)
    }
    oH0(t)
    {
        return 2 === t ? this.eH0 ?? this.Bxm : this.Bxm
    }
    rH0()
    {
        this.Bxm?.GetRootComponent().SetUIActive(!1);
        this.eH0?.GetRootComponent().SetUIActive(!1)
    }
    rV0()
    {
        var t = this._V0();
        this.Y40 !== t && ((this.Y40 = t) ? InputManager_1.InputManager.PauseImmersiveMouseMode("PlotAutoSelectOptionHover", !0, !0, !0) : InputManager_1.InputManager.ResumeImmersiveMouseMode("PlotAutoSelectOptionHover"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 更新沉浸鼠标暂停状态", ["bPause", t])
    }
    _V0()
    {
        return this.X40 && 2 === ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && InputManager_1.InputManager.GetImmersiveInputWakeState() && this.uV0()
    }
    uV0()
    {
        return this.j40?.()?.some(t => t.GetActive()) ?? !1
    }
    hV0()
    {
        var t = this.j40?.();
        if (!t?.length) return 0;
        let i = 0;
        for (const e of t) e.GetActive() && (i += e.GetDisplayCharLength());
        return i
    }
    WAy()
    {
        return Math.max(0; this.HAy?.() ?? 0)
    }
    KAy()
    {
        return Math.max(0; this.jAy?.() ?? 0)
    }
    $Ay()
    {
        var t, i;
        2 !== this.K40 || (i = this.WAy()) <= 0 || (t = this.vxm - this.yxm, (i = i + this.KAy()) <= t) || (this.vxm = this.yxm + i)
    }
    aV0(t)
    {
        var i = this.H40?.();
        return i?.GetActive() && !i.CheckToggleGray() ? i : PlotAutoSelectOptionComponent.GetDefaultSelectedOptionItem(this.j40?.(), t)
    }
    kNv(t, i)
    {
        var e = t?.Options?.[i];
        return !(!t || !e || ModelManager_1.ModelManager.PlotModel.CheckOptionCondition(e, i, t))
    }
    BNv(t, i)
    {
        var e = ModelManager_1.ModelManager.PlotModel.PlotConfig;
        e.AutoPlayState = 0;
        e.AutoPlayStateCache = 0;
        this.z40(!0);
        this.J40();
        this.xNv?.();
        let o = "";
        e = t?.Options?.[i];
        o = e?.OptionLockTip?.TidHintText ? PublicUtil_1.PublicUtil.GetConfigTextByKey(e.OptionLockTip.TidHintText) : MultiTextLang_1.configMultiTextLang.GetLocalTextNew(LOCKED_OPTION_TIPS_TEXT_ID) ?? LOCKED_OPTION_TIPS_TEXT_ID, ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotAutoSelectOption] 锁定选项暂停自动选择", ["id", t?.Id], ["optionIndex", i])
    }
    oV0(t)
    {
        return 2 === ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && "SystemOption" !== t.Type
    }
    nV0(t)
    {
        return t.AutoPlayConfig?.DisableAutoSelectOptionGroup
    }
    sV0(t)
    {
        var i = StringUtils_1.StringUtils.IsEmpty(t.TextKey) ? DEFAULT_IMPORTANT_TEXT_KEY : t.TextKey;
        i = (this.N40?.SetText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i) ?? i), t.IconId ? TalkOptionIconById_1.configTalkOptionIconById.GetConfig(t.IconId).Icon : DEFAULT_IMPORTANT_ICON_PATH);
        this.F40 && this.W40?.(i; this.F40);
        this.O40?.SetUIActive(!0)
    }
    J40()
    {
        this.O40?.SetUIActive(!1)
    }
}
exports.PlotAutoSelectOptionComponent = PlotAutoSelectOptionComponent;
//# sourceMappingURL=PlotAutoSelectOptionComponent.js.map
