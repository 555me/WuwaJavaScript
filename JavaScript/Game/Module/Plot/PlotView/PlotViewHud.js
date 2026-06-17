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
    UiAssistant_1 = require("../Sequence/Assistant/UiAssistant"),
    SequenceController_1 = require("../Sequence/SequenceController"),
    EntitySequenceView_1 = require("./EntitySequenceView"),
    PlotTextLogic_1 = require("./PlotTextLogic"),
    TRANSLUCENT_ALPHA = .6,
    CONTROL_ENTITY_OPTION_PAUSE = "ControlEntityHudOption";
class PlotViewHud extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.geo = void 0, this.xOi = void 0, this._9_ = !1, this.wxm = !1, this.vto = !1,
            this.ZCf = !1, this.epf = !1, this.Jl0 = !1, this.Zl0 = -1, this.e10 = !0, this.t10 = void 0, this
            .dev = 0, this.CZi = () => {
                this.i10() || this.$eo()
            }, this.Jeo = () => {
                this.Feo(), this._9_ = !1, this.i10() || ControllerHolder_1.ControllerHolder.FlowController
                    .FlowShowTalk.SubmitSubtitle(this.geo.CurrentContent)
            }, this.lqt = () => {
                (this.ZCf || this.epf) && (this.Lxm(!1), this.Lxm(!0)), this.t10?.RefreshActionBinding(), this
                    .mev()
            }, this.Heo = () => {
                this.wxm = !0, this.geo.ShowOptions(), this.oXi()
            }, this.Mto = t => {
                this.vto || (this._9_ = !0, this.ito(), this.geo.UpdatePlotSubtitle(t))
            }, this.r10 = t => {
                this.i10() && (t = t.Subtitles) && (this.o10(!0), this.Zl0 = t.Id, this.Mto(t))
            }, this.Weo = (t, e) => {
                this.geo.HandlePortraitVisible(this.RootItem, t, e)
            }, this.rto = () => {
                this._9_ = !1, this.geo.ClearPlotContent(), this.ito(), this.Feo(), this.n10(), this.Zl0 = -1
            }, this.Ovo = (t, e) => {
                var i;
                this.i10() && ((i = this.CurrentSubtitle)
                    ?.Id ?? this.Zl0) === t && (!e && (t = i ?? ModelManager_1.ModelManager.PlotModel
                    .CurTalkItem) && this.s10(t) ? (this.a10(), this.h10(), this.Heo()) : (this.rto(),
                    this.o10(!1)))
            }, this.l10 = t => {
                this.i10() && (this.rto(), this.o10(!1))
            }, this.Hvo = () => {
                this.i10() && (this.rto(), this.o10(!1))
            }, this.Eto = (t = !1, e = !0) => {
                this.vto === t || !t && this.IsHideOrHiding || ((this.vto = t) ? (e && this.SetUiActive(!1),
                    this.Abn(), this.Pxm(), ControllerHolder_1.ControllerHolder.FlowController
                    .CountDownSkip(!0)) : (e && this.SetUiActive(!0), this.J2n(), this.Axm(),
                    ControllerHolder_1.ControllerHolder.FlowController.CountDownSkip(!1)))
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
        t?.SetCanScroll(!1), t?.SetRayCastTargetForScrollView(!1), this.geo = new PlotTextLogic_1
            .PlotTextCommonLogic(this.GetItem(4), this.GetText(0), this.GetText(1), this.GetText(2), this
                .GetItem(3), t, this, this.GetLayoutBase(10), this.GetItem(11), this.GetSlider(12), this
                .UiViewSequence, void 0, void 0), this.geo.SetPlotContentAnimFinishCallback(this.CZi), this
            .Tto(), this.Ito(), this.vto = !1
    }
    async OnBeforeStartAsync() {
        this.i10() && await this.gev()
    }
    async gev() {
        var t, e = ++this.dev,
            i = await this.fev();
        i && e === this.dev && !this.IsDestroyOrDestroying && (t = new EntitySequenceView_1.EntitySequenceView,
            await (this.t10 = t)
            .OpenAsync(i), UiManager_1.UiManager.GetViewByName("BattleView")
            .AddChild(t), e !== this.dev || this.IsDestroyOrDestroying) && (this.t10 === t && (this.t10 =
            void 0), t.CloseAsync())
    }
    async fev() {
        var t = UiManager_1.UiManager.GetViewByName("BattleView");
        if (t) return (t = await t.GetTopPanelEntitySequenceButtonRootAsync()) || Log_1.Log.CheckError() &&
            Log_1.Log.Error("Plot", 26, "实体剧情加速按钮挂载失败，BattleView顶部挂点不存在", ["IsInTouch", Info_1.Info
                .IsInTouch()
            ], ["IsInGamepad", Info_1.Info.IsInGamepad()]), t;
        Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 26, "实体剧情加速按钮挂载失败，BattleView不存在")
    }
    $eo() {
        var t;
        this.i10() || (this.Feo(), t = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig
            .EndWaitTimeLevelD * CommonDefine_1.MILLIONSECOND_PER_SECOND, this.xOi = TimerSystem_1
            .GameplayTimerSystem.Delay(this.Jeo, this.geo.PlayDelayTime <= t ? t : this.geo.PlayDelayTime))
    }
    Feo() {
        TimerSystem_1.GameplayTimerSystem.Has(this.xOi) && TimerSystem_1.GameplayTimerSystem.Remove(this.xOi),
            this.xOi = void 0
    }
    async OnPlayingCloseSequenceAsync() {
        await this.geo.DestroyPortraitItem()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UpdatePlotSubtitle, this.Mto), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.UpdatePortraitVisible, this.Weo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.ClearPlotSubtitle, this.rto), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.HangPlotViewHud, this.Eto), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.UpdatePlotUiParam, this.Sto), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.ShowPlotSubtitleOptions, this.Heo), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.InputControllerChange, this.lqt), SequenceController_1
            .SequenceController.Event.Add(UiAssistant_1.ESequenceEventName.UpdateSeqSubtitle, this.r10),
            SequenceController_1.SequenceController.Event.Add(UiAssistant_1.ESequenceEventName
                .HandlePlotOptionSelected, this.l10), SequenceController_1.SequenceController.Event.Add(
                UiAssistant_1.ESequenceEventName.HandleSeqSubtitleEnd, this.Ovo), SequenceController_1
            .SequenceController.Event.Add(UiAssistant_1.ESequenceEventName.HandleSubSequenceStop, this.Hvo)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UpdatePlotSubtitle, this.Mto), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.UpdatePortraitVisible, this.Weo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ClearPlotSubtitle, this.rto), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.HangPlotViewHud, this.Eto), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.UpdatePlotUiParam, this.Sto), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.ShowPlotSubtitleOptions, this.Heo), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.InputControllerChange, this.lqt), SequenceController_1
            .SequenceController.Event.Remove(UiAssistant_1.ESequenceEventName.UpdateSeqSubtitle, this.r10),
            SequenceController_1.SequenceController.Event.Remove(UiAssistant_1.ESequenceEventName
                .HandlePlotOptionSelected, this.l10), SequenceController_1.SequenceController.Event.Remove(
                UiAssistant_1.ESequenceEventName.HandleSeqSubtitleEnd, this.Ovo), SequenceController_1
            .SequenceController.Event.Remove(UiAssistant_1.ESequenceEventName.HandleSubSequenceStop, this.Hvo)
    }
    async mev() {
        var t, e;
        this.t10 && (t = ++this.dev, e = await this.fev()) && t === this.dev && this.t10 && this.t10
            .SetParentUiItem(e)
    }
    ito() {
        this.wxm = !1, this.geo.ClearOptions(), this.Atm()
    }
    a10() {
        this._9_ = !1, this.geo.ClearPlotContent(!0), this.Feo(), this.Zl0 = -1
    }
    OnAfterPlayStartSequence() {
        this.yto()
    }
    OnAfterShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange, this.Info.Name, !0), this.Eto(
            ModelManager_1.ModelManager.PlotModel?.HangViewHud, !1), this.SetEnableTranslucent(
            ModelManager_1.ModelManager.PlotModel.TranslucentHud), this.e10 = !0
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange, this.Info.Name, !1), this.Eto(!
            0, !1), this.e10 = !1
    }
    OnBeforeDestroy() {
        this.dev++, this.geo.Clear(), ControllerHolder_1.ControllerHolder.FlowController.CountDownSkip(!1), this
            .n10(), this.e10 = !1, this.t10 && (this.t10.CloseAsync(), this.t10 = void 0)
    }
    i10() {
        return "ControlEntity" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel
    }
    s10(t) {
        return "SystemOption" === t.Type || 0 < (t.Options?.length ?? 0)
    }
    h10() {
        this.Jl0 || (this.Jl0 = !0, SequenceController_1.SequenceController.PauseSequence(
            CONTROL_ENTITY_OPTION_PAUSE))
    }
    n10() {
        this.Jl0 && (this.Jl0 = !1, SequenceController_1.SequenceController.ResumeSequence(
            CONTROL_ENTITY_OPTION_PAUSE))
    }
    o10(t) {
        this.i10() && this.e10 !== t && (this.e10 = t, this.SetUiActive(t), t) && (this.GetText(2)
            ?.SetUIActive(!1), this.GetText(0)
            ?.SetUIActive(!1), this.GetText(1)
            ?.SetUIActive(!1), this.GetItem(3)
            ?.SetUIActive(!1))
    }
    Tto() {
        var t, e = this.OpenParam;
        e && e.Position && e.ViewName && "BattleView" !== e.ViewName && (t = this.GetItem(4), 3 === e.Position ?
            t.SetUIParent(this.GetItem(6)) : 2 === e.Position ? t.SetUIParent(this.GetItem(7)) : t
            .SetUIParent(this.GetItem(5)), t.SetAnchorOffsetX(0))
    }
    Ito() {
        var t;
        Info_1.Info.IsInTouch() || (t = this.OpenParam) && t.TextWidth && this.GetText(2)
            ?.SetWidth(t.TextWidth)
    }
    yto() {
        var t, e = this.OpenParam;
        e?.ViewName && ((t = UiManager_1.UiManager.GetViewByName(e.ViewName)) ? (t.AddChild(this), t
            .IsHideOrHiding && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
                "[PlotViewHud] 父界面已经隐藏，attach时子界面主动隐藏"), this.Hide())) : (Log_1.Log.CheckWarn() && Log_1
            .Log.Warn("Plot", 26, "[PlotViewHud] 父界面已经不在，子界面直接关闭", ["parent", e.ViewName]), this
            .CloseMe()))
    }
    Abn() {
        ModelManager_1.ModelManager.PlotModel.CurTalkItem && (this.geo.PauseSubtitle(), this.xOi) && this.xOi
            .Pause()
    }
    J2n() {
        ModelManager_1.ModelManager.PlotModel.CurTalkItem && (this._9_ ? (this.geo.ResumeSubtitle(ModelManager_1
            .ModelManager.PlotModel.CurTalkItem), this.xOi && this.xOi.Resume()) : this.Mto(
            ModelManager_1.ModelManager.PlotModel.CurTalkItem))
    }
    Pxm() {
        this.wxm && (this.geo.MuteTimeLimitedOption = !0, this.Atm())
    }
    Axm() {
        ModelManager_1.ModelManager.PlotModel.InOptions && (this.wxm ? (this.geo.MuteTimeLimitedOption = !1,
            this.oXi()) : this.Heo())
    }
    oXi() {
        ModelManager_1.ModelManager.PlotModel.TimeLimitedOptionTag || (ModelManager_1.ModelManager.PlotModel
            .TimeLimitedOptionTag = !0, ControllerHolder_1.ControllerHolder.InputDistributeController
            .RefreshInputTag(), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(16, [
                12, 24
            ]), this.Lxm(!0))
    }
    Atm() {
        ModelManager_1.ModelManager.PlotModel.TimeLimitedOptionTag && (ModelManager_1.ModelManager.PlotModel
            .TimeLimitedOptionTag = !1, ControllerHolder_1.ControllerHolder.InputDistributeController
            .RefreshInputTag(), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(16),
            this.Lxm(!1))
    }
    Lxm(t) {
        t ? Info_1.Info.IsInGamepad() ? this.ZCf || (ControllerHolder_1.ControllerHolder
                .InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.D级限时选项_1,
                    this.Dxm), ControllerHolder_1.ControllerHolder.InputDistributeController
                .BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.D级限时选项_2, this.xxm), this.ZCf = !0
                ) : this.epf || (ControllerHolder_1.ControllerHolder.InputDistributeController
                .BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.切换角色1, this.Dxm), ControllerHolder_1
                .ControllerHolder.InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1
                    .actionMappings.切换角色2, this.xxm), this.epf = !0) : (this.ZCf && (this.ZCf = !1,
                ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindActionIgnoreLimit(
                    InputMappingsDefine_1.actionMappings.D级限时选项_1, this.Dxm), ControllerHolder_1
                .ControllerHolder.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1
                    .actionMappings.D级限时选项_2, this.xxm)), this.epf && (this.epf = !1, ControllerHolder_1
                .ControllerHolder.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1
                    .actionMappings.切换角色1, this.Dxm), ControllerHolder_1.ControllerHolder
                .InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings
                    .切换角色2, this.xxm)))
    }
    Uxm(e) {
        var t;
        this.geo?.Options && (t = this.geo.Options.find(t => t.OptionIndex === e)) && t.OptionClick()
    }
    SetEnableTranslucent(t) {
        t ? this.GetRootItem()
            .SetAlpha(TRANSLUCENT_ALPHA) : this.GetRootItem()
            .SetAlpha(1)
    }
    OnTick(t) {
        this.geo.OnTick(t)
    }
}
exports.PlotViewHud = PlotViewHud;
//# sourceMappingURL=PlotViewHud.js.map
