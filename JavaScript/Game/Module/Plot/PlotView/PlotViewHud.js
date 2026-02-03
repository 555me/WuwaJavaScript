"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotViewHud = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../../Ui/UiManager"),
    PlotTextLogic_1 = require("./PlotTextLogic"),
    TRANSLUCENT_ALPHA = .6;
class PlotViewHud extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.geo = void 0, this.xOi = void 0, this._9_ = !1, this.wxm = !1, this.vto = !1, this.YCf = !1, this.zCf = !1, this.CZi = () => {
            this.$eo()
        }, this.Jeo = () => {
            this.Feo(), this._9_ = !1, ControllerHolder_1.ControllerHolder.FlowController.FlowShowTalk.SubmitSubtitle(this.geo.CurrentContent)
        }, this.lqt = () => {
            (this.YCf || this.zCf) && (this.Lxm(!1), this.Lxm(!0))
        }, this.Heo = () => {
            this.wxm = !0, this.geo.ShowOptions(), this.oXi()
        }, this.Mto = t => {
            this.vto || (this._9_ = !0, this.ito(), this.geo.UpdatePlotSubtitle(t))
        }, this.Weo = (t, e) => {
            this.geo.HandlePortraitVisible(this.RootItem, t, e)
        }, this.rto = () => {
            this._9_ = !1, this.geo.ClearPlotContent(), this.ito(), this.Feo()
        }, this.Eto = (t = !1, e = !0) => {
            this.vto === t || !t && this.IsHideOrHiding || ((this.vto = t) ? (e && this.SetUiActive(!1), this.Abn(), this.Pxm(), ControllerHolder_1.ControllerHolder.FlowController.CountDownSkip(!0)) : (e && this.SetUiActive(!0), this.J2n(), this.Axm(), ControllerHolder_1.ControllerHolder.FlowController.CountDownSkip(!1)))
        }, this.Sto = t => {
            this.OpenParam = t, this.yto(), this.Ito(), this.Tto()
        }, this.Dxm = () => {
            this.Uxm(0)
        }, this.xxm = () => {
            this.Uxm(1)
        }
    }
    SimulateClickSubtitle() {}
    SimulateClickOption() {}
    get CurrentSubtitle() {
        return this.geo.CurrentContent
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIScrollViewComponent],
            [9, UE.UIItem],
            [10, UE.UILayoutBase],
            [11, UE.UIItem],
            [12, UE.UISliderComponent]
        ]
    }
    OnStart() {
        var t = this.GetScrollView(8);
        t?.SetCanScroll(!1), t?.SetRayCastTargetForScrollView(!1), this.geo = new PlotTextLogic_1.PlotTextCommonLogic(this.GetItem(4), this.GetText(0), this.GetText(1), this.GetText(2), this.GetItem(3), t, this, this.GetLayoutBase(10), this.GetItem(11), this.GetSlider(12), this.UiViewSequence, void 0, void 0), this.geo.SetPlotContentAnimFinishCallback(this.CZi), this.Tto(), this.Ito(), this.vto = !1
    }
    $eo() {
        this.Feo();
        var t = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EndWaitTimeLevelD * CommonDefine_1.MILLIONSECOND_PER_SECOND;
        this.xOi = TimerSystem_1.GameplayTimerSystem.Delay(this.Jeo, this.geo.PlayDelayTime <= t ? t : this.geo.PlayDelayTime)
    }
    Feo() {
        TimerSystem_1.GameplayTimerSystem.Has(this.xOi) && TimerSystem_1.GameplayTimerSystem.Remove(this.xOi), this.xOi = void 0
    }
    async OnPlayingCloseSequenceAsync() {
        await this.geo.DestroyPortraitItem()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UpdatePlotSubtitle, this.Mto), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UpdatePortraitVisible, this.Weo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ClearPlotSubtitle, this.rto), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HangPlotViewHud, this.Eto), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UpdatePlotUiParam, this.Sto), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowPlotSubtitleOptions, this.Heo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.lqt)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UpdatePlotSubtitle, this.Mto), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UpdatePortraitVisible, this.Weo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearPlotSubtitle, this.rto), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.HangPlotViewHud, this.Eto), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UpdatePlotUiParam, this.Sto), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShowPlotSubtitleOptions, this.Heo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.lqt)
    }
    ito() {
        this.wxm = !1, this.geo.ClearOptions(), this.Atm()
    }
    OnAfterPlayStartSequence() {
        this.yto()
    }
    OnAfterShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange, this.Info.Name, !0), this.Eto(ModelManager_1.ModelManager.PlotModel?.HangViewHud, !1), this.SetEnableTranslucent(ModelManager_1.ModelManager.PlotModel.TranslucentHud)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange, this.Info.Name, !1), this.Eto(!0, !1)
    }
    OnBeforeDestroy() {
        this.geo.Clear(), ControllerHolder_1.ControllerHolder.FlowController.CountDownSkip(!1)
    }
    Tto() {
        var t, e = this.OpenParam;
        e && e.Position && e.ViewName && "BattleView" !== e.ViewName && (t = this.GetItem(4), 3 === e.Position ? t.SetUIParent(this.GetItem(6)) : 2 === e.Position ? t.SetUIParent(this.GetItem(7)) : t.SetUIParent(this.GetItem(5)), t.SetAnchorOffsetX(0))
    }
    Ito() {
        var t;
        Info_1.Info.IsInTouch() || (t = this.OpenParam) && t.TextWidth && this.GetText(2)?.SetWidth(t.TextWidth)
    }
    yto() {
        var t, e = this.OpenParam;
        e?.ViewName && ((t = UiManager_1.UiManager.GetViewByName(e.ViewName)) ? (t.AddChild(this), t.IsHideOrHiding && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotViewHud] 父界面已经隐藏，attach时子界面主动隐藏"), this.Hide())) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotViewHud] 父界面已经不在，子界面直接关闭", ["parent", e.ViewName]), this.CloseMe()))
    }
    Abn() {
        ModelManager_1.ModelManager.PlotModel.CurTalkItem && (this.geo.PauseSubtitle(), this.xOi) && this.xOi.Pause()
    }
    J2n() {
        ModelManager_1.ModelManager.PlotModel.CurTalkItem && (this._9_ ? (this.geo.ResumeSubtitle(ModelManager_1.ModelManager.PlotModel.CurTalkItem), this.xOi && this.xOi.Resume()) : this.Mto(ModelManager_1.ModelManager.PlotModel.CurTalkItem))
    }
    Pxm() {
        this.wxm && (this.geo.MuteTimeLimitedOption = !0, this.Atm())
    }
    Axm() {
        ModelManager_1.ModelManager.PlotModel.InOptions && (this.wxm ? (this.geo.MuteTimeLimitedOption = !1, this.oXi()) : this.Heo())
    }
    oXi() {
        ModelManager_1.ModelManager.PlotModel.TimeLimitedOptionTag = !0, ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag(), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(14, [12, 23]), this.Lxm(!0)
    }
    Atm() {
        ModelManager_1.ModelManager.PlotModel.TimeLimitedOptionTag = !1, ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag(), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(14), this.Lxm(!1)
    }
    Lxm(t) {
        t ? Info_1.Info.IsInGamepad() ? this.YCf || (ControllerHolder_1.ControllerHolder.InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.D级限时选项_1, this.Dxm), ControllerHolder_1.ControllerHolder.InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.D级限时选项_2, this.xxm), this.YCf = !0) : this.zCf || (ControllerHolder_1.ControllerHolder.InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.切换角色1, this.Dxm), ControllerHolder_1.ControllerHolder.InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.切换角色2, this.xxm), this.zCf = !0) : (this.YCf && (this.YCf = !1, ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.D级限时选项_1, this.Dxm), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.D级限时选项_2, this.xxm)), this.zCf && (this.zCf = !1, ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.切换角色1, this.Dxm), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.切换角色2, this.xxm)))
    }
    Uxm(e) {
        var t;
        this.geo?.Options && (t = this.geo.Options.find(t => t.OptionIndex === e)) && t.OptionClick()
    }
    SetEnableTranslucent(t) {
        t ? this.GetRootItem().SetAlpha(TRANSLUCENT_ALPHA) : this.GetRootItem().SetAlpha(1)
    }
    OnTick(t) {
        this.geo.OnTick(t)
    }
}
exports.PlotViewHud = PlotViewHud;
//# sourceMappingURL=PlotViewHud.js.map