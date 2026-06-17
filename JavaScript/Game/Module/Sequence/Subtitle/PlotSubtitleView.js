"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotSubtitleView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioController_1 = require("../../../../Core/Audio/AudioController"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    Queue_1 = require("../../../../Core/Container/Queue"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    ExternalSourceSettingById_1 = require("../../../../Core/Define/ConfigQuery/ExternalSourceSettingById"),
    PlotAudioById_1 = require("../../../../Core/Define/ConfigQuery/PlotAudioById"),
    SpeakerById_1 = require("../../../../Core/Define/ConfigQuery/SpeakerById"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    IAction_1 = require("../../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../Common/PublicUtil"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ScreenEffectSystem_1 = require("../../../Render/Effect/ScreenEffectSystem/ScreenEffectSystem"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    InputManager_1 = require("../../../Ui/Input/InputManager"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../../Ui/UiManager"),
    PlotAudioModel_1 = require("../../Plot/PlotAudioModel"),
    PlotDefine_1 = require("../../Plot/PlotDefine"),
    PlotChildView_1 = require("../../Plot/PlotView/PlotChildView"),
    PlotAutoSelectOptionComponent_1 = require("../../Plot/PlotView/PlotComponent/PlotAutoSelectOptionComponent"),
    PlotOptionItem_1 = require("../../Plot/PlotView/PlotOptionItem"),
    PlotReviewComponent_1 = require("../../Plot/PlotView/PlotReviewComponent"),
    PlotSkipComponent_1 = require("../../Plot/PlotView/PlotSkipComponent"),
    PlotTextLogic_1 = require("../../Plot/PlotView/PlotTextLogic"),
    UiAssistant_1 = require("../../Plot/Sequence/Assistant/UiAssistant"),
    SequenceController_1 = require("../../Plot/Sequence/SequenceController"),
    SequenceDefine_1 = require("../../Plot/Sequence/SequenceDefine"),
    UiNavigationNewController_1 = require("../../UiNavigation/New/UiNavigationNewController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    AUDIO_FADE_TIME = 500,
    TIME_SKIP_SEQ = 100,
    CLICK_AUDIO_EVENT = "play_ui_ia_spl_plot_next",
    FADE_TIME = 200,
    DEFAULT_PATH = "/Game/Aki/UI/UIResources/Common/Image/T_CommonDefault_UI.T_CommonDefault_UI",
    OPTIONHEIGHT_OFFSET = 265,
    DEFAULT_AUTO_SCROLL_DELAY_CHAR_NUM = 25,
    PAUSE_REASON_SUBTITLE = "Subtitle",
    TIPS = "TermClickTip",
    PLOT_AUTO_HIDE_MOUSE_DELAY = 3e3;
class SpineQueueInfo {
    constructor() {
        this.Name = void 0, this.NeedLoop = void 0, this.Freeze = !1, this.MixDuration = 0
    }
}
class SubtitleInfo {
    constructor() {
        this.Cvo = new SequenceDefine_1.PlotSubtitleConfig, this.HasOption = !1, this.ShowAllText = !1, this
            .ShowOption = !1, this.Skip = !1, this.EnableSkipTime = 0, this.NeedDelay = !1, this.StartFinish = !1
    }
    get CurrentConfig() {
        return this.Cvo.Subtitles
    }
    get CurrentDelayTime() {
        return this.Cvo.AudioDelay
    }
    get CurrentAutoPlayDelayTime() {
        return this.Cvo.AutoPlayDelay
    }
    get CurrentAudioTransitionDuration() {
        return this.Cvo.AudioTransitionDuration
    }
    HasSubtitle() {
        return void 0 !== this.Cvo.Subtitles
    }
    SetCurrentSubtitle(t) {
        this.Cvo.CopyFrom(t), this.Hio()
    }
    Hio() {
        this.HasSubtitle() && (this.HasOption = 0 < (this.CurrentConfig.Options?.length ?? 0) || "SystemOption" ===
            this.CurrentConfig.Type, this.ShowAllText = !1, this.ShowOption = !1, this.EnableSkipTime =
            TimeUtil_1.TimeUtil.GetServerTimeStamp() + this.Cvo.GuardTime, this.NeedDelay = 0 < this.Cvo
            .AutoPlayDelay, this.StartFinish = !1)
    }
    Clear() {
        this.Cvo.Clear(), this.HasOption = !1, this.ShowAllText = !1, this.ShowOption = !1, this.Skip = !1, this
            .EnableSkipTime = 0, this.NeedDelay = !1, this.StartFinish = !1
    }
}
class PlotSubtitleView extends UiTickViewBase_1.UiTickViewBase {
        constructor() {
            super(...arguments), this.gvo = "", this.OptionKeys = new Array, this.OsList = new Array, this.fvo = "",
                this.pvo = void 0, this.cZi = void 0, this.mZi = void 0, this.vvo = !1, this.Mvo =
                new AudioController_1.PlayResult, this.Evo = new AudioController_1.PlayResult, this.Svo = 0, this
                .r1t = 0, this.yvo = void 0, this.Ivo = void 0, this._eo = void 0, this.qZi = void 0, this
                .HoverIndex = 0, this.ueo = void 0, this.ceo = void 0, this.meo = !1, this.deo = void 0, this.Fuc =
                void 0, this.Lrt = !0, this.xPC = !0, this.izC = !1, this.rzC = void 0, this.Hnt = void 0, this
                .neo = void 0, this.B8 = "LevelA", this.xSm = "LevelA", this.CurOption = new Array, this.Reo = 0,
                this.Aeo = !1, this.Sbn = !1, this.xeo = !1, this.weo = void 0, this.Tvo = !1, this.veo = void 0,
                this.Meo = void 0, this.Eeo = void 0, this.Seo = void 0, this.Ieo = void 0, this.Teo = void 0, this
                .Leo = void 0, this.FWs = void 0, this.sCa = void 0, this._Np = void 0, this.SonUiInclude = void 0,
                this.ibc = void 0, this.QMa = void 0, this.hTl = void 0, this.SVu = void 0, this.Bxm = void 0, this
                .Y70 = void 0, this.w40 = new PlotAutoSelectOptionComponent_1.PlotAutoSelectOptionComponent, this
                .YZt = new PlotTextLogic_1.PlotAudioDelegate, this.Lvo = void 0, this.Qsu = void 0, this.Oa0 = !0,
                this.Fa0 = !0, this.Na0 = !0, this.Nra = 0, this.Y2n = void 0, this.HasChildViewPreloaded = !1, this
                .Lef = !1, this.TRn = () => {
                    this.meo || (this.ceo.SetActive(!1), this.Bxm.GetRootComponent()
                        .SetUIActive(!1), this.Y70.GetRootComponent()
                        .SetUIActive(!1))
                }, this.beo = () => {
                    var t = new PlotOptionItem_1.PlotOptionItem(this);
                    return t.BindOnHover(this.qeo), t
                }, this.qeo = t => {
                    this.neo?.SetSelectedDisplay(!1), (this.neo = t)
                        .SetSelectedDisplay(!0), this.w40.OnSelectedOptionChanged()
                }, this.Va0 = new Map, this.Xkm = (t, i = !0, e = "Default") => {
                    t ? this.Va0.delete(e) : this.Va0.set(e, i), this.Ha0()
                }, this.owt = t => {
                    t *= 1e3;
                    t > TimerSystem_1.MIN_TIME && t < TimerSystem_1.MAX_TIME && (this.GetButton(0)
                        .RootUIComp.SetUIActive(!1), this.GetButton(18)
                        .RootUIComp.SetUIActive(!1), this.Fuc.EnableReviewButton(!1), this.GetButton(1)
                        .RootUIComp.SetUIActive(!1), TimerSystem_1.TimerSystem.Delay(() => {
                            this.Neo()
                        }, t))
                }, this.tu1 = () => {
                    this.HQc(!0)
                }, this.EI1 = () => {
                    this.HQc(!1)
                }, this.BPC = (t, i) => {
                    if (InputManager_1.InputManager.IsImmersiveMouseModeEnabled()) {
                        if (i) this.P40();
                        else if (!this.Lrt) return void(this.izC = !0);
                        !i && 0 === ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState || this.xPC ===
                            i || this.ozC(i)
                    }
                }, this.Etl = (t, i) => {
                    var e;
                    "LevelB" === this.xSm && ModelManager_1.ModelManager.PlotModel.IsUsingNewLevelBStyle() && (e =
                        this.GetItem(45)) && e.SetAnchorOffsetY(this.v$p(i))
                }, this.Dvo = t => {
                    this.gto(!1, !1), this.deo?.AddSummary(t.TalkOutline)
                }, this.Rvo = () => {
                    this.Neo()
                }, this.t2e = () => {
                    ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("UI点击跳过(PlotSubtitleView)", !
                        0, !1, !0)
                }, this.Uvo = t => {
                    this.GetItem(24)
                        .SetUIActive(t)
                }, this.OnBtnSubtitleSkipClick = () => {
                    "LevelB" !== this.xSm || !this.pvo.HasSubtitle() || "CenterText" === this.CurrentSubtitle
                        ?.Type || this.pvo.ShowOption || this.pvo.Skip || (this.vvo ? (this.Avo(), AudioSystem_1
                                .AudioSystem.PostEvent(CLICK_AUDIO_EVENT)) : this.pvo.EnableSkipTime > TimeUtil_1
                            .TimeUtil.GetServerTimeStamp() || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17,
                                    "点击字幕", ["offset", this.mZi.GetSelectorOffset()]), this.pvo.ShowAllText || 0 ===
                                this.mZi.GetSelectorOffset() ? (this.Pvo(), AudioSystem_1.AudioSystem.PostEvent(
                                    CLICK_AUDIO_EVENT)) : this.xvo()))
                }, this.OnBtnAutoClick = () => {
                    let t = !1,
                        i = 0;
                    switch (ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState) {
                        case 0:
                            i = 1;
                            break;
                        case 1:
                            i = 2;
                            break;
                        case 2:
                            i = 0
                    }
                    ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState = i;
                    var e = 0 !== (ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayStateCache = i);
                    this.Oeo(), this.w40.OnAutoPlayStateChanged(), (t = e ? !0 : t) && ModelManager_1.ModelManager
                        .SequenceModel.IsPlaying && ModelManager_1.ModelManager.SequenceModel.IsPaused && (this.pvo
                            .HasSubtitle() && this.pvo.HasOption || this.Avo())
                }, this.zeo = () => {
                    this.HQc(!0), this.fha()
                }, this.cCa = () => {
                    this.HQc(!1), this.pha()
                }, this.Zeo = () => {
                    this.fha(), this.Lrt = !1, this.HQc(!0)
                }, this.DZ_ = () => {
                    ControllerHolder_1.ControllerHolder.FlowController.OpenPlotReviewView() && (this.fha(), this
                        .HQc(!0))
                }, this.FQe = t => {
                    "PlotReviewView" === t && AudioSystem_1.AudioSystem.PostEvent(PlotDefine_1
                        .PLOT_REVIEW_ENTER_AUDIO_EVENT)
                }, this.$Ge = t => {
                    "PlotReviewView" === t && (AudioSystem_1.AudioSystem.PostEvent(PlotDefine_1
                        .PLOT_REVIEW_EXIT_AUDIO_EVENT), this.Lrt = !0, this.HQc(!1), this.pha())
                }, this.Txm = () => {
                    this.w40.OnOptionSelected()
                }, this.b40 = t => {
                    ControllerHolder_1.ControllerHolder.SequenceController.SelectOption(t, this.CurrentSubtitle.Id)
                }, this.Geo = () => {
                    this.neo?.SetSelectedDisplay(!1);
                    var i = this.ceo.GetDisplayGridEndIndex();
                    for (let t = 0; t <= i; t++) {
                        var e = this.ceo.GetLayoutItemByIndex(t);
                        if (e?.GetActive() && !(t < i && e.CheckToggleGray())) return this.neo = e, this.neo
                            ?.SetSelectedDisplay(!0), this.w40.OnSelectedOptionChanged(),
                            void UiNavigationNewController_1.UiNavigationNewController
                            .SetNavigationFocusForView(this.neo.GetToggleItem()
                                .GetRootComponent(), !0)
                    }
                }, this.Qzi = t => {
                    this.RootItem.SetUIActive(!t)
                }, this.lei = t => {
                    this.r1t += t, this.Lvo = TimerSystem_1.TimerSystem.Delay(this.wvo, this.r1t)
                }, this.wvo = () => {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "音频播放定时器结束"), this.Lvo = void 0, this.pvo
                        ?.HasSubtitle() && (!this.pvo.ShowOption && this.pvo.NeedDelay && this.pvo.StartFinish ? (
                                this.pvo.NeedDelay = !1, this.Qsu = TimerSystem_1.TimerSystem.Delay(this.Ksu, this
                                    .pvo.CurrentAutoPlayDelayTime)) : this.vvo && !this.pvo.ShowOption && this
                        .Bvo() && this.Avo())
                }, this.Ksu = () => {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "自动播放延时定时器结束"), this.Qsu = void 0, this
                        .vvo && this.Avo()
                }, this.Fbn = 0, this.Vbn = 0, this.Hbn = void 0, this.jbn = void 0, this.Wbn = () => {
                    this.Y2n = void 0, this.Kbn();
                    var i = this.GetScrollView(27),
                        e = this.GetItem(28);
                    if (i) {
                        var s = this.GetText(5),
                            h = s.GetTextRenderSize()
                            .Y,
                            i = i.RootUIComp?.GetHeight() ?? this.Nra;
                        if (e?.SetHeight(i + OPTIONHEIGHT_OFFSET), !(h <= i)) {
                            e = this.Qbn();
                            let t = CommonParamById_1.configCommonParamById.GetIntConfig(
                                "PlotAutoScrollDelayCharNum") ?? DEFAULT_AUTO_SCROLL_DELAY_CHAR_NUM;
                            h = s.GetDisplayCharLength(), i = (h <= t && (t = s.GetRenderLineCharNum(0)), (t = Math
                                    .min(t, Math.max(h - 1, 1))) / e * CommonDefine_1.MILLIONSECOND_PER_SECOND), s =
                                Math.max(h - t, 1);
                            this.Fbn = s / e * CommonDefine_1.MILLIONSECOND_PER_SECOND, this.jbn = TimerSystem_1
                                .GameplayTimerSystem.Delay(this.Xbn, i)
                        }
                    }
                }, this.Xbn = () => {
                    this.Vbn = 0;
                    this.Hbn = TimerSystem_1.GameplayTimerSystem.Forever(() => {
                        var t = this.Vbn / this.Fbn;
                        this.GetScrollView(27)
                            ?.SetScrollProgress(t), 1 <= t && TimerSystem_1.GameplayTimerSystem.Has(this
                                .Hbn) && TimerSystem_1.GameplayTimerSystem.Remove(this.Hbn), this.Vbn += 100
                    }, 100)
                }, this.keo = t => {
                    this.pvo.HasSubtitle() ? ControllerHolder_1.ControllerHolder.FlowController.LogError(
                        "剧情Seq字幕重复触发", ["curId", this.pvo.CurrentConfig.Id], ["newId", t.Subtitles.Id]) : (this
                        .bvo(), this.pvo.Clear(), this.pvo.SetCurrentSubtitle(t), this.Cbn(t?.Subtitles
                            ?.BackgroundConfig, () => {
                                this.qvo()
                            }))
                }, this.R1u = void 0, this.Gvo = t => {
                    var i = this.pvo.Skip;
                    this.eMo(), this.kvo(), i ? this.Nvo() : this.vvo && this.Avo()
                }, this.rAt = t => {
                    this.OpenParam?.HideAllUi || !t || this.Lrt || (this.Lrt = !0, this.pha(), this.HQc(!1), this
                        .nzC())
                }, this.eto = (t, i) => {
                    this.OpenParam?.HideAllUi || 0 !== i.TouchType || this.Lrt || (this.Lrt = !0, this.pha(), this
                        .nzC())
                }, this.Ovo = (t, i) => {
                    this.pvo.StartFinish = !0, this.pvo.HasSubtitle() && this.CurrentSubtitle.Id === t && (i ? this
                        .pvo.HasOption ? this.pvo.Skip = !0 : (this.kvo(), this.Nvo()) : this.pvo.ShowOption ?
                        this.Fvo() : this.pvo.HasOption ? (this.Vvo(), this.Fvo()) : "LevelB" === this.B8 &&
                        this.pvo.NeedDelay && "CenterText" !== this.pvo.CurrentConfig.Type ? (this.Fvo(), this
                            .Xsu(), this.Qsu = TimerSystem_1.TimerSystem.Delay(this.Ksu, this.pvo
                                .CurrentAutoPlayDelayTime)) : (t = TimeUtil_1.TimeUtil.GetServerTimeStamp(),
                            "LevelB" === this.B8 && (!this.Bvo() || this.Lvo) && this.pvo.EnableSkipTime <= t ?
                            this.Fvo() : (this.bvo(), this.kvo())))
                }, this.Hvo = () => {
                    this.pvo.HasSubtitle() && (this.bvo(), this.kvo(), this.jvo(), this.Wvo())
                }, this.Kvo = (t, i, e) => {
                    var s;
                    t ? (t = PlotAudioById_1.configPlotAudioById.GetConfig(i)) ? (s = ExternalSourceSettingById_1
                            .configExternalSourceSettingById.GetConfig(t.ExternalSourceSetting), t =
                            PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(t), AudioController_1
                            .AudioController.PostEventByExternalSourcesByUi(s.SubtitleEvent, t, s.SubtitleSrc, this
                                .Evo, void 0, 0, void 0)) : ControllerHolder_1.ControllerHolder.FlowController
                        .LogError("读取语音配置为空", ["audioKey", i]) : this.Wvo()
                }, this.tto = async (t, i, e, s) => {
                    this.ito(), this.Aeo = t, this.weo = i, t ? i ? await this.FadeInBgPhoto(e, s) : await this
                        .FadeInBgPhotoMiddle(e, s) : (this.weo = !0, await this.FadeOutBgPhoto(), this.weo = !1,
                            await this.FadeOutBgPhotoMiddle(), s && s())
                }, this.sto = t => {
                    this.Reo < 0 && (this.Reo = 0), this.Reo > FADE_TIME && (this.Reo = FADE_TIME), this.Aeo ? (
                        this.Reo += t, this.weo ? 1 < this.ato() && (this.hto(), this.lto()) : 1 < this
                        ._to() && (this.hto(), this.lto())) : (this.Reo -= t, this.weo ? this.ato() <= 0 &&
                        (this.hto(), this.lto()) : this._to() <= 0 && (this.hto(), this.lto()))
                }, this.lto = () => {
                    this.weo ? this.Aeo && this.Teo ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen",
                            45, "Plot图片FadeIn结束"), this.xeo && (this.veo.SetTexture(this.Meo.GetTexture()),
                            this.Meo.SetAlpha(0)), this.Teo.SetResult(!0), this.Teo = void 0, this.xeo = !0) : !
                        this.Aeo && this.Ieo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45,
                                "Plot图片FadeOut结束"), this.Ieo.SetResult(!0), this.Ieo = void 0, this
                            .SetTextureByPath(DEFAULT_PATH, this.veo), this.xeo = !1) : this.Aeo && this.Teo ? (
                            Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45, "Plot Middle图片FadeIn结束"),
                            this.xeo, this.Teo.SetResult(!0), this.Teo = void 0, this.xeo = !0) : !this.Aeo &&
                        this.Ieo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45,
                                "Plot Middle图片FadeOut结束"), this.Seo?.SetUIActive(!1), this.Ieo.SetResult(!0),
                            this.Ieo = void 0, this.SetTextureByPath(DEFAULT_PATH, this.Eeo), this.xeo = !1),
                        this.Leo && this.Leo()
                }, this.yNc = !1, this.SNc = void 0
        }
        gto(t, i = !0) {
            t !== this.Tvo && ((this.Tvo = t) ? (this.GetSprite(9)
                    .SetUIActive(!0), i && (this.UiViewSequence.StopSequenceByKey("PlotClose"), this
                        .PlaySequence("PlotStart"))) : i ? (this.UiViewSequence.StopSequenceByKey("PlotStart"),
                    this.PlaySequence("PlotClose")) : this.GetSprite(9)
                .SetUIActive(!1))
        }
        get Options() {
            return this.ceo?.GetLayoutItemList()
        }
        get CurrentSubtitle() {
            return this.pvo?.CurrentConfig
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIButtonComponent],
                [1, UE.UIButtonComponent],
                [2, UE.UIButtonComponent],
                [3, UE.UIItem],
                [4, UE.UIText],
                [5, UE.UIText],
                [6, UE.UIItem],
                [7, UE.UILayoutBase],
                [8, UE.UIItem],
                [9, UE.UISprite],
                [10, UE.UIItem],
                [11, UE.UIItem],
                [12, UE.UIText],
                [13, UE.UIItem],
                [14, UE.UIItem],
                [15, UE.UIItem],
                [16, UE.UIItem],
                [17, UE.UIText],
                [18, UE.UIButtonComponent],
                [19, UE.UIItem],
                [20, UE.UIItem],
                [21, UE.UISprite],
                [22, UE.UITexture],
                [23, UE.UITexture],
                [24, UE.UIItem],
                [25, UE.UITexture],
                [26, UE.UISprite],
                [27, UE.UIScrollViewComponent],
                [28, UE.UIItem],
                [29, UE.UIItem],
                [30, UE.UIItem],
                [31, UE.UIItem],
                [32, UE.UIItem],
                [33, UE.UIButtonComponent],
                [34, UE.UISliderComponent],
                [35, UE.UIItem],
                [36, UE.UIItem],
                [37, UE.UIItem],
                [38, UE.UIItem],
                [39, UE.UIItem],
                [40, UE.UIItem],
                [41, UE.UIItem],
                [42, UE.UIText],
                [43, UE.UIItem],
                [44, UE.UIItem],
                [45, UE.UIItem],
                [46, UE.UIItem],
                [47, UE.UITexture],
                [48, UE.UIText],
                [49, UE.UISliderComponent]
            ], this.BtnBindInfo = [
                [1, this.OnBtnSubtitleSkipClick],
                [0, this.OnBtnAutoClick],
                [18, this.Zeo],
                [33, this.DZ_]
            ]
        }
        OnStart() {
            this.GetButton(2)
                .RootUIComp.SetUIActive(!1), this.deo = new PlotSkipComponent_1.PlotSkipComponent(this.GetButton(2),
                    this.t2e, this.zeo, void 0, this.cCa), this.deo.EnableSkipButton(!1), this.GetText(42)
                ?.SetUIActive(!1), this.GetButton(33)
                .RootUIComp.SetUIActive(!1), this.Fuc = new PlotReviewComponent_1.PlotReviewComponent(this
                    .GetButton(33), this.DZ_), this.Fuc.EnableReviewButton(!1), this.GetSprite(21)
                .SetAlpha(0), this.pvo = new SubtitleInfo, this.ceo = new GenericLayout_1.GenericLayout(this
                    .GetLayoutBase(7), this.beo, this.GetItem(6)
                    .GetOwner()), this.ceo.SetActive(!1), this.meo = !1, this.cZi = this.GetItem(8)
                .GetOwner()
                .GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), this.mZi = this.GetItem(8)
                .GetOwner()
                .GetComponentByClass(UE.UIEffectTextAnimation.StaticClass()), this.GetItem(6)
                .SetUIActive(!1), this.GetItem(24)
                .SetUIActive(!1), this.Bxm = this.GetSlider(34), this.Y70 = this.GetSlider(49), this.Y70
                .GetRootComponent()
                .SetUIActive(!1), this.w40.Init({
                    OptionLimitBar: this.Bxm,
                    AutoSelectTimeBar: this.Y70,
                    ImportantList: this.GetItem(44),
                    ImportantOptionTipsIcon: this.GetTexture(47),
                    ImportantOptionTipsText: this.GetText(48),
                    GetCurrentContentDelegate: () => this.CurrentSubtitle,
                    GetSelectedOptionDelegate: () => this.neo,
                    GetOptionItemsDelegate: () => this.Options,
                    SelectOptionByIndexDelegate: this.b40,
                    SetTextureByPathDelegate: (t, i) => {
                        this.SetTextureByPath(t, i)
                    }
                }), this.Tvo = !1, this.GetSprite(9)
                .SetUIActive(!1), this._eo = this.GetItem(19);
            this.GetButton(1)
                .RootUIComp.GetOwner()
                .GetComponentByClass(UE.UIDraggableComponent.StaticClass())
                .SetActive(!1), this.Yeo(!1), this.Cto(!1), this.Neo(), this.vvo = !1, this
                .AddScreenEffectPlotRoot(), this.Lrt = !0, this.YZt.Init(this.lei), this.UiViewSequence
                .AddSequenceFinishEvent("ChoiceClose", this.TRn);
            var t = this.GetScrollView(27),
                t = (t?.SetCanScroll(!1), t?.SetRayCastTargetForScrollView(!1), this.Nra = t?.RootUIComp
                    ?.GetHeight() ?? 174, this.Reo = 0, this.veo = this.GetTexture(22), this.veo && this.veo
                    .SetAlpha(0), this.Meo = this.GetTexture(23), this.Meo && this.Meo.SetAlpha(0), this.Eeo = this
                    .GetTexture(25), this.Eeo && this.Eeo.SetAlpha(0), this.Seo = this.GetSprite(26), this.Seo &&
                    this.Seo.SetUIActive(!1), this.sCa = this.GetItem(31), this._Np = this.GetItem(43), this
                    .GetItem(32)
                    .SetUIActive(!1), this.Est(36), this.Est(37), this.Est(38), this.Est(39), this.Est(40), this
                    .Est(41), this.OpenParam);
            t?.HideAllUi && this.Zeo(), this.SVu?.Clear(), this.SVu = new Queue_1.Queue, this.hTl?.Clear(), this
                .hTl = new Queue_1.Queue
        }
        ResetSubtitle() {
            this.GetScrollView(27)
                ?.SetScrollProgress(0), this.Y2n?.Remove(), this.Y2n = void 0, this.Kbn(), this.GetText(4)
                .SetText(""), this.GetText(4)
                .SetUIActive(!1), this.GetText(17)
                .SetText(""), this.GetText(17)
                .SetUIActive(!1), this.GetItem(11)
                .SetUIActive(!1), this.GetText(5)
                .SetText(""), this.GetText(12)
                .SetText(""), this.GetText(5)
                .SetUIActive(!1), this.GetText(12)
                .SetUIActive(!1)
        }
        OnAfterShow() {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange, this.Info.Name, !0)
        }
        async OnPlayingStartSequenceAsync() {
            this.OpenParam?.DisableAnim || await this.PlaySequenceAsync("Start01", !0)
        }
        OnBeforeHide() {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange, this.Info.Name, !1), this.QMa
                ?.Remove(), this.QMa = void 0, this.GetItem(32)
                .SetUIActive(!1), this.w40.Clear(), this.P40()
        }
        async OnPlayingCloseSequenceAsync() {
            this.OpenParam?.DisableAnim || await this.PlaySequenceAsync("Close01", !0)
        }
        OnBeforeDestroy() {
            ModelManager_1.ModelManager.PlotModel.OptionEnable = !0, this.P40(), this.YZt.Clear(), this.deo
                ?.OnClear(), this.deo = void 0, this.Fuc?.OnClear(), this.Fuc = void 0, this.Ieo = void 0, this
                .Teo = void 0, this.SetTextureByPath(DEFAULT_PATH, this.veo), this.SetTextureByPath(DEFAULT_PATH,
                    this.Meo), this.SetTextureByPath(DEFAULT_PATH, this.Eeo), this.xeo = !1, this.Reo = 0, this
                .hto(), this.RemoveScreenEffectPlotRoot(), this.Y2n?.Remove(), this.Y2n = void 0, this.Kbn(), this
                .w40.Clear(), this.Qvo(), this.b1u(!1), this.jvo(), this.Xsu(), this.Wvo(), this.Xvo(), this.ibc
                ?.clear(), this.ibc = void 0, this.SonUiInclude = void 0, this.hTl?.Clear(), this.hTl = void 0, this
                .SVu?.Clear(), this.SVu = void 0, this.sCa = void 0
        }
        Yeo(t) {
            ModelManager_1.ModelManager.PlotModel.CanClick = t, this._eo?.SetUIActive(t), EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.NavigationRefreshPlotNextPage, t)
        }
        Cto(t) {
            this.GetItem(20)
                .SetUIActive(t), "LevelB" === this.xSm && ControllerHolder_1.ControllerHolder
                .TermExplanationController.SetEnableHyperLink(this.GetText(5), !t)
        }
        Neo() {
            var t = ModelManager_1.ModelManager.PlotModel.PlotConfig,
                i = t.CanPause;
            this.Oa0 = i, this.Fa0 = i, this.Na0 = i, this.xSm = t.SubtitleLevel, this.B8 = t.PlotLevel, this
                .GetButton(0)
                .RootUIComp.SetUIActive(this.Oa0), this.GetButton(18)
                .RootUIComp.SetUIActive(this.Fa0), this.Fuc.EnableReviewButton(this.Na0), this.GetButton(1)
                .RootUIComp.SetUIActive("LevelB" === this.xSm), this.ito(), this.Oeo(), this.ResetSubtitle(), this
                .Va0.clear()
        }
        Oeo() {
            var t = ModelManager_1.ModelManager.PlotModel.PlotConfig;
            this.GetItem(14)
                ?.SetUIActive(0 === t.AutoPlayState), this.GetItem(15)
                ?.SetUIActive(1 === t.AutoPlayState), this.GetItem(16)
                ?.SetUIActive(2 === t.AutoPlayState)
        }
        OnAddEventListener() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotConfigChanged, this.Rvo), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.HidePlotUi, this.Qzi), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnInputAnyKey, this.rAt), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.PlotDoingTextShow, this.Uvo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .PlotStartShowTalk, this.Dvo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView,
                    this.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this.$Ge),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTermExplanationViewOpening, this.tu1),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTermExplanationViewClosed, this.EI1),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotSequencePlay, this.owt), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.EnableInteractPlot, this.Xkm), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.OnImmersiveInputStateChange, this.BPC), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.InputControllerMainTypeChange, this.Etl), SequenceController_1
                .SequenceController.Event.Add(UiAssistant_1.ESequenceEventName.UpdateSeqSubtitle, this.keo),
                SequenceController_1.SequenceController.Event.Add(UiAssistant_1.ESequenceEventName
                    .HandlePlotOptionSelected, this.Gvo), SequenceController_1.SequenceController.Event.Add(
                    UiAssistant_1.ESequenceEventName.HandleSeqSubtitleEnd, this.Ovo), SequenceController_1
                .SequenceController.Event.Add(UiAssistant_1.ESequenceEventName.HandleSubSequenceStop, this.Hvo),
                SequenceController_1.SequenceController.Event.Add(UiAssistant_1.ESequenceEventName
                    .HandleIndependentSeqAudio, this.Kvo), this.deo.AddEventListener(), InputDistributeController_1
                .InputDistributeController.BindTouch(InputMappingsDefine_1.touchIdMappings.Touch1, this.eto);
            var t = this.GetItem(3);
            ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlink(this.GetText(5), 0,
                1, 3, t, () => {
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(TIPS)
                })
        }
        OnRemoveEventListener() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotConfigChanged, this.Rvo), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.HidePlotUi, this.Qzi), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.OnInputAnyKey, this.rAt), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.PlotDoingTextShow, this.Uvo), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.PlotStartShowTalk, this.Dvo), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.CloseView, this.$Ge), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnTermExplanationViewOpening, this.tu1), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.OnTermExplanationViewClosed, this.EI1), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.PlotSequencePlay, this.owt), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.EnableInteractPlot, this.Xkm), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.OnImmersiveInputStateChange, this.BPC), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.InputControllerMainTypeChange, this.Etl), SequenceController_1
                .SequenceController.Event.Remove(UiAssistant_1.ESequenceEventName.UpdateSeqSubtitle, this.keo),
                SequenceController_1.SequenceController.Event.Remove(UiAssistant_1.ESequenceEventName
                    .HandlePlotOptionSelected, this.Gvo), SequenceController_1.SequenceController.Event.Remove(
                    UiAssistant_1.ESequenceEventName.HandleSeqSubtitleEnd, this.Ovo), SequenceController_1
                .SequenceController.Event.Remove(UiAssistant_1.ESequenceEventName.HandleSubSequenceStop, this.Hvo),
                SequenceController_1.SequenceController.Event.Remove(UiAssistant_1.ESequenceEventName
                    .HandleIndependentSeqAudio, this.Kvo), this.deo.RemoveEventListener(),
                InputDistributeController_1.InputDistributeController.UnBindTouch(InputMappingsDefine_1
                    .touchIdMappings.Touch1, this.eto), ControllerHolder_1.ControllerHolder
                .TermExplanationController.UnRegisterTextHyperlink(this.GetText(5))
        }
        Ha0() {
            var t = 0 < this.Va0.size;
            let i = !1;
            for (const e of this.Va0.values())
                if (e) {
                    i = !0;
                    break
                } t = !t;
            this.HQc(!t), this.GetButton(0)
                .RootUIComp.SetUIActive(t && this.Oa0), this.GetButton(18)
                .RootUIComp.SetUIActive(t && this.Fa0), this.Fuc.EnableReviewButton(t && this.Na0), this.deo
                .EnableSkipButton(t), this.GetButton(1)
                .RootUIComp.SetUIActive(!i)
        }
        v$p(t) {
            return 2 === t ? -60 : 3 === t ? 0 : -80
        }
        ozC(t) {
            this.xPC = t, this.deo && this.deo.UpdateImmersiveInputWakeState(this.xPC), this.Fuc && this.Fuc
                .UpdateImmersiveInputWakeState(this.xPC), this.LyC(this.xPC), this.w40.OnImmersiveInputStateChange()
        }
        P40() {
            this.izC = !1, void 0 !== this.rzC && TimerSystem_1.TimerSystem.Has(this.rzC) && TimerSystem_1
                .TimerSystem.Remove(this.rzC), this.rzC = void 0
        }
        nzC() {
            this.izC && (this.izC = !1, 0 !== ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState) && (
                void 0 !== this.rzC && TimerSystem_1.TimerSystem.Has(this.rzC) && TimerSystem_1.TimerSystem
                .Remove(this.rzC), this.rzC = TimerSystem_1.TimerSystem.Delay(() => {
                    this.rzC = void 0, this.ozC(!1)
                }, PLOT_AUTO_HIDE_MOUSE_DELAY))
        }
        Est(t) {
            var i = [],
                e = this.GetItem(t)
                .GetOwner()
                .K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass()),
                s = e.Num();
            for (let t = 0; t < s; t++) i.push(e.Get(t));
            this.Hnt || (this.Hnt = new Map), this.Hnt.set(t, i)
        }
        bnt(t) {
            t = this.Hnt.get(t);
            if (t)
                for (const i of t) i.Play()
        }
        StopTweenAnim(t) {
            t = this.Hnt.get(t);
            if (t)
                for (const i of t) i.Stop()
        }
        LyC(t) {
            var i = ModelManager_1.ModelManager.PlotModel.PlotConfig.CanPause;
            t && i ? (this.StopTweenAnim(41), this.bnt(40)) : (this.StopTweenAnim(40), this.bnt(41)), this.deo && (
                i = this.deo.IsSkipButtonEnabled(), t && i ? (this.StopTweenAnim(37), this.bnt(36)) : (this
                    .StopTweenAnim(36), this.bnt(37))), this.Fuc && (i = this.Fuc.IsReviewButtonEnabled(), t &&
                i ? (this.StopTweenAnim(39), this.bnt(38)) : (this.StopTweenAnim(38), this.bnt(39)))
        }
        HQc(t) {
            t ? (this.Lef = !0, ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState = 0, this.Oeo(), this
                .w40.OnAutoPlayStateChanged()) : (this.Lef = !1, (t = ModelManager_1.ModelManager.PlotModel
                    .PlotConfig)
                .AutoPlayState = t.AutoPlayStateCache, this.Oeo(), this.w40.OnAutoPlayStateChanged(), 0 !== t
                .AutoPlayState && ModelManager_1.ModelManager.SequenceModel.IsPlaying && ModelManager_1
                .ModelManager.SequenceModel.IsPaused && (this.pvo.HasSubtitle() && this.pvo.HasOption || this
                    .Avo()))
        }
        xvo() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "第一次点击，显示完整字幕"), this.Y2n?.Remove(), this.Y2n =
                void 0, this.Kbn(), this.GetScrollView(27)
                ?.SetScrollProgress(1), this.cZi.Stop(), this.mZi.SetSelectorOffset(0), this.pvo.EnableSkipTime =
                TimeUtil_1.TimeUtil.GetServerTimeStamp() + TIME_SKIP_SEQ, this.pvo.ShowAllText = !0, this.pvo
                .HasOption && this.Vvo()
        }
        Pvo() {
            this.pvo.HasOption ? this.pvo.ShowOption || this.Vvo() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Plot", 17, "第二次点击，跳到下一个镜头或字幕"), ControllerHolder_1.ControllerHolder.SequenceController
                .FinishSubtitle(this.CurrentSubtitle.Id))
        }
        fha() {
            this.GetItem(29)
                ?.SetUIActive(!1), this.GetItem(30)
                ?.SetUIActive(!1)
        }
        pha() {
            this.GetItem(29)
                ?.SetUIActive(!0), this.GetItem(30)
                ?.SetUIActive(!0)
        }
        Veo() {
            switch (this.pvo?.CurrentConfig?.Type) {
                case "Option":
                case "SystemOption":
                    this.ResetSubtitle(), this.Yeo(!1), this.Cto(!1), this.pvo.ShowAllText = !0;
                    break;
                case "CenterText":
                    this.$vo();
                    break;
                default:
                    this.Yvo(), this.Jvo(this.fvo, this.pvo.CurrentDelayTime, this.pvo
                        .CurrentAudioTransitionDuration), this.zvo()
            }
        }
        Zvo() {
            this.ResetSubtitle(), this.jvo(), this.Yeo(!1), this.Cto(!1), this.Xvo(), this.pvo.Clear()
        }
        Vvo() {
            var t;
            this.pvo?.HasOption && (t = this.GetItem(45), "LevelB" === this.xSm && ModelManager_1.ModelManager
                .PlotModel.IsUsingNewLevelBStyle() ? t && t.SetAnchorOffsetY(this.v$p(Info_1.Info
                    .InputControllerMainType)) : t && t.SetAnchorOffsetY(0), "SystemOption" === this
                .CurrentSubtitle.Type ? (ControllerHolder_1.ControllerHolder.PlotController.ShowSystemOption(
                    this.CurrentSubtitle, t => {
                        SequenceController_1.SequenceController.SelectOption(t, this.CurrentSubtitle.Id)
                    }), this.pvo.ShowOption = !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
                        "显示选项", ["id", this.CurrentSubtitle?.Id]), ModelManager_1.ModelManager.PlotModel
                    .OptionEnable = !0, this.pvo.ShowOption = !0, this.SetOptionsShow(!0), this.CurOption = this
                    .jeo(this.CurrentSubtitle.Options), this.ceo.RefreshByData(this.CurOption, () => {
                        this.Geo(), this.w40.OnOptionsShow()
                    })), this.zvo())
        }
        jeo(i) {
            var e = new Array;
            for (let t = 0; t < i.length; t++) {
                var s = i[t],
                    h = ModelManager_1.ModelManager.PlotModel.CheckOptionCondition(s, t, this.CurrentSubtitle);
                (h || s.OptionLockTip) && (s = {
                    Config: s,
                    ConditionCheck: h,
                    OnClick: this.Txm
                }, e.push(s))
            }
            return e
        }
        eMo() {
            this.ito()
        }
        Jvo(t, i, e) {
            StringUtils_1.StringUtils.IsEmpty(t) || (PlotSubtitleView.tMo.Start(), (t = StringUtils_1.StringUtils
                    .IsEmpty(t) ? void 0 : PlotAudioById_1.configPlotAudioById.GetConfig(t)) && (this.Ivo = t,
                    this.Svo = TimeUtil_1.TimeUtil.GetServerTimeStamp() + i, this.iMo()), PlotSubtitleView.tMo
                .Stop())
        }
        zvo() {
            var t;
            this.Xvo(), "LevelB" !== this.xSm || !this.pvo.HasSubtitle() || this.pvo.ShowOption ? (this.Yeo(!1),
                    this.Cto(!1)) : (t = this.pvo.EnableSkipTime - TimeUtil_1.TimeUtil.GetServerTimeStamp()) <
                TimerSystem_1.MIN_TIME ? (this.Yeo(!0), this.Cto(!1)) : (this.Yeo(!1), this.Cto(!0), this.qZi =
                    TimerSystem_1.TimerSystem.Delay(t => {
                        this.Yeo(!0), this.Cto(!1), this.qZi = void 0
                    }, t))
        }
        Xvo() {
            this.qZi && (TimerSystem_1.TimerSystem.Has(this.qZi) && TimerSystem_1.TimerSystem.Remove(this.qZi), this
                .qZi = void 0)
        }
        iMo() {
            var t;
            this.Ivo && ((t = this.Svo - TimeUtil_1.TimeUtil.GetServerTimeStamp()) < TimerSystem_1.MIN_TIME ? this
                .oMo() : this.yvo = TimerSystem_1.TimerSystem.Delay(() => {
                    this.Ivo && this.oMo()
                }, t))
        }
        oMo() {
            var t = ExternalSourceSettingById_1.configExternalSourceSettingById.GetConfig(this.Ivo
                    .ExternalSourceSetting),
                i = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(this.Ivo);
            this.YZt.Enable(), this.r1t = this.Ivo.TailTime < 0 ? ModelManager_1.ModelManager.PlotModel
                .PlotGlobalConfig.AudioEndDelay : this.Ivo.TailTime, AudioController_1.AudioController
                .PostEventByExternalSourcesByUi(t.SubtitleEvent, i, t.SubtitleSrc, this.Mvo, void 0, PlotTextLogic_1
                    .PLAY_FLAG, this.YZt.AudioDelegate)
        }
        jvo() {
            this.Ivo && (SequenceController_1.SequenceController.StopMouthAnim(), this.Lvo?.Remove(), this.Lvo =
                void 0, this.Svo = 0, this.r1t = 0, this.YZt.Disable(), AudioController_1.AudioController
                .StopEvent(this.Mvo, !0, AUDIO_FADE_TIME), this.rMo(), this.Ivo = void 0, this.Xsu())
        }
        rMo() {
            void 0 !== this.yvo && (TimerSystem_1.TimerSystem.Has(this.yvo) && TimerSystem_1.TimerSystem.Remove(this
                .yvo), this.yvo = void 0)
        }
        Xsu() {
            void 0 !== this.Qsu && (TimerSystem_1.TimerSystem.Has(this.Qsu) && TimerSystem_1.TimerSystem.Remove(this
                .Qsu), this.Qsu = void 0)
        }
        Yvo() {
            var t = this.pvo.CurrentConfig;
            if ("LevelA" === this.xSm) {
                let t = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(this.gvo);
                StringUtils_1.StringUtils.IsEmpty(t) && (ControllerHolder_1.ControllerHolder.FlowController
                        .LogError("字幕为空", ["id", this.gvo]), t = this.gvo), t = this.ParseSubtitle(t), this.GetText(
                        12)
                    .SetGameRichText(!0), this.GetText(12)
                    .SetText(t), this.GetText(12)
                    .SetUIActive(!0), this.GetItem(3)
                    .SetAlpha(1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "A级", ["字幕：", t])
            } else {
                var i = this.GetText(4),
                    e = this.GetText(17),
                    s = this.GetItem(11),
                    h = this.GetItem(45),
                    o = this.GetScrollView(27)
                    ?.GetRootComponent()
                    ?.GetOwner()
                    ?.GetComponentByClass(UE.UISizeControlByOther.StaticClass()),
                    o = ("LevelB" === this.xSm && ModelManager_1.ModelManager.PlotModel.IsUsingNewLevelBStyle() ? (
                        this.gto(!1, !1), this.GetItem(3)
                        .SetAlpha(1), i.SetUIActive(!1), e.SetUIActive(!1), s.SetUIActive(!1), o && (o
                            .MinHeight = 60, o.MaxHeight = 194), h && h.SetAnchorOffsetY(this.v$p(Info_1.Info
                            .InputControllerMainType))) : (this.gto(!0), o && (o.MinHeight = 174, o.MaxHeight =
                        340), h && h.SetAnchorOffsetY(0), "InnerVoice" === t.Style?.Type ? (i.SetUIActive(!
                        1), e.SetUIActive(!1), s.SetUIActive(!1)) : (h = (o = SpeakerById_1
                            .configSpeakerById.GetConfig(t.WhoId)) ? PublicUtil_1.PublicUtil
                        .GetConfigTextByTable(0, o.Id) : void 0, t = o ? PublicUtil_1.PublicUtil
                        .GetConfigTextByTable(1, o.Id) : void 0, s.SetUIActive(!0), StringUtils_1
                        .StringUtils.IsEmpty(h) ? i.SetUIActive(!1) : (i.SetUIActive(!0), i.SetText(h)),
                        StringUtils_1.StringUtils.IsEmpty(t) ? e.SetUIActive(!1) : (e.SetUIActive(!0), e
                            .SetText(t)))), PublicUtil_1.PublicUtil.GetFlowConfigLocalText(this.gvo)),
                    o = this.ParseSubtitle(o),
                    s = (this.GetText(5)
                        .SetGameRichText(!0), this.GetText(5)
                        .SetText(o), this.GetText(5)
                        .SetUIActive(!0), this.GetText(5)
                        .GetDisplayCharLength());
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "B级", ["字幕：", o]), this.cZi && (i = s /
                        ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedSeq, this.mZi
                        .SetSelectorOffset(1), this.cZi.GetPlayTween()
                        .duration = i, this.cZi.Play()), this.Y2n?.Remove(), this.Y2n = void 0, this.Y2n =
                    TimerSystem_1.GameplayTimerSystem.Next(() => {
                        this.Y2n = TimerSystem_1.GameplayTimerSystem.Next(this.Wbn)
                    })
            }
        }
        Qbn() {
            return "LevelC" === this.B8 ? ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig
                .TextAnimSpeedLevelC : ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedLevelD
        }
        Kbn() {
            TimerSystem_1.GameplayTimerSystem.Has(this.Hbn) && TimerSystem_1.GameplayTimerSystem.Remove(this.Hbn),
                TimerSystem_1.GameplayTimerSystem.Has(this.jbn) && TimerSystem_1.GameplayTimerSystem.Remove(this
                    .jbn), this.Hbn = void 0, this.jbn = void 0
        }
        qvo() {
            this.nMo(), this.sMo(), this.aMo(), this.b1u(!0), this.Veo()
        }
        b1u(t) {
            t ? (this.MZi(this.pvo.CurrentConfig.TalkAkEvent), this.R1u = this.pvo.CurrentConfig.TalkEndAkEvent) : (
                this.MZi(this.R1u), this.R1u = void 0)
        }
        kvo() {
            "LevelB" === this.xSm && this.hMo() && this.gto(!1), this.b1u(!1), this.Zvo(), this.eMo()
        }
        hMo() {
            var t = ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.GetNextTalkItem();
            return !t || "Option" === t?.Type || this.CurrentSubtitle?.WhoId !== t?.WhoId
        }
        $vo() {
            let t = void 0;
            var i = this.gvo,
                i = ("" !== i ? (t = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(i), t = this.ParseSubtitle(t)) :
                    ControllerHolder_1.ControllerHolder.FlowController.LogError("该字幕没配置对白", ["id", this.pvo
                        .CurrentConfig.Id
                    ]), ModelManager_1.ModelManager.PlotModel.CenterText);
            i.Text = t, i.AutoClose = !1, i.TalkAkEvent = this.pvo?.CurrentConfig?.TalkAkEvent, i.UniversalTone =
                this.pvo?.CurrentConfig?.UniversalTone, ControllerHolder_1.ControllerHolder.PlotController
                .HandleShowCenterText(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 35,
                    "Sequence黑幕监听日志-打开黑幕", ["subtitleKey", this.gvo])
        }
        bvo() {
            return !(!this.pvo.HasSubtitle() || "CenterText" !== this.pvo.CurrentConfig.Type || (this.Qvo(), Log_1
                .Log.CheckInfo() && Log_1.Log.Info("Plot", 35, "Sequence黑幕监听日志-关闭黑幕"), 0))
        }
        Qvo() {
            UiManager_1.UiManager.IsViewOpen("PlotTransitionViewPop") && UiManager_1.UiManager.CloseView(
                "PlotTransitionViewPop")
        }
        Wvo() {
            AudioController_1.AudioController.StopEvent(this.Evo)
        }
        Nvo() {
            this.pvo.Skip = !0, SequenceController_1.SequenceController.JumpToNextSubtitleOrChildSeq()
        }
        Fvo(t = PAUSE_REASON_SUBTITLE) {
            this.vvo = !0, SequenceController_1.SequenceController.PauseSequence(t)
        }
        Avo(t = PAUSE_REASON_SUBTITLE) {
            SequenceController_1.SequenceController.ResumeSequence(t), this.vvo = !1, this.kvo()
        }
        MZi(t) {
            var i, e, s;
            t && (i = (0, AudioSystem_1.parseAudioEventPath)(t.AkEvent)) && (t.Type === IAction_1.EPostAkEvent
                .Global ? (AudioSystem_1.AudioSystem.PostEvent(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Event", 26, "[PlotSubtitleView][FlowAudio][Global]", ["AkEvent", t?.AkEvent])) : t.Type ===
                IAction_1.EPostAkEvent.Target && (e = t.EntityId, (s = ModelManager_1.ModelManager.CreatureModel
                        .GetEntityByPbDataId(e)) ? (s = s.Entity.GetComponent(1)
                        ?.Owner)
                    ?.IsValid() ? (AudioSystem_1.AudioSystem.PostEvent(i, s), Log_1.Log.CheckDebug() && Log_1
                        .Log.Debug("Event", 26, "[PlotSubtitleView][FlowAudio][Entity]", ["EntityID", e], [
                            "AkEvent", t?.AkEvent
                        ])) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 26, "未能获取到该实体对应的有效Actor", [
                        "entityId", e
                    ]) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 26, "实体不存在", ["entityId", e])))
        }
        nMo() {
            this.gvo = this.pvo.CurrentConfig.TidTalk
        }
        sMo() {
            this.OptionKeys.length = 0, this.OsList.length = 0, this.pvo.CurrentConfig.Options?.forEach(t => {
                this.OptionKeys.push(t.TidTalkOption), this.OsList.push(t.Icon)
            })
        }
        aMo() {
            this.fvo = this.pvo.CurrentConfig?.PlayVoice ? this.pvo.CurrentConfig.TidTalk : void 0
        }
        ito() {
            this.CurOption.length = 0, this.SetOptionsShow(!1), this.neo = void 0, this.pvo && (this.pvo
                .ShowOption = !1), this.w40.Clear()
        }
        SetOptionsShow(t) {
            t !== this.meo && ((this.meo = t) ? (this.ceo.SetActive(!0), this.UiViewSequence.PlaySequence(
                    "ChoiceStart"), this.GetItem(32)
                .SetUIActive(!0), this.QMa = TimerSystem_1.TimerSystem.Delay(() => {
                    this.GetItem(32)
                        .SetUIActive(!1), this.QMa = void 0
                }, ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.ProtectOptionTime)) : (this
                .UiViewSequence.PlaySequence("ChoiceClose"), this.GetItem(32)
                .SetUIActive(!1), this.QMa?.Remove(), this.QMa = void 0))
        }
        ParseSubtitle(t) {
            return t ? ModelManager_1.ModelManager.PlotModel.PlotTextReplacer.Replace(t) : ""
        }
        Bvo() {
            return !(!this.pvo.HasSubtitle() || "CenterText" !== this.pvo.CurrentConfig.Type) || "LevelA" === this
                .xSm || 0 !== ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState
        }
        AddScreenEffectPlotRoot() {
            var t = (0, puerts_1.$ref)(void 0),
                i = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance();
            i?.IsValid() && (i.GetScreenEffectPlotRoot(t), this.ueo = (0, puerts_1.$unref)(t), i = this.GetItem(13),
                    this.ueo?.IsValid()) && (this.ueo.K2_AttachRootComponentTo(i), Log_1.Log.CheckDebug()) && Log_1
                .Log.Debug("Plot", 38, "PlotSubtitleView::AddScreenEffectPlotRoot")
        }
        RemoveScreenEffectPlotRoot() {
            this.ueo?.IsValid() && (this.ueo.K2_DetachFromActor(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
                "Plot", 38, "PlotSubtitleView::RemoveScreenEffectPlotRoot"), this.ueo = void 0
        }
        GetOptionList() {
            return this.ceo.GetLayoutItemList()
        }
        OnTick(t) {
            this.Sbn && this.sto(t), this.yNc && (this.Eeo.SetAlpha(this.SNc.Icon透明度), this.Seo.SetAlpha(this.SNc
                .Icon遮罩透明度)), this.w40.OnTick(t, this.Lef), Info_1.Info.IsBuildShipping || this.n$C()
        }
        SimulateClickSubtitle() {
            Info_1.Info.IsBuildShipping || this.OnBtnSubtitleSkipClick()
        }
        SimulateClickOption() {
            var t;
            Info_1.Info.IsBuildShipping || this.pvo.ShowOption && (t = ControllerHolder_1.ControllerHolder
                .FlowController.GetRecommendedOption(), t = this.GetOptionList()[t]) && t.OptionClick(!0)
        }
        async Cbn(t, i) {
            var e = t;
            if (e) {
                const o = new CustomPromise_1.CustomPromise;
                var s = () => {
                    i && i(), o.SetResult()
                };
                switch (this.FWs = e.Type, e.Type) {
                    case "Clean":
                        this.tto(!1, !0, void 0, s);
                        break;
                    case "Image":
                        var h = e;
                        this.RemovePhotoAtOnce(), this.tto(!0, !0, h?.ImageAsset, s);
                        break;
                    case "Icon":
                        h = e;
                        this.RemovePhotoAtOnce(), this.tto(!0, !1, h?.ImageAsset, s);
                        break;
                    case "ImageByMcGender":
                        this.RemovePhotoAtOnce(), 1 === ModelManager_1.ModelManager.PlayerInfoModel
                            .GetPlayerGender() ? this.tto(!0, !0, e.ImageAssetMale, s) : 0 === ModelManager_1
                            .ModelManager.PlayerInfoModel.GetPlayerGender() && this.tto(!0, !0, e.ImageAssetFemale,
                                s);
                        break;
                    default:
                        s()
                }
                await o.Promise
            } else "Clean" === this.FWs && this.RemovePhotoAtOnce(), this.FWs = void 0, i && i()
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
        async RemovePhotoAtOnce() {
            this.hto(), this.Reo = 0, this.sto(0), this.Leo = void 0, await this.Teo?.Promise
        }
        uNp(t = !1) {
            return t ? this._Np : this.sCa
        }
        async PreloadOpenBackgroundUi(i, t = !1) {
            if (!this.HasChildViewPreloaded) {
                i.Num() <= 0 && Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:Preload数组数量为空");
                var e = this.uNp(t),
                    s = (this.ibc = new Map, []);
                for (let t = 0; t < i.Num(); t++) {
                    var h = i.Get(t),
                        o = new PlotChildView_1.PlotChildView;
                    this.ibc.set(h, o), s.push(o.PreOpenAsync(e, h))
                }
                await Promise.all(s)
            }
        }
        async PrePreloadOpenBackgroundUi(t, i = !1) {
            this.HasChildViewPreloaded = !0, t.length <= 0 && Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45,
                "Ui预览图:Preload数组数量为空");
            var e = this.uNp(i),
                s = (this.ibc = new Map, []);
            for (const o of t) {
                var h = new PlotChildView_1.PlotChildView;
                this.ibc.set(o, h), s.push(h.PreOpenAsync(e, o))
            }
            await Promise.all(s)
        }
        async OpenBackgroundUi(t, i, e = !0, s = !1) {
            if ("" === t) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:尝试打开预览图但uiName为空");
            else {
                var s = this.uNp(s),
                    h = this.rbc(t);
                if (h) {
                    this.SVu?.Push(h), await h.OpenAsync(s, t, i, e, !0), this.SonUiInclude = h;
                    for (var o = []; this.SVu && 1 < this.SVu?.Size;) {
                        var r = this.SVu.Pop();
                        r && o.push(this.CloseWhichBackgroundUi(r))
                    }
                    await Promise.all(o)
                } else {
                    for (var h = new PlotChildView_1.PlotChildView, n = (this.SVu?.Push(h), await h.OpenAsync(s, t,
                            i, e), this.SonUiInclude = h, []); this.SVu && 1 < this.SVu?.Size;) {
                        var _ = this.SVu.Pop();
                        _ && n.push(this.CloseWhichBackgroundUi(_))
                    }
                    await Promise.all(n)
                }
                this._Tl()
            }
        }
        async OpenBackgroundUiForSeekSpine(t, i, e = !1) {
            if ("" === t) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:尝试打开预览图但uiName为空");
            else {
                var e = this.uNp(e),
                    s = this.rbc(t);
                if (s) {
                    this.SVu?.Push(s), await s.OpenAsyncInArray(e, t, i, !0), this.SonUiInclude = s;
                    for (var h = []; this.SVu && 1 < this.SVu?.Size;) {
                        var o = this.SVu.Pop();
                        o && h.push(this.CloseWhichBackgroundUi(o))
                    }
                    await Promise.all(h)
                } else {
                    for (var s = new PlotChildView_1.PlotChildView, r = (this.SVu?.Push(s), await s
                            .OpenAsyncInArray(e, t, i), this.SonUiInclude = s, []); this.SVu && 1 < this.SVu
                        ?.Size;) {
                        var n = this.SVu.Pop();
                        n && r.push(this.CloseWhichBackgroundUi(n))
                    }
                    await Promise.all(r)
                }
                this._Tl()
            }
        }
        async PlayUiLevelSeq(t) {
            this.SonUiInclude ? void 0 === t ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:名字为空") :
                await this.SonUiInclude.PlayUiLevelSequence(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45,
                    "Ui预览图:不存在的PlotView子界面")
        }
        async CloseBackgroundUiThis() {
            for (var t = []; this.SVu && 0 < this.SVu?.Size;) {
                var i = this.SVu.Pop();
                i && t.push(this.CloseWhichBackgroundUi(i))
            }
            await Promise.all(t), this.SonUiInclude = void 0
        }
        async CloseWhichBackgroundUi(t) {
            t ? (this.obc(t), (t = t) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:tempSonUi为空"),
                await t?.CloseAsync()) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45,
                "Ui预览图:CloseWhichBackgroundUi,但不存在的PlotView子界面")
        }
        CloseSpineAnimation(t, i = 0) {
            t && (this.SonUiInclude ? this.SonUiInclude.CloseSpineAnimation(t, i) : Log_1.Log.CheckInfo() && Log_1
                .Log.Info("Plot", 45, "Ui预览图:不存在的PlotView子界面，关闭失败"))
        }
        PlaySonUiSpine(t, i = !0, e = !1, s = 0) {
            t ? this.SonUiInclude ? this.SonUiInclude.PlaySpineAnimation(t, i, e, s) : (Log_1.Log.CheckInfo() &&
                    Log_1.Log.Info("Plot", 45, "Ui预览图:不存在的PlotView子界面,已加入队列"), (s = new SpineQueueInfo)
                    .Name = t, s.NeedLoop = i, s.Freeze = e, s.MixDuration = 0, this.hTl?.Push(s)) : Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:SpineName为空")
        }
        PlaySonUiSpineInArray(i) {
            if (i.Num() <= 0) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:spineArray为空");
            else if (this.SonUiInclude)
                for (let t = 0; t < i.Num(); t++) this.SonUiInclude.PlaySpineAnimation(i.Get(t)
                    .Name, i.Get(t)
                    .NeedLoop);
            else {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:不存在的PlotView子界面,已加入队列");
                for (let t = 0; t < i.Num(); t++) {
                    var e = i.Get(t),
                        s = new SpineQueueInfo;
                    s.Name = e.Name, s.NeedLoop = e.NeedLoop, this.hTl?.Push(s)
                }
            }
        }
        UpdateSpineForQte(t) {
            this.SonUiInclude || Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45,
                "Ui预览图:不存在的PlotView子界面,已加入队列"), this.SonUiInclude?.UpdateFrozenSpine(t)
        }
        ManualUpdateNiagara(t, i) {
            t && 0 !== t.length && (this.SonUiInclude || Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45,
                "Ui预览图:不存在的PlotView子界面,已加入队列"), this.SonUiInclude?.ManualUpdateNiagara(t, i))
        }
        RestoreFreezeSpine(t, i = !1) {
            this.SonUiInclude || Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45,
                "Ui预览图:不存在的PlotView子界面,已加入队列"), this.SonUiInclude?.RestoreFreezeSpine(t, i)
        }
        RegisterCallback(t) {
            this.SonUiInclude ? this.SonUiInclude.FiniteSpineEndCallback = t : Log_1.Log.CheckError() && Log_1.Log
                .Error("Plot", 45, "Ui预览图:不存在的PlotView子界面")
        }
        _Tl() {
            if (this.hTl && this.SonUiInclude)
                for (; 0 < this.hTl.Size;) {
                    if (!this.hTl.Front) {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:Queue播放但Spine队列异常");
                        break
                    }
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:Queue播放", ["name", this.hTl.Front]),
                        this.SonUiInclude.PlaySpineAnimation(this.hTl.Front.Name, this.hTl.Front.NeedLoop, this.hTl
                            .Front.Freeze, this.hTl.Front.MixDuration), this.hTl.Pop()
                }
        }
        rbc(s) {
            if (this.ibc) {
                let e = void 0;
                return this.ibc.forEach((t, i) => {
                    i === s && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45,
                        "Ui预览图:FindSonViewInMap 找到对应的预制体", ["key", i], ["son", t]), e = t)
                }), e
            }
        }
        obc(s) {
            if (this.ibc) {
                let e = void 0;
                this.ibc.forEach((t, i) => {
                    s === t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45,
                        "Ui预览图:DeleteSonViewInMap 找到对应的预制体", ["key", i], ["son", t]), e = i)
                }), e && this.ibc.delete(e)
            }
        }
        SetIconBySequence(t, i, e) {
            t ? (this.yNc = !0, this.SNc = e, this.Eeo?.SetTexture(i), this.Eeo?.SetUIActive(!0), this.Seo
                ?.SetUIActive(!0)) : (this.yNc = !1, this.SNc = void 0, this.SetTextureByPath(DEFAULT_PATH, this
                .Eeo), this.Eeo?.SetUIActive(!1), this.Seo?.SetUIActive(!1))
        }
        n$C() {
            var t = ModelManager_1.ModelManager.PlotModel.ShouldShowDebugInfoOnView,
                i = this.GetText(42);
            i && (i.SetUIActive(t), t) && (t = ControllerHolder_1.ControllerHolder.SequenceController
                .GetCurrentSequenceDebugInfo(), i.SetText(t))
        }
    }(exports.PlotSubtitleView = PlotSubtitleView)
    .tMo = Stats_1.Stat.Create("HandleSubtitleAudio");
//# sourceMappingURL=PlotSubtitleView.js.map
