"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityGamePlayPlotView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    ActivityGamePlayPlotById_1 = require("../../../Core/Define/ConfigQuery/ActivityGamePlayPlotById"),
    SpineBackgroundById_1 = require("../../../Core/Define/ConfigQuery/SpineBackgroundById"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    InputController_1 = require("../../Input/InputController"),
    InputEnums_1 = require("../../Input/InputEnums"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ScreenEffectSystem_1 = require("../../Render/Effect/ScreenEffectSystem/ScreenEffectSystem"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    TouchFingerManager_1 = require("../../Ui/TouchFinger/TouchFingerManager"),
    PlotController_1 = require("../Plot/PlotController"),
    PlotDefine_1 = require("../Plot/PlotDefine"),
    PlotChildView_1 = require("../Plot/PlotView/PlotChildView"),
    PlotSkipComponent_1 = require("../Plot/PlotView/PlotSkipComponent"),
    PlotTextLogic_1 = require("../Plot/PlotView/PlotTextLogic"),
    FADE_TIME = 1e3,
    ROTATE_RATE_X = .06,
    ROTATE_RATE_Y = .03,
    ZOOM_RATE = 1.2,
    DEFAULT_PATH = "/Game/Aki/UI/UIResources/Common/Image/T_CommonDefault_UI.T_CommonDefault_UI",
    CLICK_AUDIO_EVENT = "play_ui_ia_spl_plot_next";
class ActivityGamePlayPlotView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CaptionItem = void 0, this.CurOption = new Array, this.deo = void 0, this
            .seo = void 0, this.qZi = void 0, this.InteractController = void 0, this.aeo = void 0, this.heo = 0,
            this.leo = !1, this._eo = void 0, this.ueo = void 0, this.geo = void 0, this.Mbn = !1, this.Sbn = !
            1, this.veo = void 0, this.Meo = void 0, this.Eeo = void 0, this.Seo = void 0, this.yeo = void 0,
            this.Ieo = void 0, this.Teo = void 0, this.Leo = void 0, this.Deo = void 0, this.Reo = 0, this.Ueo =
            0, this.Aeo = !1, this.Peo = !1, this.Lrt = !0, this.xeo = !1, this.weo = void 0, this.Beo = !1,
            this.x8i = void 0, this.vya = void 0, this.K5a = t => {
                InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.LookUp, t)
            }, this.$5a = t => {
                InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.Turn, t)
            }, this.X5a = t => {
                0 !== t && (t = t * ZOOM_RATE, InputController_1.InputController.InputAxis(InputEnums_1
                    .EInputAxis.Zoom, -t))
            }, this.w8i = t => {
                ModelManager_1.ModelManager.PlotModel.CanControlView && (this.x8i = t.GetLocalPointInPlane())
            }, this.N8i = t => {
                ModelManager_1.ModelManager.PlotModel.CanControlView && (t = t.scrollAxisValue * ZOOM_RATE,
                    InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.Zoom, t))
            }, this.B8i = t => {
                var i;
                ModelManager_1.ModelManager.PlotModel.CanControlView && (1 < TouchFingerManager_1
                    .TouchFingerManager.GetTouchFingerCount() ? this.x8i = void 0 : (i = this.x8i, this
                        .x8i = t.GetLocalPointInPlane(), i && (t = (this.x8i.Y - i.Y) * ROTATE_RATE_Y, i = (
                                this.x8i.X - i.X) * ROTATE_RATE_X, InputController_1.InputController
                            .InputAxis(InputEnums_1.EInputAxis.Turn, i), InputController_1.InputController
                            .InputAxis(InputEnums_1.EInputAxis.LookUp, -t))))
            }, this.b8i = t => {
                ModelManager_1.ModelManager.PlotModel.CanControlView && (this.x8i = void 0)
            }, this.Neo = () => {
                this.ito(), this.Elg(), this.GetButton(0)
                    .RootUIComp.SetUIActive(!0), this.Beo = !0, this.GetSprite(7)
                    .SetUIActive(this.Beo)
            }, this.keo = t => {
                this.Feo(), this.leo = !1, this.vya?.Remove(), this.vya = void 0;
                var i = (t.CaptionParams?.StartTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND;
                let e = !1;
                "SystemOption" === t.Type && (e = t.OptionConfig.KeepPreTalkItem ?? !1), "LevelC" ===
                    ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel && i > TimerSystem_1.MIN_TIME ? (
                        e || this.gto(!1), this.ito(), this.vya = TimerSystem_1.TimerSystem.Delay(() => {
                            this.vya = void 0, this.geo.UpdatePlotSubtitle(t), "Option" === t.Type ||
                                "SystemOption" === t.Type ? this.Jeo() : this.Veo(t)
                        }, i)) : (this.geo.UpdatePlotSubtitle(t), "Option" === t.Type || "SystemOption" === t
                        .Type ? (e || this.gto(!1), this.ito(), this.Jeo()) : this.Veo(t))
            }, this.Heo = () => {
                this.geo.ShowOptions()
            }, this.Weo = (t, i) => {
                this.geo.HandlePortraitVisible(this.RootItem, t, i)
            }, this.Keo = t => {
                this.geo.IsInteraction = !0, this.InteractController = t, this.aeo = PlotController_1
                    .PlotController.GetTalkItemsOfFlow(this.InteractController.PreTalkConfigs), this.heo = -1,
                    this.aeo ? (ModelManager_1.ModelManager.PlotModel.FlowListName = this.InteractController
                        .PreTalkConfigs.FlowListName, this.Qeo()) : this.Xeo()
            }, this.CZi = () => {
                this.geo.IsInteraction ? this.$eo() : this.leo && (this.HasOptions ? (this.Yeo(!1), this
                .Jeo()) : 0 !== ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && this.$eo()
                    )
            }, this.OnBtnSubtitleSkipClick = t => {
                if (!t?.dragComponent || !ModelManager_1.ModelManager.PlotModel.CanControlView) {
                    if (this.geo.IsInteraction) {
                        if (!this.aeo || this.heo >= this.aeo.length) return
                    } else if (!ControllerHolder_1.ControllerHolder.FlowController.IsInShowTalk()) return;
                    this.leo ? void 0 !== this.geo.SubtitleAnimationTimer ? this.geo
                    .ForceSkipPlotContentAnim() : (this.Yeo(!1), this.Jeo(), AudioSystem_1.AudioSystem
                            .PostEvent(CLICK_AUDIO_EVENT)) : void 0 !== this.qZi && void 0 === this.geo
                        .SubtitleAnimationTimer && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26,
                            "当前字幕已显示完全，但等待时间未结束，无法点到下一句", ["TalkId", this.geo.CurrentContent.Id], ["WaitTime",
                                this.geo.CurrentContent.WaitTime
                            ], ["AnimationTime", this.geo.GetPlotContentAnimDuration()])
                }
            }, this.FQe = t => {
                "PlotReviewView" === t && AudioSystem_1.AudioSystem.PostEvent(PlotDefine_1
                    .PLOT_REVIEW_ENTER_AUDIO_EVENT)
            }, this.$Ge = t => {
                "PlotReviewView" === t && (AudioSystem_1.AudioSystem.PostEvent(PlotDefine_1
                    .PLOT_REVIEW_EXIT_AUDIO_EVENT), this.Lrt = !0, this.pha())
            }, this.Qzi = t => {
                this.RootItem.SetUIActive(!t)
            }, this.rAt = t => {
                !t || this.Lrt || (this.Lrt = !0, this.pha())
            }, this.eto = (t, i) => {
                0 !== i.TouchType || this.Lrt || (this.Lrt = !0, this.pha())
            }, this.tto = async (t, i, e, s) => {
                this.ito(), this.Aeo = t, this.weo = i, t ? i ? await this.FadeInBgPhoto(e, s) : await this
                    .FadeInBgPhotoMiddle(e, s) : (this.weo = !0, await this.FadeOutBgPhoto(), this.weo = !1,
                        await this.FadeOutBgPhotoMiddle(), s && s())
            }, this.oto = async (t, i) => {
                (this.Peo = t) ? await this.FadeInBgBlackScreen(i): await this.FadeOutBgBlackScreen(i)
            }, this.rto = () => {
                this.nto(), this.geo.ClearPlotContent()
            }, this.sto = t => {
                this.Reo < 0 && (this.Reo = 0), this.Reo > FADE_TIME && (this.Reo = FADE_TIME), this
                    .Aeo ? (this.Reo += t, this.weo ? 1 < this.ato() && (this.hto(), this.lto()) : 1 <
                        this._to() && (this.hto(), this.lto())) : (this.Reo -= t, this.weo ? this
                    .ato() <= 0 && (this.hto(), this.lto()) : this._to() <= 0 && (this.hto(), this
                        .lto()))
            }, this.t2e = () => {
                ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("UI点击跳过(PlotView)")
            }, this.zeo = () => {}, this.cCa = () => {}, this.lto = () => {
                this.weo ? this.Aeo && this.Teo ? (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "BlackScreen", 45, "Plot图片FadeIn结束"), this.xeo && (this.veo.SetTexture(this
                            .Meo.GetTexture()), this.Meo.SetAlpha(0)), this.Teo.SetResult(!0), this
                        .Teo = void 0, this.xeo = !0) : !this.Aeo && this.Ieo && (Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("BlackScreen", 45, "Plot图片FadeOut结束"), this.Ieo
                        .SetResult(!0), this.Ieo = void 0, this.SetTextureByPath(DEFAULT_PATH, this
                        .veo), this.xeo = !1, PlotController_1.PlotController.ResetViewControl()) : this
                    .Aeo && this.Teo ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45,
                            "Plot Middle图片FadeIn结束"), this.xeo, this.Teo.SetResult(!0), this.Teo =
                        void 0, this.xeo = !0) : !this.Aeo && this.Ieo && (Log_1.Log.CheckInfo() &&
                        Log_1.Log.Info("BlackScreen", 45, "Plot Middle图片FadeOut结束"), this.Seo
                        ?.SetUIActive(!1), this.Ieo.SetResult(!0), this.Ieo = void 0, this
                        .SetTextureByPath(DEFAULT_PATH, this.Eeo), this.xeo = !1, PlotController_1
                        .PlotController.ResetViewControl()), this.Leo && this.Leo()
            }, this.uto = t => {
                this.Ueo < 0 && (this.Ueo = 0), this.Ueo > FADE_TIME && (this.Ueo = FADE_TIME), this
                    .Peo ? (this.Ueo += t, 1 < this.cto() && (this.mto(), this.dto())) : (this.Ueo -= t,
                        this.cto() < 0 && (this.mto(), this.dto()))
            }, this.dto = () => {
                this.Peo && this.Teo ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45,
                        "Plot黑幕FadeIn结束"), this.Teo.SetResult(!0), this.Teo = void 0) : !this.Peo &&
                    this.Ieo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45,
                        "Plot黑幕FadeOut结束"), this.Ieo.SetResult(!0), this.Ieo = void 0), this.Deo && this
                    .Deo()
            }, this.fUl = void 0, this.UQl = ""
    }
    get Options() {
        return this.geo?.Options
    }
    get CurrentSubtitle() {
        return this.geo.CurrentContent
    }
    get HasOptions() {
        return !(!this.CurrentSubtitle || !this.CurrentSubtitle.Options) && 0 !== this.CurrentSubtitle.Options
            .length
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UILayoutBase],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UISprite],
            [16, UE.UITexture],
            [17, UE.UITexture],
            [18, UE.UIItem],
            [19, UE.UITexture],
            [20, UE.UISprite],
            [21, UE.UIScrollViewComponent],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UIItem],
            [27, UE.UISliderComponent],
            [28, UE.UIItem]
        ]
    }
    OnStart() {
        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(28));
        var t = this.CaptionItem.GetCloseBtn(),
            i = ModelManager_1.ModelManager.PlotModel.PlotConfig,
            i = (i.ActivityGamePlayPlotConfig && ActivityGamePlayPlotById_1.configActivityGamePlayPlotById
                .GetConfig(i.ActivityGamePlayPlotConfig)
                .NeedClose && (this.deo = new PlotSkipComponent_1.PlotSkipComponent(t, this.t2e, this.zeo,
                    void 0, this.cCa)), this.GetScrollView(21));
        i?.SetCanScroll(!1), i?.SetRayCastTargetForScrollView(!1), this.geo = new PlotTextLogic_1
            .PlotTextCommonLogic(this.GetItem(1), this.GetText(2), this.GetText(12), this.GetText(3), this
                .GetItem(9), i, this, this.GetLayoutBase(5), this.GetItem(4), this.GetSlider(27), this
                .UiViewSequence, this.GetItem(26), this.GetItem(22)), this.geo.SetPlotContentAnimFinishCallback(
                this.CZi), this._eo = this.GetItem(13), this.Yeo(!1), this.Cto(!1), this.Neo(), this
            .AddScreenEffectPlotRoot(), this.Reo = 0, this.Ueo = 0, this.veo = this.GetTexture(16), this.veo &&
            this.veo.SetAlpha(0), this.Meo = this.GetTexture(17), this.Meo && this.Meo.SetAlpha(0), this.Eeo =
            this.GetTexture(19), this.Eeo && this.Eeo.SetAlpha(0), this.Seo = this.GetSprite(20), this.Seo &&
            this.Seo.SetUIActive(!1), this.yeo = this.GetSprite(15), this.yeo && this.yeo.SetAlpha(0), this
            .Lrt = !0
    }
    gto(t) {
        t !== this.Beo && (this.Beo = t, this.PlaySequence(t ? "PlotStart" : "PlotClose"))
    }
    async OnPlayingStartSequenceAsync() {
        this.OpenParam?.DisableAnim || await this.PlaySequenceAsync("Start01", !0)
    }
    async OnPlayingCloseSequenceAsync() {
        await this.geo.DestroyPortraitItem(), this.OpenParam?.DisableAnim || await this.PlaySequenceAsync(
            "Close01", !0)
    }
    OnAfterShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange, this.Info.Name, !0)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange, this.Info.Name, !1),
            ModelManager_1.ModelManager.PlotModel.OptionEnable = !0, this.SetTextureByPath(DEFAULT_PATH, this
                .veo), this.SetTextureByPath(DEFAULT_PATH, this.Meo), this.SetTextureByPath(DEFAULT_PATH, this
                .Eeo), this.xeo = !1, this.Reo = 0, this.Ueo = 0, this.hto(), this.mto(), this.geo
            .OnBeforeHide(), this.nto(), this.vya?.Remove(), this.vya = void 0, this.GetItem(26)
            .SetUIActive(!1), this.CloseChildView()
    }
    OnBeforeDestroy() {
        this.geo.Clear(), this.RemoveScreenEffectPlotRoot(), this.InteractController = void 0, this.Ieo =
            void 0, this.Teo = void 0, this.deo?.OnClear(), this.deo = void 0
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotConfigChanged, this.Neo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.UpdatePlotSubtitle, this.keo), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.ShowPlotSubtitleOptions, this.Heo), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.UpdatePortraitVisible, this.Weo), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.ClearPlotSubtitle, this.rto), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TriggerPlotInteraction, this.Keo), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.HidePlotUi, this.Qzi), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnInputAnyKey, this.rAt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .PlotViewBgFadePhoto, this.tto), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .PlotViewBgFadeBlackScreen, this.oto), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .NavigationTriggerPlotForward, this.K5a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .NavigationTriggerPlotRight, this.$5a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .NavigationTriggerPlotZoom, this.X5a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OpenView, this.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this
                .$Ge), this.deo?.AddEventListener(), InputDistributeController_1.InputDistributeController
            .BindTouch(InputMappingsDefine_1.touchIdMappings.Touch1, this.eto);
        var t = this.GetButton(0)
            .RootUIComp.GetOwner()
            .GetComponentByClass(UE.UIDraggableComponent.StaticClass()),
            t = (t && (t.OnPointerBeginDragCallBack.Bind(this.w8i), t.OnPointerDragCallBack.Bind(this.B8i), t
                .OnPointerEndDragCallBack.Bind(this.b8i), t.OnPointerUpCallBack.Bind(this
                    .OnBtnSubtitleSkipClick), t.OnPointerScrollCallBack.Bind(this.N8i)), this.GetItem(1));
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlink(this.GetText(3), 0,
            1, 3, t)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotConfigChanged, this.Neo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.UpdatePlotSubtitle, this.keo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ShowPlotSubtitleOptions, this.Heo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.UpdatePortraitVisible, this.Weo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ClearPlotSubtitle, this.rto), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.TriggerPlotInteraction, this.Keo), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.HidePlotUi, this.Qzi), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnInputAnyKey, this.rAt), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.PlotViewBgFadePhoto, this.tto), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.PlotViewBgFadeBlackScreen, this.oto), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.NavigationTriggerPlotForward, this.K5a), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.NavigationTriggerPlotRight, this.$5a), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.NavigationTriggerPlotZoom, this.X5a), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CloseView, this.$Ge), this.deo?.RemoveEventListener(), InputDistributeController_1
            .InputDistributeController.UnBindTouch(InputMappingsDefine_1.touchIdMappings.Touch1, this.eto);
        var t = this.GetButton(0)
            .RootUIComp.GetOwner()
            .GetComponentByClass(UE.UIDraggableComponent.StaticClass());
        t && (t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t
                .OnPointerEndDragCallBack.Unbind(), t.OnPointerUpCallBack.Unbind(), t.OnPointerScrollCallBack
                .Unbind()), ControllerHolder_1.ControllerHolder.TermExplanationController
            .UnRegisterTextHyperlink(this.GetText(3))
    }
    OnTick(t) {
        this.Sbn && this.sto(t), this.Mbn && this.uto(t), this.geo.OnTick(t)
    }
    SimulateClickSubtitle() {
        Info_1.Info.IsBuildShipping || this.OnBtnSubtitleSkipClick()
    }
    SimulateClickOption() {
        if (!Info_1.Info.IsBuildShipping)
            for (let t = this.Options.length - 1; 0 <= t; --t) {
                var i = this.Options[t];
                i.CheckToggleGray() || i.OptionClick(!0)
            }
    }
    Elg() {
        var t = ModelManager_1.ModelManager.PlotModel.PlotConfig;
        if (t.ActivityGamePlayPlotConfig) {
            const i = ActivityGamePlayPlotById_1.configActivityGamePlayPlotById.GetConfig(t
                .ActivityGamePlayPlotConfig);
            this.CaptionItem.SetTitleByTextIdAndArgNew(i.Name), this.CaptionItem.SetTitleIcon(i.Icon), this
                .CaptionItem.SetHelpBtnActive(0 !== i.HelpId), 0 !== i.HelpId && this.CaptionItem
                .SetHelpCallBack(() => {
                    ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(i.HelpId)
                }), this.CaptionItem.SetCloseBtnActive(i.NeedClose)
        }
    }
    ito() {
        this.geo.ClearOptions()
    }
    pha() {
        this.GetItem(23)
            ?.SetUIActive(!0), this.GetItem(24)
            ?.SetUIActive(!0)
    }
    Veo(i) {
        if (this.ito(), this.gto(!0), this.geo.IsInteraction || !ModelManager_1.ModelManager.PlotModel
            .PlotConfig.CanInteractive) this.Yeo(!0), this.Cto(!1), this.leo = !0;
        else {
            let t = i.WaitTime;
            void 0 === t && (t = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.JumpWaitTime, i
                .WaitTime = t), t < ModelManager_1.ModelManager.PlotModel.PlotTemplate.MinWaitingTime && (
                t = ModelManager_1.ModelManager.PlotModel.PlotTemplate.MinWaitingTime, i.WaitTime = t), (t =
                TimeUtil_1.TimeUtil.SetTimeMillisecond(t)) < TimerSystem_1.MIN_TIME ? (this.Yeo(!0), this
                .Cto(!1), this.leo = !0) : (this.Yeo(!1), this.Cto(!0), this.qZi = TimerSystem_1.TimerSystem
                .Delay(t => {
                    if (this.Cto(!1), this.qZi = void 0, this.leo = !0, !this.geo.IsTextAnimPlaying) {
                        if (this.HasOptions) return void this.Jeo();
                        0 !== ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && this
                            .$eo()
                    }
                    this.Yeo(!0)
                }, t))
        }
    }
    $eo() {
        this.Feo();
        let t = 1;
        this.geo.IsInteraction ? t = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig
            .EndWaitTimeInteraction : "LevelC" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel &&
            (t = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EndWaitTimeLevelC), t < ModelManager_1
            .ModelManager.PlotModel.PlotTemplate.MinWaitingTime && (t = ModelManager_1.ModelManager.PlotModel
                .PlotTemplate.MinWaitingTime), t *= CommonDefine_1.MILLIONSECOND_PER_SECOND, this.seo =
            TimerSystem_1.TimerSystem.Delay(() => {
                this.Yeo(!1), this.Jeo()
            }, this.geo.PlayDelayTime <= t ? t : this.geo.PlayDelayTime)
    }
    Jeo() {
        this.leo = !1, this.Feo(), this.geo.IsInteraction ? this.Qeo() : ControllerHolder_1.ControllerHolder
            .FlowController.FlowShowTalk.SubmitSubtitle(this.geo.CurrentContent)
    }
    Xeo() {
        this.geo.InitInteractOptions()
    }
    Qeo() {
        var t;
        this.heo++, this.heo < this.aeo.length ? (this.geo.ClearPlotContent(), t = this.aeo[this.heo], this.geo
            .PlaySubtitle(t), this.Veo(t)) : this.heo === this.aeo.length && this.Xeo()
    }
    Yeo(t) {
        ModelManager_1.ModelManager.PlotModel.CanClick = t, this._eo?.SetUIActive(t), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.NavigationRefreshPlotNextPage, t)
    }
    Cto(t) {
        this.GetItem(14)
            .SetUIActive(t)
    }
    Feo() {
        TimerSystem_1.TimerSystem.Has(this.seo) && TimerSystem_1.TimerSystem.Remove(this.seo), this.seo = void 0
    }
    RemoveWaitSkipTimer() {
        TimerSystem_1.TimerSystem.Has(this.qZi) && TimerSystem_1.TimerSystem.Remove(this.qZi), this.qZi = void 0
    }
    nto() {
        this.RemoveWaitSkipTimer(), this.Feo(), this.ito(), this.GetItem(1)
            .SetUIActive(!1), this.GetText(2)
            .SetUIActive(!1), this.GetText(12)
            .SetUIActive(!1), this.GetItem(9)
            .SetUIActive(!1)
    }
    AddScreenEffectPlotRoot() {
        var t = (0, puerts_1.$ref)(void 0),
            i = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance();
        i?.IsValid() && (i.GetScreenEffectPlotRoot(t), this.ueo = (0, puerts_1.$unref)(t), i = this.GetItem(11),
                this.ueo?.IsValid()) && (this.ueo.K2_AttachRootComponentTo(i), Log_1.Log.CheckDebug()) && Log_1
            .Log.Debug("Plot", 45, "PlotView::AddScreenEffectPlotRoot")
    }
    RemoveScreenEffectPlotRoot() {
        this.ueo?.IsValid() && (this.ueo.K2_DetachFromActor(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
            "Plot", 45, "PlotView::RemoveScreenEffectPlotRoot"), this.ueo = void 0
    }
    fto() {
        this.Sbn = !0
    }
    hto() {
        this.Sbn = !1
    }
    ato() {
        var t = MathUtils_1.MathUtils.GetRangePct(0, FADE_TIME, this.Reo);
        if (this.xeo && this.Aeo) this.Meo.SetAlpha(t);
        else {
            if (!this.Aeo && this.veo.GetAlpha() <= 0) return 0;
            this.veo.SetAlpha(t)
        }
        return t
    }
    _to() {
        var t = MathUtils_1.MathUtils.GetRangePct(0, FADE_TIME, this.Reo);
        return !this.Aeo && this.Eeo.GetAlpha() <= 0 ? 0 : (this.Eeo.SetAlpha(t), t)
    }
    async FadeInBgPhoto(t, i) {
        this.Teo = new CustomPromise_1.CustomPromise, this.Aeo = !0, this.Reo = 0, this.xeo ? t ? this
            .SetTextureByPath(t, this.Meo, void 0, () => {
                this.Leo = i, this.fto()
            }) : this.SetTextureByPath(DEFAULT_PATH, this.Meo, void 0, () => {
                this.Leo = i, this.fto()
            }) : t ? this.SetTextureByPath(t, this.veo, void 0, () => {
                this.Leo = i, this.fto()
            }) : this.SetTextureByPath(DEFAULT_PATH, this.veo, void 0, () => {
                this.Leo = i, this.fto()
            }), await this.Teo.Promise
    }
    async FadeOutBgPhoto(t) {
        this.Reo = FADE_TIME, this.Leo = t, this.Ieo = new CustomPromise_1.CustomPromise, this.fto(), await this
            .Ieo.Promise
    }
    async FadeInBgPhotoMiddle(t, i) {
        this.Teo = new CustomPromise_1.CustomPromise, this.Aeo = !0, this.Reo = 0, t ? this.SetTextureByPath(t,
            this.Eeo, void 0, () => {
                this.Seo?.SetUIActive(!0), this.Leo = i, this.fto()
            }) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("BlackScreen", 45, "PlotView设置图片,但未找到Path"), this
            .SetTextureByPath(DEFAULT_PATH, this.Eeo, void 0, () => {
                this.Leo = i, this.fto()
            })), await this.Teo.Promise
    }
    async FadeOutBgPhotoMiddle(t) {
        this.Reo = FADE_TIME, this.Leo = t, this.Ieo = new CustomPromise_1.CustomPromise, this.fto(), await this
            .Ieo.Promise
    }
    pto() {
        this.Mbn = !0
    }
    mto() {
        this.Mbn = !1
    }
    cto() {
        var t = MathUtils_1.MathUtils.GetRangePct(0, FADE_TIME, this.Ueo);
        return this.yeo.SetAlpha(t), t
    }
    async FadeInBgBlackScreen(t) {
        this.Teo = new CustomPromise_1.CustomPromise, Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45,
            "FadeInBgBlackScreen黑幕进入"), this.Deo = t, this.pto(), await this.Teo.Promise
    }
    async FadeOutBgBlackScreen(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45, "FadeInBgBlackScreen黑幕退出"), this.Deo = t,
            this.Ieo = new CustomPromise_1.CustomPromise, this.pto(), await this.Ieo.Promise
    }
    async OpenChildView(t, i) {
        t = SpineBackgroundById_1.configSpineBackgroundById.GetConfig(t);
        let e = void 0,
            s = void 0;
        if (s = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? (e = StringUtils_1
                .StringUtils.IsEmpty(t.UiPrefabIdMaleVariant) ? t.UiPrefabId : t.UiPrefabIdMaleVariant,
                StringUtils_1.StringUtils.IsEmpty(t.AnimationNameMaleVariant) ? t.AnimationName : t
                .AnimationNameMaleVariant) : (e = t.UiPrefabId, t.AnimationName), this.fUl) {
            if (this.UQl === e) return void this.fUl.PlaySpineAnimation(s, i);
            await this.fUl.CloseAsync(), this.fUl = void 0
        }
        t = this.GetItem(25);
        this.fUl = new PlotChildView_1.PlotChildView, this.UQl = e, await this.fUl.OpenAsync(t, e, s, i)
    }
    async CloseChildView() {
        this.fUl && (await this.fUl.CloseAsync(), this.fUl = void 0, this.UQl = "")
    }
}
exports.ActivityGamePlayPlotView = ActivityGamePlayPlotView;
//# sourceMappingURL=ActivityGamePlayPlotView.js.map
