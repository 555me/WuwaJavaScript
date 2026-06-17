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
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
InputManager_1 = require("../../../../Ui/Input/InputManager");
INVALID_OPTION_INDEX = -1;
MIN_AUTO_SELECT_CHAR_COUNT = 1;
DEFAULT_IMPORTANT_TEXT_KEY = "Tmp_ImportantText";
DEFAULT_IMPORTANT_ICON_PATH = "/Game/Aki/UI/UIResources/Common/Image/InteractionIcon/T_InteractionExclamation.T_InteractionExclamation";
class PlotAutoSelectOptionComponent
{

    constructor()
    {

        this.Bxm = void 0;
        this.ml0 = void 0;
        this.ba0 = void 0;
        this.Pa0 = void 0;
        this.Aa0 = void 0;
        this.Ua0 = void 0;
        this.Da0 = void 0;
        this.xa0 = void 0;
        this.Ba0 = void 0;
        this.ka0 = void 0;
        this.qa0 = 0;
        this.vxm = 0;
        this.yxm = 0;
        this.Ga0 = INVALID_OPTION_INDEX;
        this.Oa0 = !1;
        this.Fa0 = !1
    }
    Init(t)
    {

        this.Bxm = t.OptionLimitBar;
        this.ml0 = t.AutoSelectTimeBar;
        this.ba0 = t.ImportantList;
        this.Pa0 = t.ImportantOptionTipsIcon;
        this.Aa0 = t.ImportantOptionTipsText;
        this.Ua0 = t.GetCurrentContentDelegate;
        this.Da0 = t.GetSelectedOptionDelegate;
        this.xa0 = t.GetOptionItemsDelegate;
        this.Ba0 = t.SelectOptionByIndexDelegate;
        this.ka0 = t.SetTextureByPathDelegate;
        this.Clear()
    }
    Clear()
    {

        this.Oa0 = !1;
        this.Na0(!0);
        this.Va0()
    }
    OnOptionsShow()
    {

        this.Oa0 = !0;
        this.Na0(!0);
        this.Va0();
        var t = this.Ua0?.();
        !t?.Options || 0 === t.Options.length || this.Ha0(t) || this.ja0(t) || this.$a0(t)
    }
    OnOptionSelected()
    {

        this.Oa0 = !1;
        this.Wa0(!1);
        this.Ka0()
    }
    OnAutoPlayStateChanged()
    {

        var t;
        this.Oa0 && (this.Ka0(), 1 !== this.qa0) && (this.Na0(!0); this.Va0(); t = this.Ua0?.()) && !t.TimeLimitOptionGroup && !this.ja0(t) && this.$a0(t)
    }
    OnImmersiveInputStateChange()
    {

        this.Ka0()
    }
    OnSelectedOptionChanged()
    {

        var t;
        2 === this.qa0 && (t = this.Ua0?.()) && this.gl0(t)
    }
    OnTick(t, i)
    {

        0 === this.qa0 || i || (this.yxm += t; this.fl0()?.SetValue(Math.max(0, 1 - this.yxm / this.vxm)); this.yxm >= this.vxm && this.Wa0(!0))
    }
    Ha0(t)
    {

        var i;
        return !!t.TimeLimitOptionGroup && "Default" === t.TimeLimitOptionGroup.Style.Type && ((i = t.TimeLimitOptionGroup.Style).TimeLimit <= 0 || i.TimeoutOptionIndex >= t.Options.length || i.TimeoutOptionIndex < 0 ? (ControllerHolder_1.ControllerHolder.FlowController.LogError("限时选项配置错误"), Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 26, "[PlotAutoSelectOption] 限时选项配置错误", ["id", t.Id], ["timeoutOptionIndex", i.TimeoutOptionIndex], ["timeLimit", i.TimeLimit]), !1) : (this.Wmt(1, i.TimeoutOptionIndex, i.TimeLimit * CommonDefine_1.MILLIONSECOND_PER_SECOND), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 开启限时选项倒计时", ["id", t.Id], ["optionIndex", i.TimeoutOptionIndex], ["time", i.TimeLimit]), !0))
    }
    ja0(t)
    {

        var i;
        return !!this.Qa0(t) && !!(i = this.Xa0(t)) && (this.Ya0(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 选项组禁止自动选择", ["id", t.Id]), !0)
    }
    $a0(t)
    {

        var i, e, o;
        return !(!this.Qa0(t) || ((i = this.za0()) ? (o = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.AutoSelectOptionCharPerSec) <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 26, "[PlotAutoSelectOption] 自动选择选项速度配置错误", ["AutoSelectOptionCharPerSec", o]), 1) : (o = (e = Math.max(this.Ja0(), MIN_AUTO_SELECT_CHAR_COUNT)) / o * CommonDefine_1.MILLIONSECOND_PER_SECOND; this.Wmt(2, i.OptionIndex, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 开启自动选择选项倒计时", ["id", t.Id], ["lockedOptionIndex", i.OptionIndex], ["charCount", e], ["waitTime", o]), 0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotAutoSelectOption] 找不到可自动选择的选项", ["id", t.Id]), 1)))
    }
    gl0(t)
    {

        var i;
        return !!this.Qa0(t) && ((i = this.za0()) ? (this.Ga0 = i.OptionIndex, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 刷新自动选择选项锁定目标", ["id", t.Id], ["lockedOptionIndex", i.OptionIndex]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotAutoSelectOption] 找不到可自动选择的选项", ["id", t.Id]), !1))
    }
    Wmt(t, i, e)
    {

        this.Va0();
        this.Cl0();
        this.qa0 = t;
        this.Ga0 = i;
        this.vxm = e;
        this.yxm = 0;
        i = this.pl0(t);
        i?.GetRootComponent().SetUIActive(!0), i?.SetValue(1);
        this.Ka0()
    }
    Wa0(t)
    {

        if (0 !== this.qa0)
        {

            var i = this.qa0;
            const s = this.Ga0;
            var e;
            o = this.Ua0?.();
            this.Na0(!0), t && (2 === i ? (e = this.xa0?.()?.find(t => t.OptionIndex === s)) ? e.OptionClick() : this.Ba0?.(s) : this.Za0(s); this.Oa0 = !1; this.Ka0()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 选项倒计时完成", ["id", o?.Id], ["mode", i], ["optionIndex", s], ["bSelected", t])
        }
    }
    Za0(i)
    {

        var t = this.xa0?.()?.find(t => t.OptionIndex === i);
        t ? t.OptionClick() : (t = this.Ua0?.()) && (ModelManager_1.ModelManager.PlotModel.MarkGrayOption(t.Id, i); this.Ba0?.(i))
    }
    Na0(t)
    {

        this.qa0 = 0;
        this.vxm = 0;
        this.yxm = 0;
        this.Ga0 = INVALID_OPTION_INDEX, t && this.Cl0();
        this.Ka0()
    }
    fl0()
    {

        return this.pl0(this.qa0)
    }
    pl0(t)
    {

        return 2 === t ? this.ml0 ?? this.Bxm : this.Bxm
    }
    Cl0()
    {

        this.Bxm?.GetRootComponent().SetUIActive(!1);
        this.ml0?.GetRootComponent().SetUIActive(!1)
    }
    Ka0()
    {

        var t = this.eh0();
        this.Fa0 !== t && ((this.Fa0 = t) ? InputManager_1.InputManager.PauseImmersiveMouseMode("PlotAutoSelectOptionHover", !0, !0, !0) : InputManager_1.InputManager.ResumeImmersiveMouseMode("PlotAutoSelectOptionHover"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 26, "[PlotAutoSelectOption] 更新沉浸鼠标暂停状态", ["bPause", t])
    }
    eh0()
    {

        return this.Oa0 && 2 === ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && InputManager_1.InputManager.GetImmersiveInputWakeState() && this.th0()
    }
    th0()
    {

        return this.xa0?.()?.some(t => t.GetActive()) ?? !1
    }
    Ja0()
    {

        var t = this.xa0?.();
        if (!t?.length) return 0;
        let i = 0;
        for (const e of t) e.GetActive() && (i += e.GetDisplayCharLength());
        return i
    }
    za0()
    {

        var t = this.Da0?.();
        return t?.GetActive() ? t : this.xa0?.()?.find(t => t.GetActive() && t.OptionIndex === ControllerHolder_1.ControllerHolder.FlowController.GetRecommendedOption(this.Ua0?.()))
    }
    Qa0(t)
    {

        return 2 === ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && "SystemOption" !== t.Type
    }
    Xa0(t)
    {

        return t.AutoPlayConfig?.DisableAutoSelectOptionGroup
    }
    Ya0(t)
    {

        var i = StringUtils_1.StringUtils.IsEmpty(t.TextKey) ? DEFAULT_IMPORTANT_TEXT_KEY : t.TextKey;
        i = (this.Aa0?.SetText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i) ?? i), t.IconId ? TalkOptionIconById_1.configTalkOptionIconById.GetConfig(t.IconId).Icon : DEFAULT_IMPORTANT_ICON_PATH);
        this.Pa0 && this.ka0?.(i; this.Pa0);
        this.ba0?.SetUIActive(!0)
    }
    Va0()
    {

        this.ba0?.SetUIActive(!1)
    }
}
exports.PlotAutoSelectOptionComponent = PlotAutoSelectOptionComponent;
//# sourceMappingURL=PlotAutoSelectOptionComponent.js.map
