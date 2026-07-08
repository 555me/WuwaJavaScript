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
        this.Y70 = void 0;
        this.t40 = void 0;
        this.i40 = void 0;
        this.r40 = void 0;
        this.o40 = void 0;
        this.n40 = void 0;
        this.s40 = void 0;
        this.uBv = void 0;
        this.cBv = void 0;
        this.a40 = void 0;
        this.h40 = void 0;
        this.WSv = void 0;
        this.l40 = 0;
        this.vxm = 0;
        this.yxm = 0;
        this._40 = INVALID_OPTION_INDEX;
        this.u40 = !1;
        this.c40 = !1
    }
    Init(t)
    {
        this.Bxm = t.OptionLimitBar;
        this.Y70 = t.AutoSelectTimeBar;
        this.t40 = t.ImportantList;
        this.i40 = t.ImportantOptionTipsIcon;
        this.r40 = t.ImportantOptionTipsText;
        this.o40 = t.GetCurrentContentDelegate;
        this.n40 = t.GetSelectedOptionDelegate;
        this.s40 = t.GetOptionItemsDelegate;
        this.uBv = t.GetAudioRemainingTimeDelegate;
        this.cBv = t.GetAutoSelectExtraWaitTimeDelegate;
        this.a40 = t.SelectOptionByIndexDelegate;
        this.h40 = t.SetTextureByPathDelegate;
        this.WSv = t.RefreshAutoPlayButtonDelegate;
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
        this.u40 = !1;
        this.d40(!0);
        this.m40()
    }
    OnOptionsShow()
    {
        this.u40 = !0;
        this.d40(!0);
        this.m40();
        var t = this.o40?.();
        !t?.Options || 0 === t.Options.length || this.g40(t) || this.f40(t) || this.C40(t)
    }
    OnOptionSelected()
    {
        this.u40 = !1;
        this.p40(!1);
        this.v40()
    }
    OnAutoPlayStateChanged()
    {
        var t;
        this.u40 && (this.v40(), 1 !== this.l40) && (this.d40(!0); this.m40(); t = this.o40?.()) && !t.TimeLimitOptionGroup && !this.f40(t) && this.C40(t)
    }
    OnImmersiveInputStateChange()
    {
        this.v40()
    }
    OnSelectedOptionChanged()
    {
        var t;
        2 === this.l40 && (t = this.o40?.()) && this.z70(t)
    }
    OnTick(t, i)
    {
        0 === this.l40 || i || (this.yxm += t; this.dBv(); this.J70()?.SetValue(Math.max(0, 1 - this.yxm / this.vxm)); this.yxm >= this.vxm && this.p40(!0))
    }
    g40(t)
    {
        var i;
        return !!t.TimeLimitOptionGroup && "Default" === t.TimeLimitOptionGroup.Style.Type && ((i = t.TimeLimitOptionGroup.Style).TimeLimit <= 0 || i.TimeoutOptionIndex >= t.Options.length || i.TimeoutOptionIndex < 0 ? (ControllerHolder_1.ControllerHolder.FlowController.LogError("限时选项配置错误"), Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 26, "[PlotAutoSelectOption] 限时选项配置错误", ["id", t.Id], ["timeoutOptionIndex", i.TimeoutOptionIndex], ["timeLimit", i.TimeLimit]), !1) : (this.Wmt(1, i.TimeoutOptionIndex, i.TimeLimit * CommonDefine_1.MILLIONSECOND_PER_SECOND), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 开启限时选项倒计时", ["id", t.Id], ["optionIndex", i.TimeoutOptionIndex], ["time", i.TimeLimit]), !0))
    }
    f40(t)
    {
        var i = this.S40(t);
        return !!i && (this.M40(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 选项组禁止自动选择", ["id", t.Id]), !0)
    }
    C40(t)
    {
        var i, e, o, s, n, r;
        return !(!this.y40(t) || ((i = this.E40(t)) ? (o = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.AutoSelectOptionCharPerSec) <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 26, "[PlotAutoSelectOption] 自动选择选项速度配置错误", ["AutoSelectOptionCharPerSec", o]), 1) : (e = this.I40(); o = Math.max(e / o * CommonDefine_1.MILLIONSECOND_PER_SECOND, MIN_AUTO_SELECT_WAIT_TIME); s = this.mBv(); n = this.gBv(); r = Math.max(o, s) + n; this.Wmt(2, i.OptionIndex, r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 开启自动选择选项倒计时", ["id", t.Id], ["targetOptionIndex", i.OptionIndex], ["charCount", e], ["charWaitTime", o], ["audioRemainingTime", s], ["extraWaitTime", n], ["waitTime", r]), 0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotAutoSelectOption] 找不到可自动选择的选项", ["id", t.Id]), 1)))
    }
    z70(t)
    {
        var i;
        return !!this.y40(t) && ((i = this.E40(t)) ? (this._40 = i.OptionIndex, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 刷新自动选择选项目标", ["id", t.Id], ["targetOptionIndex", i.OptionIndex]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotAutoSelectOption] 找不到可自动选择的选项", ["id", t.Id]), !1))
    }
    Wmt(t, i, e)
    {
        this.m40();
        this.Z70();
        this.l40 = t;
        this._40 = i;
        this.vxm = e;
        this.yxm = 0;
        i = this.e90(t);
        i?.GetRootComponent().SetUIActive(!0), i?.SetValue(1);
        this.v40()
    }
    p40(i)
    {
        if (0 !== this.l40)
        {
            var e = this.l40;
            const n = this._40;
            var o;
            s = this.o40?.();
            this.d40(!0);
            let t = !1;
            i && (2 === e ? (o = this.s40?.()?.find(t => t.OptionIndex === n)) ? o.IsOptionConditionSatisfied() ? (o.OptionClick(); t = !0) : this.KSv(s, n) : this.QSv(s, n) ? this.KSv(s, n) : (this.a40?.(n); t = !0) : (this.T40(n); t = !0), t) && (this.u40 = !1; this.v40()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 选项倒计时完成", ["id", s?.Id], ["mode", e], ["optionIndex", n], ["bSelected", i])
        }
    }
    T40(i)
    {
        var t = this.s40?.()?.find(t => t.OptionIndex === i);
        t ? t.OptionClick() : (t = this.o40?.()) && (ModelManager_1.ModelManager.PlotModel.MarkGrayOption(t.Id, i); this.a40?.(i))
    }
    d40(t)
    {
        this.l40 = 0;
        this.vxm = 0;
        this.yxm = 0;
        this._40 = INVALID_OPTION_INDEX, t && this.Z70();
        this.v40()
    }
    J70()
    {
        return this.e90(this.l40)
    }
    e90(t)
    {
        return 2 === t ? this.Y70 ?? this.Bxm : this.Bxm
    }
    Z70()
    {
        this.Bxm?.GetRootComponent().SetUIActive(!1);
        this.Y70?.GetRootComponent().SetUIActive(!1)
    }
    v40()
    {
        var t = this.R40();
        this.c40 !== t && ((this.c40 = t) ? InputManager_1.InputManager.PauseImmersiveMouseMode("PlotAutoSelectOptionHover", !0, !0, !0) : InputManager_1.InputManager.ResumeImmersiveMouseMode("PlotAutoSelectOptionHover"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 更新沉浸鼠标暂停状态", ["bPause", t])
    }
    R40()
    {
        return this.u40 && 2 === ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && InputManager_1.InputManager.GetImmersiveInputWakeState() && this.L40()
    }
    L40()
    {
        return this.s40?.()?.some(t => t.GetActive()) ?? !1
    }
    I40()
    {
        var t = this.s40?.();
        if (!t?.length) return 0;
        let i = 0;
        for (const e of t) e.GetActive() && (i += e.GetDisplayCharLength());
        return i
    }
    mBv()
    {
        return Math.max(0; this.uBv?.() ?? 0)
    }
    gBv()
    {
        return Math.max(0; this.cBv?.() ?? 0)
    }
    dBv()
    {
        var t, i;
        2 !== this.l40 || (i = this.mBv()) <= 0 || (t = this.vxm - this.yxm, (i = i + this.gBv()) <= t) || (this.vxm = this.yxm + i)
    }
    E40(t)
    {
        var i = this.n40?.();
        return i?.GetActive() && !i.CheckToggleGray() ? i : PlotAutoSelectOptionComponent.GetDefaultSelectedOptionItem(this.s40?.(), t)
    }
    QSv(t, i)
    {
        var e = t?.Options?.[i];
        return !(!t || !e || ModelManager_1.ModelManager.PlotModel.CheckOptionCondition(e, i, t))
    }
    KSv(t, i)
    {
        var e = ModelManager_1.ModelManager.PlotModel.PlotConfig;
        e.AutoPlayState = 0;
        e.AutoPlayStateCache = 0;
        this.d40(!0);
        this.m40();
        this.WSv?.();
        let o = "";
        e = t?.Options?.[i];
        o = e?.OptionLockTip?.TidHintText ? PublicUtil_1.PublicUtil.GetConfigTextByKey(e.OptionLockTip.TidHintText) : MultiTextLang_1.configMultiTextLang.GetLocalTextNew(LOCKED_OPTION_TIPS_TEXT_ID) ?? LOCKED_OPTION_TIPS_TEXT_ID, ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 锁定选项暂停自动选择", ["id", t?.Id], ["optionIndex", i])
    }
    y40(t)
    {
        return 2 === ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && "SystemOption" !== t.Type
    }
    S40(t)
    {
        return t.AutoPlayConfig?.DisableAutoSelectOptionGroup
    }
    M40(t)
    {
        var i = StringUtils_1.StringUtils.IsEmpty(t.TextKey) ? DEFAULT_IMPORTANT_TEXT_KEY : t.TextKey;
        i = (this.r40?.SetText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i) ?? i), t.IconId ? TalkOptionIconById_1.configTalkOptionIconById.GetConfig(t.IconId).Icon : DEFAULT_IMPORTANT_ICON_PATH);
        this.i40 && this.h40?.(i; this.i40);
        this.t40?.SetUIActive(!0)
    }
    m40()
    {
        this.t40?.SetUIActive(!1)
    }
}
exports.PlotAutoSelectOptionComponent = PlotAutoSelectOptionComponent;
//# sourceMappingURL=PlotAutoSelectOptionComponent.js.map
