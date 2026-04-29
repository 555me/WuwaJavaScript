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
    PlotController_1 = require("../../Plot/PlotController"),
    PlotDefine_1 = require("../../Plot/PlotDefine"),
    PlotChildView_1 = require("../../Plot/PlotView/PlotChildView"),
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
        this.Cvo = new SequenceDefine_1.PlotSubtitleConfig, this.HasOption = !1, this.ShowAllText = !1, this.ShowOption = !1, this.Skip = !1, this.EnableSkipTime = 0, this.NeedDelay = !1, this.StartFinish = !1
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
        this.HasSubtitle() && (this.HasOption = 0 < (this.CurrentConfig.Options?.length ?? 0) || "SystemOption" === this.CurrentConfig.Type, this.ShowAllText = !1, this.ShowOption = !1, this.EnableSkipTime = TimeUtil_1.TimeUtil.GetServerTimeStamp() + this.Cvo.GuardTime, this.NeedDelay = 0 < this.Cvo.AutoPlayDelay, this.StartFinish = !1)
    }
    Clear() {
        this.Cvo.Clear(), this.HasOption = !1, this.ShowAllText = !1, this.ShowOption = !1, this.Skip = !1, this.EnableSkipTime = 0, this.NeedDelay = !1, this.StartFinish = !1
    }
}
class PlotSubtitleView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.gvo = "", this.OptionKeys = new Array, this.OsList = new Array, this.fvo = "", this.pvo = void 0, this.cZi = void 0, this.mZi = void 0, this.vvo = !1, this.Mvo = new AudioController_1.PlayResult, this.Evo = new AudioController_1.PlayResult, this.Svo = 0, this.r1t = 0, this.yvo = void 0, this.Ivo = void 0, this._eo = void 0, this.qZi = void 0, this.HoverIndex = 0, this.ueo = void 0, this.ceo = void 0, this.meo = !1, this.deo = void 0, this.Fuc = void 0, this.Lrt = !0, this.BRC = !0, this.c$C = !1, this.d$C = void 0, this.Hnt = void 0, this.neo = void 0, this.B8 = "LevelA", this.xSm = "LevelA", this.CurOption = new Array, this.Reo = 0, this.Aeo = !1, this.Sbn = !1, this.xeo = !1, this.weo = void 0, this.Tvo = !1, this.veo = void 0, this.Meo = void 0, this.Eeo = void 0, this.Seo = void 0, this.Ieo = void 0, this.Teo = void 0, this.Leo = void 0, this.FWs = void 0, this.sCa = void 0, this.Egp = void 0, this.SonUiInclude = void 0, this.ibc = void 0, this.QMa = void 0, this.hTl = void 0, this.SVu = void 0, this.Bxm = void 0, this.vxm = 0, this.yxm = 0, this.Sxm = -1, this.Mxm = !1, this.YZt = new PlotTextLogic_1.PlotAudioDelegate, this.Lvo = void 0, this.Qsu = void 0, this.V0p = !0, this.H0p = !0, this.j0p = !0, this.Nra = 0, this.Y2n = void 0, this.HasChildViewPreloaded = !1, this.Lef = !1, this.TRn = () => {
            this.meo || (this.ceo.SetActive(!1), this.Bxm.GetRootComponent().SetUIActive(!1))
        }, this.beo = () => {
            var t = new PlotOptionItem_1.PlotOptionItem(this);
            return t.BindOnHover(this.qeo), t
        }, this.qeo = t => {
            this.neo?.SetSelectedDisplay(!1), (this.neo = t).SetSelectedDisplay(!0)
        }, this.$0p = new Map, this.Xkm = (t, i = !0, s = "Default") => {
            t ? this.$0p.delete(s) : this.$0p.set(s, i), this.W0p()
        }, this.owt = t => {
            t *= 1e3;
            t > TimerSystem_1.MIN_TIME && t < TimerSystem_1.MAX_TIME && (this.GetExtendToggle(0).RootUIComp.SetUIActive(!1), this.GetButton(16).RootUIComp.SetUIActive(!1), this.Fuc.EnableReviewButton(!1), this.GetButton(1).RootUIComp.SetUIActive(!1), TimerSystem_1.TimerSystem.Delay(() => {
                this.Neo()
            }, t))
        }, this.tu1 = () => {
            this.HQc(!0)
        }, this.EI1 = () => {
            this.HQc(!1)
        }, this.kRC = (t, i) => {
            if (InputManager_1.InputManager.IsImmersiveMouseModeEnabled()) {
                if (i) this.c$C = !1, void 0 !== this.d$C && TimerSystem_1.TimerSystem.Has(this.d$C) && (TimerSystem_1.TimerSystem.Remove(this.d$C), this.d$C = void 0);
                else if (!this.Lrt) return void(this.c$C = !0);
                (i || ModelManager_1.ModelManager.PlotModel.PlotConfig.IsAutoPlay) && this.BRC !== i && this.m$C(i)
            }
        }, this.Etl = (t, i) => {
            var s;
            "LevelB" === this.xSm && ModelManager_1.ModelManager.PlotModel.IsUsingNewLevelBStyle() && (s = this.GetItem(41)) && s.SetAnchorOffsetY(this.CCp(i))
        }, this.Dvo = t => {
            this.gto(!1, !1), this.deo?.AddSummary(t.TalkOutline)
        }, this.Rvo = () => {
            this.Neo()
        }, this.t2e = () => {
            ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("UI点击跳过(PlotSubtitleView)")
        }, this.Uvo = t => {
            this.GetItem(22).SetUIActive(t)
        }, this.OnBtnSubtitleSkipClick = () => {
            "LevelB" !== this.xSm || !this.pvo.HasSubtitle() || "CenterText" === this.CurrentSubtitle?.Type || this.pvo.ShowOption || this.pvo.Skip || (this.vvo ? (this.Avo(), AudioSystem_1.AudioSystem.PostEvent(CLICK_AUDIO_EVENT)) : this.pvo.EnableSkipTime > TimeUtil_1.TimeUtil.GetServerTimeStamp() || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "点击字幕", ["offset", this.mZi.GetSelectorOffset()]), this.pvo.ShowAllText || 0 === this.mZi.GetSelectorOffset() ? (this.Pvo(), AudioSystem_1.AudioSystem.PostEvent(CLICK_AUDIO_EVENT)) : this.xvo()))
        }, this.OnBtnAutoClick = () => {
            let t = !1;
            var i = !ModelManager_1.ModelManager.PlotModel.PlotConfig.IsAutoPlay;
            ModelManager_1.ModelManager.PlotModel.PlotConfig.IsAutoPlay = i, (ModelManager_1.ModelManager.PlotModel.PlotConfig.IsAutoPlayCache = i) ? (this.GetItem(14).SetUIActive(!0), t = !0) : this.GetItem(14).SetUIActive(!1), t && ModelManager_1.ModelManager.SequenceModel.IsPlaying && ModelManager_1.ModelManager.SequenceModel.IsPaused && (this.pvo.HasSubtitle() && this.pvo.HasOption || this.Avo())
        }, this.zeo = () => {
            this.HQc(!0), this.fha()
        }, this.cCa = () => {
            this.HQc(!1), this.pha()
        }, this.Zeo = () => {
            this.fha(), this.Lrt = !1, this.HQc(!0)
        }, this.DZ_ = () => {
            ControllerHolder_1.ControllerHolder.FlowController.OpenPlotReviewView() && (this.fha(), this.HQc(!0))
        }, this.FQe = t => {
            "PlotReviewView" === t && AudioSystem_1.AudioSystem.PostEvent(PlotDefine_1.PLOT_REVIEW_ENTER_AUDIO_EVENT)
        }, this.$Ge = t => {
            "PlotReviewView" === t && (AudioSystem_1.AudioSystem.PostEvent(PlotDefine_1.PLOT_REVIEW_EXIT_AUDIO_EVENT), this.Lrt = !0, this.HQc(!1), this.pha())
        }, this.Txm = () => {
            this.bxm(!1)
        }, this.Geo = () => {
            this.neo?.SetSelectedDisplay(!1);
            var i = this.ceo.GetDisplayGridEndIndex();
            for (let t = 0; t <= i; t++) {
                var s = this.ceo.GetLayoutItemByIndex(t);
                if (s?.GetActive() && !(t < i && s.CheckToggleGray())) return this.neo = s, this.neo?.SetSelectedDisplay(!0), void UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(this.neo.GetToggleItem().GetRootComponent(), !0)
            }
        }, this.Qzi = t => {
            this.RootItem.SetUIActive(!t)
        }, this.lei = t => {
            this.r1t += t, this.Lvo = TimerSystem_1.TimerSystem.Delay(this.wvo, this.r1t)
        }, this.wvo = () => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "音频播放定时器结束"), this.Lvo = void 0, this.pvo?.HasSubtitle() && (!this.pvo.ShowOption && this.pvo.NeedDelay && this.pvo.StartFinish ? (this.pvo.NeedDelay = !1, this.Qsu = TimerSystem_1.TimerSystem.Delay(this.Ksu, this.pvo.CurrentAutoPlayDelayTime)) : this.vvo && !this.pvo.ShowOption && this.Bvo() && this.Avo())
        }, this.Ksu = () => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "自动播放延时定时器结束"), this.Qsu = void 0, this.vvo && this.Avo()
        }, this.Fbn = 0, this.Vbn = 0, this.Hbn = void 0, this.jbn = void 0, this.Wbn = () => {
            this.Y2n = void 0, this.Kbn();
            var i = this.GetScrollView(25),
                s = this.GetItem(26);
            if (i) {
                var e = this.GetText(5),
                    h = e.GetTextRenderSize().Y,
                    i = i.RootUIComp?.GetHeight() ?? this.Nra;
                if (s?.SetHeight(i + OPTIONHEIGHT_OFFSET), !(h <= i)) {
                    s = this.Qbn();
                    let t = CommonParamById_1.configCommonParamById.GetIntConfig("PlotAutoScrollDelayCharNum") ?? DEFAULT_AUTO_SCROLL_DELAY_CHAR_NUM;
                    h = e.GetDisplayCharLength(), i = (h <= t && (t = e.GetRenderLineCharNum(0)), (t = Math.min(t, Math.max(h - 1, 1))) / s * CommonDefine_1.MILLIONSECOND_PER_SECOND), e = Math.max(h - t, 1);
                    this.Fbn = e / s * CommonDefine_1.MILLIONSECOND_PER_SECOND, this.jbn = TimerSystem_1.GameplayTimerSystem.Delay(this.Xbn, i)
                }
            }
        }, this.Xbn = () => {
            this.Vbn = 0;
            this.Hbn = TimerSystem_1.GameplayTimerSystem.Forever(() => {
                var t = this.Vbn / this.Fbn;
                this.GetScrollView(25)?.SetScrollProgress(t), 1 <= t && TimerSystem_1.GameplayTimerSystem.Has(this.Hbn) && TimerSystem_1.GameplayTimerSystem.Remove(this.Hbn), this.Vbn += 100
            }, 100)
        }, this.keo = t => {
            this.pvo.HasSubtitle() ? ControllerHolder_1.ControllerHolder.FlowController.LogError("剧情Seq字幕重复触发", ["curId", this.pvo.CurrentConfig.Id], ["newId", t.Subtitles.Id]) : (this.bvo(), this.pvo.Clear(), this.pvo.SetCurrentSubtitle(t), this.Cbn(t?.Subtitles?.BackgroundConfig, () => {
                this.qvo()
            }))
        }, this.R1u = void 0, this.Gvo = t => {
            var i = this.pvo.Skip;
            this.eMo(), this.kvo(), i ? this.Nvo() : this.vvo && this.Avo()
        }, this.rAt = t => {
            this.OpenParam?.HideAllUi || !t || this.Lrt || (this.Lrt = !0, this.pha(), this.HQc(!1), this.g$C())
        }, this.eto = (t, i) => {
            this.OpenParam?.HideAllUi || 0 !== i.TouchType || this.Lrt || (this.Lrt = !0, this.pha(), this.g$C())
        }, this.Ovo = (t, i) => {
            this.pvo.StartFinish = !0, this.pvo.HasSubtitle() && this.CurrentSubtitle.Id === t && (i ? this.pvo.HasOption ? this.pvo.Skip = !0 : (this.kvo(), this.Nvo()) : this.pvo.ShowOption ? this.Fvo() : this.pvo.HasOption ? (this.Vvo(), this.Fvo()) : "LevelB" === this.B8 && this.pvo.NeedDelay && "CenterText" !== this.pvo.CurrentConfig.Type ? (this.Fvo(), this.Xsu(), this.Qsu = TimerSystem_1.TimerSystem.Delay(this.Ksu, this.pvo.CurrentAutoPlayDelayTime)) : (t = TimeUtil_1.TimeUtil.GetServerTimeStamp(), "LevelB" === this.B8 && (!this.Bvo() || this.Lvo) && this.pvo.EnableSkipTime <= t ? this.Fvo() : (this.bvo(), this.kvo())))
        }, this.Hvo = () => {
            this.pvo.HasSubtitle() && (this.bvo(), this.kvo(), this.jvo(), this.Wvo())
        }, this.Kvo = (t, i, s) => {
            var e;
            t ? (t = PlotAudioById_1.configPlotAudioById.GetConfig(i)) ? (e = ExternalSourceSettingById_1.configExternalSourceSettingById.GetConfig(t.ExternalSourceSetting), t = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(t), AudioController_1.AudioController.PostEventByExternalSourcesByUi(e.SubtitleEvent, t, e.SubtitleSrc, this.Evo, void 0, 0, void 0)) : ControllerHolder_1.ControllerHolder.FlowController.LogError("读取语音配置为空", ["audioKey", i]) : this.Wvo()
        }, this.tto = async (t, i, s, e) => {
            this.ito(), this.Aeo = t, this.weo = i, t ? i ? await this.FadeInBgPhoto(s, e) : await this.FadeInBgPhotoMiddle(s, e) : (this.weo = !0, await this.FadeOutBgPhoto(), this.weo = !1, await this.FadeOutBgPhotoMiddle(), e && e())
        }, this.sto = t => {
            this.Reo < 0 && (this.Reo = 0), this.Reo > FADE_TIME && (this.Reo = FADE_TIME), this.Aeo ? (this.Reo += t, this.weo ? 1 < this.ato() && (this.hto(), this.lto()) : 1 < this._to() && (this.hto(), this.lto())) : (this.Reo -= t, this.weo ? this.ato() <= 0 && (this.hto(), this.lto()) : this._to() <= 0 && (this.hto(), this.lto()))
        }, this.lto = () => {
            this.weo ? this.Aeo && this.Teo ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45, "Plot图片FadeIn结束"), this.xeo && (this.veo.SetTexture(this.Meo.GetTexture()), this.Meo.SetAlpha(0)), this.Teo.SetResult(!0), this.Teo = void 0, this.xeo = !0) : !this.Aeo && this.Ieo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45, "Plot图片FadeOut结束"), this.Ieo.SetResult(!0), this.Ieo = void 0, this.SetTextureByPath(DEFAULT_PATH, this.veo), this.xeo = !1) : this.Aeo && this.Teo ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45, "Plot Middle图片FadeIn结束"), this.xeo, this.Teo.SetResult(!0), this.Teo = void 0, this.xeo = !0) : !this.Aeo && this.Ieo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45, "Plot Middle图片FadeOut结束"), this.Seo?.SetUIActive(!1), this.Ieo.SetResult(!0), this.Ieo = void 0, this.SetTextureByPath(DEFAULT_PATH, this.Eeo), this.xeo = !1), this.Leo && this.Leo()
        }, this.yNc = !1, this.SNc = void 0
    }
    gto(t, i = !0) {
        t !== this.Tvo && ((this.Tvo = t) ? (this.GetSprite(9).SetUIActive(!0), i && (this.UiViewSequence.StopSequenceByKey("PlotClose"), this.PlaySequence("PlotStart"))) : i ? (this.UiViewSequence.StopSequenceByKey("PlotStart"), this.PlaySequence("PlotClose")) : this.GetSprite(9).SetUIActive(!1))
    }
    get Options() {
        return this.ceo?.GetLayoutItemList()
    }
    get CurrentSubtitle() {
        return this.pvo?.CurrentConfig
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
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
            [15, UE.UIText],
            [16, UE.UIButtonComponent],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UISprite],
            [20, UE.UITexture],
            [21, UE.UITexture],
            [22, UE.UIItem],
            [23, UE.UITexture],
            [24, UE.UISprite],
            [25, UE.UIScrollViewComponent],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [30, UE.UIItem],
            [31, UE.UIButtonComponent],
            [32, UE.UISliderComponent],
            [34, UE.UIItem],
            [35, UE.UIItem],
            [36, UE.UIItem],
            [37, UE.UIItem],
            [38, UE.UIItem],
            [39, UE.UIItem],
            [40, UE.UIText],
            [41, UE.UIItem],
            [42, UE.UIScrollViewComponent],
            [43, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.OnBtnSubtitleSkipClick],
            [0, this.OnBtnAutoClick],
            [16, this.Zeo],
            [31, this.DZ_]
        ]
    }
    OnStart() {
        this.GetButton(2).RootUIComp.SetUIActive(!1), this.deo = new PlotSkipComponent_1.PlotSkipComponent(this.GetButton(2), this.t2e, this.zeo, void 0, this.cCa), this.deo.EnableSkipButton(!1), this.GetText(40)?.SetUIActive(!1), this.GetButton(31).RootUIComp.SetUIActive(!1), this.Fuc = new PlotReviewComponent_1.PlotReviewComponent(this.GetButton(31), this.DZ_), this.Fuc.EnableReviewButton(!1), this.GetSprite(19).SetAlpha(0), this.pvo = new SubtitleInfo, this.ceo = new GenericLayout_1.GenericLayout(this.GetLayoutBase(7), this.beo, this.GetItem(6).GetOwner()), this.ceo.SetActive(!1), this.meo = !1, this.cZi = this.GetItem(8).GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), this.mZi = this.GetItem(8).GetOwner().GetComponentByClass(UE.UIEffectTextAnimation.StaticClass()), this.GetItem(6).SetUIActive(!1), this.GetItem(22).SetUIActive(!1), this.Bxm = this.GetSlider(32), this.Bxm.GetRootComponent().SetUIActive(!1), this.Tvo = !1, this.GetSprite(9).SetUIActive(!1), this._eo = this.GetItem(17);
        this.GetButton(1).RootUIComp.GetOwner().GetComponentByClass(UE.UIDraggableComponent.StaticClass()).SetActive(!1), this.Yeo(!1), this.Cto(!1), this.Neo(), this.vvo = !1, this.AddScreenEffectPlotRoot(), this.Lrt = !0, this.YZt.Init(this.lei), this.UiViewSequence.AddSequenceFinishEvent("ChoiceClose", this.TRn);
        var t = this.GetScrollView(25),
            t = (t?.SetCanScroll(!1), t?.SetRayCastTargetForScrollView(!1), this.Nra = t?.RootUIComp?.GetHeight() ?? 174, this.Reo = 0, this.veo = this.GetTexture(20), this.veo && this.veo.SetAlpha(0), this.Meo = this.GetTexture(21), this.Meo && this.Meo.SetAlpha(0), this.Eeo = this.GetTexture(23), this.Eeo && this.Eeo.SetAlpha(0), this.Seo = this.GetSprite(24), this.Seo && this.Seo.SetUIActive(!1), this.sCa = this.GetItem(29), this.Egp = this.GetItem(43), this.GetItem(30).SetUIActive(!1), this.Est(34), this.Est(35), this.Est(36), this.Est(37), this.Est(38), this.Est(39), this.OpenParam);
        t?.HideAllUi && this.Zeo(), this.SVu?.Clear(), this.SVu = new Queue_1.Queue, this.hTl?.Clear(), this.hTl = new Queue_1.Queue
    }
    ResetSubtitle() {
        this.GetScrollView(25)?.SetScrollProgress(0), this.Y2n?.Remove(), this.Y2n = void 0, this.Kbn(), this.GetText(4).SetText(""), this.GetText(4).SetUIActive(!1), this.GetText(15).SetText(""), this.GetText(15).SetUIActive(!1), this.GetItem(11).SetUIActive(!1), this.GetText(5).SetText(""), this.GetText(12).SetText(""), this.GetText(5).SetUIActive(!1), this.GetText(12).SetUIActive(!1)
    }
    OnAfterShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange, this.Info.Name, !0)
    }
    async OnPlayingStartSequenceAsync() {
        this.OpenParam?.DisableAnim || await this.PlaySequenceAsync("Start01", !0)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange, this.Info.Name, !1), this.QMa?.Remove(), this.QMa = void 0, this.GetItem(30).SetUIActive(!1), this.c$C = !1, void 0 !== this.d$C && TimerSystem_1.TimerSystem.Has(this.d$C) && (TimerSystem_1.TimerSystem.Remove(this.d$C), this.d$C = void 0)
    }
    async OnPlayingCloseSequenceAsync() {
        this.OpenParam?.DisableAnim || await this.PlaySequenceAsync("Close01", !0)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.PlotModel.OptionEnable = !0, this.YZt.Clear(), this.deo?.OnClear(), this.deo = void 0, this.Fuc?.OnClear(), this.Fuc = void 0, this.Ieo = void 0, this.Teo = void 0, this.SetTextureByPath(DEFAULT_PATH, this.veo), this.SetTextureByPath(DEFAULT_PATH, this.Meo), this.SetTextureByPath(DEFAULT_PATH, this.Eeo), this.xeo = !1, this.Reo = 0, this.hto(), this.RemoveScreenEffectPlotRoot(), this.Y2n?.Remove(), this.Y2n = void 0, this.Kbn(), this.Qvo(), this.b1u(!1), this.jvo(), this.Xsu(), this.Wvo(), this.Xvo(), this.ibc?.clear(), this.ibc = void 0, this.SonUiInclude = void 0, this.hTl?.Clear(), this.hTl = void 0, this.SVu?.Clear(), this.SVu = void 0, this.sCa = void 0
    }
    Yeo(t) {
        ModelManager_1.ModelManager.PlotModel.CanClick = t, this._eo?.SetUIActive(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.NavigationRefreshPlotNextPage, t)
    }
    Cto(t) {
        this.GetItem(18).SetUIActive(t), "LevelB" === this.xSm && ControllerHolder_1.ControllerHolder.TermExplanationController.SetEnableHyperLink(this.GetText(5), !t)
    }
    Neo() {
        var t = ModelManager_1.ModelManager.PlotModel.PlotConfig,
            i = t.CanPause;
        this.V0p = i, this.H0p = i, this.j0p = i, this.xSm = t.SubtitleLevel, this.B8 = t.PlotLevel, this.GetExtendToggle(0).RootUIComp.SetUIActive(this.V0p), this.GetButton(16).RootUIComp.SetUIActive(this.H0p), this.Fuc.EnableReviewButton(this.j0p), this.GetButton(1).RootUIComp.SetUIActive("LevelB" === this.xSm), this.Oeo(), this.ResetSubtitle(), this.$0p.clear()
    }
    Oeo() {
        var t = this.GetExtendToggle(0);
        ModelManager_1.ModelManager.PlotModel.PlotConfig.IsAutoPlay ? (t.SetToggleState(0), this.GetItem(14).SetUIActive(!0)) : (t.SetToggleState(1), this.GetItem(14).SetUIActive(!1))
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotConfigChanged, this.Rvo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HidePlotUi, this.Qzi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputAnyKey, this.rAt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotDoingTextShow, this.Uvo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotStartShowTalk, this.Dvo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this.$Ge), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTermExplanationViewOpening, this.tu1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTermExplanationViewClosed, this.EI1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotSequencePlay, this.owt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EnableInteractPlot, this.Xkm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnImmersiveInputStateChange, this.kRC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange, this.Etl), SequenceController_1.SequenceController.Event.Add(UiAssistant_1.ESequenceEventName.UpdateSeqSubtitle, this.keo), SequenceController_1.SequenceController.Event.Add(UiAssistant_1.ESequenceEventName.HandlePlotOptionSelected, this.Gvo), SequenceController_1.SequenceController.Event.Add(UiAssistant_1.ESequenceEventName.HandleSeqSubtitleEnd, this.Ovo), SequenceController_1.SequenceController.Event.Add(UiAssistant_1.ESequenceEventName.HandleSubSequenceStop, this.Hvo), SequenceController_1.SequenceController.Event.Add(UiAssistant_1.ESequenceEventName.HandleIndependentSeqAudio, this.Kvo), this.deo.AddEventListener(), InputDistributeController_1.InputDistributeController.BindTouch(InputMappingsDefine_1.touchIdMappings.Touch1, this.eto);
        var t = this.GetItem(3);
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlink(this.GetText(5), 0, 1, 3, t, () => {
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(TIPS)
        })
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotConfigChanged, this.Rvo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.HidePlotUi, this.Qzi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputAnyKey, this.rAt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotDoingTextShow, this.Uvo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotStartShowTalk, this.Dvo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTermExplanationViewOpening, this.tu1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTermExplanationViewClosed, this.EI1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequencePlay, this.owt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EnableInteractPlot, this.Xkm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnImmersiveInputStateChange, this.kRC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange, this.Etl), SequenceController_1.SequenceController.Event.Remove(UiAssistant_1.ESequenceEventName.UpdateSeqSubtitle, this.keo), SequenceController_1.SequenceController.Event.Remove(UiAssistant_1.ESequenceEventName.HandlePlotOptionSelected, this.Gvo), SequenceController_1.SequenceController.Event.Remove(UiAssistant_1.ESequenceEventName.HandleSeqSubtitleEnd, this.Ovo), SequenceController_1.SequenceController.Event.Remove(UiAssistant_1.ESequenceEventName.HandleSubSequenceStop, this.Hvo), SequenceController_1.SequenceController.Event.Remove(UiAssistant_1.ESequenceEventName.HandleIndependentSeqAudio, this.Kvo), this.deo.RemoveEventListener(), InputDistributeController_1.InputDistributeController.UnBindTouch(InputMappingsDefine_1.touchIdMappings.Touch1, this.eto), ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(5))
    }
    W0p() {
        var t = 0 < this.$0p.size;
        let i = !1;
        for (const s of this.$0p.values())
            if (s) {
                i = !0;
                break
            } t = !t;
        this.HQc(!t), this.GetExtendToggle(0).RootUIComp.SetUIActive(t && this.V0p), this.GetButton(16).RootUIComp.SetUIActive(t && this.H0p), this.Fuc.EnableReviewButton(t && this.j0p), this.deo.EnableSkipButton(t), this.GetButton(1).RootUIComp.SetUIActive(!i)
    }
    CCp(t) {
        return 2 === t ? -60 : 3 === t ? 0 : -80
    }
    m$C(t) {
        this.BRC = t, this.deo && this.deo.UpdateImmersiveInputWakeState(this.BRC), this.Fuc && this.Fuc.UpdateImmersiveInputWakeState(this.BRC), this.JCC(this.BRC)
    }
    g$C() {
        this.c$C && (this.c$C = !1, ModelManager_1.ModelManager.PlotModel.PlotConfig.IsAutoPlay) && (void 0 !== this.d$C && TimerSystem_1.TimerSystem.Has(this.d$C) && TimerSystem_1.TimerSystem.Remove(this.d$C), this.d$C = TimerSystem_1.TimerSystem.Delay(() => {
            this.d$C = void 0, this.m$C(!1)
        }, PLOT_AUTO_HIDE_MOUSE_DELAY))
    }
    Est(t) {
        var i = [],
            s = this.GetItem(t).GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass()),
            e = s.Num();
        for (let t = 0; t < e; t++) i.push(s.Get(t));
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
    JCC(t) {
        var i = ModelManager_1.ModelManager.PlotModel.PlotConfig.CanPause;
        t && i ? (this.StopTweenAnim(39), this.bnt(38)) : (this.StopTweenAnim(38), this.bnt(39)), this.deo && (i = this.deo.IsSkipButtonEnabled(), t && i ? (this.StopTweenAnim(35), this.bnt(34)) : (this.StopTweenAnim(34), this.bnt(35))), this.Fuc && (i = this.Fuc.IsReviewButtonEnabled(), t && i ? (this.StopTweenAnim(37), this.bnt(36)) : (this.StopTweenAnim(36), this.bnt(37)))
    }
    HQc(t) {
        t ? (this.Lef = !0, ModelManager_1.ModelManager.PlotModel.PlotConfig.IsAutoPlay = !1, this.Oeo()) : (this.Lef = !1, (t = ModelManager_1.ModelManager.PlotModel.PlotConfig).IsAutoPlay = t.IsAutoPlayCache, this.Oeo(), t.IsAutoPlay && ModelManager_1.ModelManager.SequenceModel.IsPlaying && ModelManager_1.ModelManager.SequenceModel.IsPaused && (this.pvo.HasSubtitle() && this.pvo.HasOption || this.Avo()))
    }
    xvo() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "第一次点击，显示完整字幕"), this.Y2n?.Remove(), this.Y2n = void 0, this.Kbn(), this.GetScrollView(25)?.SetScrollProgress(1), this.cZi.Stop(), this.mZi.SetSelectorOffset(0), this.pvo.EnableSkipTime = TimeUtil_1.TimeUtil.GetServerTimeStamp() + TIME_SKIP_SEQ, this.pvo.ShowAllText = !0, this.pvo.HasOption && this.Vvo()
    }
    Pvo() {
        this.pvo.HasOption ? this.pvo.ShowOption || this.Vvo() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "第二次点击，跳到下一个镜头或字幕"), ControllerHolder_1.ControllerHolder.SequenceController.FinishSubtitle(this.CurrentSubtitle.Id))
    }
    fha() {
        this.GetItem(27)?.SetUIActive(!1), this.GetItem(28)?.SetUIActive(!1)
    }
    pha() {
        this.GetItem(27)?.SetUIActive(!0), this.GetItem(28)?.SetUIActive(!0)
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
                this.Yvo(), this.Jvo(this.fvo, this.pvo.CurrentDelayTime, this.pvo.CurrentAudioTransitionDuration), this.zvo()
        }
    }
    Zvo() {
        this.ResetSubtitle(), this.jvo(), this.Yeo(!1), this.Cto(!1), this.Xvo(), this.pvo.Clear()
    }
    Vvo() {
        var t;
        this.pvo?.HasOption && (t = this.GetItem(41), "LevelB" === this.xSm && ModelManager_1.ModelManager.PlotModel.IsUsingNewLevelBStyle() ? t && t.SetAnchorOffsetY(this.CCp(Info_1.Info.InputControllerMainType)) : t && t.SetAnchorOffsetY(0), "SystemOption" === this.CurrentSubtitle.Type ? (ControllerHolder_1.ControllerHolder.PlotController.ShowSystemOption(this.CurrentSubtitle, t => {
            SequenceController_1.SequenceController.SelectOption(t, this.CurrentSubtitle.Id)
        }), this.pvo.ShowOption = !0, this.zvo()) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "显示选项", ["id", this.CurrentSubtitle?.Id]), ModelManager_1.ModelManager.PlotModel.OptionEnable = !0, this.pvo.ShowOption = !0, this.SetOptionsShow(!0), this.CurOption = this.jeo(this.CurrentSubtitle.Options), this.ceo.RefreshByData(this.CurOption, this.Geo), this.zvo(), this.Rxm()))
    }
    jeo(i) {
        var s = new Array;
        for (let t = 0; t < i.length; t++) {
            var e = i[t],
                h = ModelManager_1.ModelManager.PlotModel.CheckOptionCondition(e, t, this.CurrentSubtitle);
            (h || e.OptionLockTip) && (e = {
                Config: e,
                ConditionCheck: h,
                OnClick: this.Txm
            }, s.push(e))
        }
        return s
    }
    Rxm() {
        var t;
        this.CurOption && this.CurrentSubtitle?.TimeLimitOptionGroup && "Default" === this.CurrentSubtitle.TimeLimitOptionGroup.Style.Type && ((t = this.CurrentSubtitle.TimeLimitOptionGroup.Style).TimeLimit <= 0 || t.TimeoutOptionIndex >= this.CurrentSubtitle.Options.length || t.TimeoutOptionIndex < 0 ? ControllerHolder_1.ControllerHolder.FlowController.LogError("限时选项配置错误") : (this.Sxm = t.TimeoutOptionIndex, this.vxm = t.TimeLimit * CommonDefine_1.MILLIONSECOND_PER_SECOND, this.yxm = 0, this.Bxm.GetRootComponent().SetUIActive(!0), this.Bxm.SetValue(1), this.Mxm = !0))
    }
    bxm(t = !1) {
        var i;
        this.Mxm && (this.Mxm = !1, t && ((i = this.Options.find(t => t.OptionIndex === this.Sxm)) ? i.OptionClick() : (ModelManager_1.ModelManager.PlotModel.MarkGrayOption(this.CurrentSubtitle.Id, this.Sxm), ControllerHolder_1.ControllerHolder.SequenceController.SelectOption(this.Sxm, this.CurrentSubtitle.Id))), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[Subtitle] 限时选项完成", ["id", this.CurrentSubtitle.Id], ["bSelected", t]), this.vxm = 0, this.yxm = 0, this.Sxm = -1)
    }
    eMo() {
        this.ito()
    }
    Jvo(t, i, s) {
        StringUtils_1.StringUtils.IsEmpty(t) || (PlotSubtitleView.tMo.Start(), (t = StringUtils_1.StringUtils.IsEmpty(t) ? void 0 : PlotAudioById_1.configPlotAudioById.GetConfig(t)) && (this.Ivo = t, this.Svo = TimeUtil_1.TimeUtil.GetServerTimeStamp() + i, this.iMo()), PlotSubtitleView.tMo.Stop())
    }
    zvo() {
        var t;
        this.Xvo(), "LevelB" !== this.xSm || !this.pvo.HasSubtitle() || this.pvo.ShowOption ? (this.Yeo(!1), this.Cto(!1)) : (t = this.pvo.EnableSkipTime - TimeUtil_1.TimeUtil.GetServerTimeStamp()) < TimerSystem_1.MIN_TIME ? (this.Yeo(!0), this.Cto(!1)) : (this.Yeo(!1), this.Cto(!0), this.qZi = TimerSystem_1.TimerSystem.Delay(t => {
            this.Yeo(!0), this.Cto(!1), this.qZi = void 0
        }, t))
    }
    Xvo() {
        this.qZi && (TimerSystem_1.TimerSystem.Has(this.qZi) && TimerSystem_1.TimerSystem.Remove(this.qZi), this.qZi = void 0)
    }
    iMo() {
        var t;
        this.Ivo && ((t = this.Svo - TimeUtil_1.TimeUtil.GetServerTimeStamp()) < TimerSystem_1.MIN_TIME ? this.oMo() : this.yvo = TimerSystem_1.TimerSystem.Delay(() => {
            this.Ivo && this.oMo()
        }, t))
    }
    oMo() {
        var t = ExternalSourceSettingById_1.configExternalSourceSettingById.GetConfig(this.Ivo.ExternalSourceSetting),
            i = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(this.Ivo);
        this.YZt.Enable(), this.r1t = this.Ivo.TailTime < 0 ? ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.AudioEndDelay : this.Ivo.TailTime, AudioController_1.AudioController.PostEventByExternalSourcesByUi(t.SubtitleEvent, i, t.SubtitleSrc, this.Mvo, void 0, PlotTextLogic_1.PLAY_FLAG, this.YZt.AudioDelegate)
    }
    jvo() {
        this.Ivo && (SequenceController_1.SequenceController.StopMouthAnim(), this.Lvo?.Remove(), this.Lvo = void 0, this.Svo = 0, this.r1t = 0, this.YZt.Disable(), AudioController_1.AudioController.StopEvent(this.Mvo, !0, AUDIO_FADE_TIME), this.rMo(), this.Ivo = void 0, this.Xsu())
    }
    rMo() {
        void 0 !== this.yvo && (TimerSystem_1.TimerSystem.Has(this.yvo) && TimerSystem_1.TimerSystem.Remove(this.yvo), this.yvo = void 0)
    }
    Xsu() {
        void 0 !== this.Qsu && (TimerSystem_1.TimerSystem.Has(this.Qsu) && TimerSystem_1.TimerSystem.Remove(this.Qsu), this.Qsu = void 0)
    }
    Yvo() {
        var t = this.pvo.CurrentConfig;
        if ("LevelA" === this.xSm) {
            let t = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(this.gvo);
            StringUtils_1.StringUtils.IsEmpty(t) && (ControllerHolder_1.ControllerHolder.FlowController.LogError("字幕为空", ["id", this.gvo]), t = this.gvo), t = this.ParseSubtitle(t), this.GetText(12).SetGameRichText(!0), this.GetText(12).SetText(t), this.GetText(12).SetUIActive(!0), this.GetItem(3).SetAlpha(1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "A级", ["字幕：", t])
        } else {
            var i = this.GetText(4),
                s = this.GetText(15),
                e = this.GetItem(11),
                h = this.GetItem(41),
                o = this.GetScrollView(25)?.GetRootComponent()?.GetOwner()?.GetComponentByClass(UE.UISizeControlByOther.StaticClass()),
                o = ("LevelB" === this.xSm && ModelManager_1.ModelManager.PlotModel.IsUsingNewLevelBStyle() ? (this.gto(!1, !1), this.GetItem(3).SetAlpha(1), i.SetUIActive(!1), s.SetUIActive(!1), e.SetUIActive(!1), o && (o.MinHeight = 60, o.MaxHeight = 194), h && h.SetAnchorOffsetY(this.CCp(Info_1.Info.InputControllerMainType))) : (this.gto(!0), o && (o.MinHeight = 174, o.MaxHeight = 340), h && h.SetAnchorOffsetY(0), "InnerVoice" === t.Style?.Type ? (i.SetUIActive(!1), s.SetUIActive(!1), e.SetUIActive(!1)) : (h = (o = SpeakerById_1.configSpeakerById.GetConfig(t.WhoId)) ? PublicUtil_1.PublicUtil.GetConfigTextByTable(0, o.Id) : void 0, t = o ? PublicUtil_1.PublicUtil.GetConfigTextByTable(1, o.Id) : void 0, e.SetUIActive(!0), StringUtils_1.StringUtils.IsEmpty(h) ? i.SetUIActive(!1) : (i.SetUIActive(!0), i.SetText(h)), StringUtils_1.StringUtils.IsEmpty(t) ? s.SetUIActive(!1) : (s.SetUIActive(!0), s.SetText(t)))), PublicUtil_1.PublicUtil.GetFlowConfigLocalText(this.gvo)),
                o = this.ParseSubtitle(o),
                e = (this.GetText(5).SetGameRichText(!0), this.GetText(5).SetText(o), this.GetText(5).SetUIActive(!0), this.GetText(5).GetDisplayCharLength());
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "B级", ["字幕：", o]), this.cZi && (i = e / ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedSeq, this.mZi.SetSelectorOffset(1), this.cZi.GetPlayTween().duration = i, this.cZi.Play()), this.Y2n?.Remove(), this.Y2n = void 0, this.Y2n = TimerSystem_1.GameplayTimerSystem.Next(() => {
                this.Y2n = TimerSystem_1.GameplayTimerSystem.Next(this.Wbn)
            })
        }
    }
    Qbn() {
        return "LevelC" === this.B8 ? ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedLevelC : ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedLevelD
    }
    Kbn() {
        TimerSystem_1.GameplayTimerSystem.Has(this.Hbn) && TimerSystem_1.GameplayTimerSystem.Remove(this.Hbn), TimerSystem_1.GameplayTimerSystem.Has(this.jbn) && TimerSystem_1.GameplayTimerSystem.Remove(this.jbn), this.Hbn = void 0, this.jbn = void 0
    }
    qvo() {
        this.nMo(), this.sMo(), this.aMo(), this.b1u(!0), this.Veo()
    }
    b1u(t) {
        t ? (this.MZi(this.pvo.CurrentConfig.TalkAkEvent), this.R1u = this.pvo.CurrentConfig.TalkEndAkEvent) : (this.MZi(this.R1u), this.R1u = void 0)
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
            i = ("" !== i ? (t = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(i), t = this.ParseSubtitle(t)) : ControllerHolder_1.ControllerHolder.FlowController.LogError("该字幕没配置对白", ["id", this.pvo.CurrentConfig.Id]), ModelManager_1.ModelManager.PlotModel.CenterText);
        i.Text = t, i.AutoClose = !1, i.TalkAkEvent = this.pvo?.CurrentConfig?.TalkAkEvent, i.UniversalTone = this.pvo?.CurrentConfig?.UniversalTone, PlotController_1.PlotController.HandleShowCenterText(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 35, "Sequence黑幕监听日志-打开黑幕", ["subtitleKey", this.gvo])
    }
    bvo() {
        return !(!this.pvo.HasSubtitle() || "CenterText" !== this.pvo.CurrentConfig.Type || (this.Qvo(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 35, "Sequence黑幕监听日志-关闭黑幕"), 0))
    }
    Qvo() {
        UiManager_1.UiManager.IsViewOpen("PlotTransitionViewPop") && UiManager_1.UiManager.CloseView("PlotTransitionViewPop")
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
        var i, s, e;
        t && (i = (0, AudioSystem_1.parseAudioEventPath)(t.AkEvent)) && (t.Type === IAction_1.EPostAkEvent.Global ? (AudioSystem_1.AudioSystem.PostEvent(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Event", 26, "[PlotSubtitleView][FlowAudio][Global]", ["AkEvent", t?.AkEvent])) : t.Type === IAction_1.EPostAkEvent.Target && (s = t.EntityId, (e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s)) ? (e = e.Entity.GetComponent(1)?.Owner)?.IsValid() ? (AudioSystem_1.AudioSystem.PostEvent(i, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Event", 26, "[PlotSubtitleView][FlowAudio][Entity]", ["EntityID", s], ["AkEvent", t?.AkEvent])) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 26, "未能获取到该实体对应的有效Actor", ["entityId", s]) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 26, "实体不存在", ["entityId", s])))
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
        this.CurOption.length = 0, this.SetOptionsShow(!1)
    }
    SetOptionsShow(t) {
        t !== this.meo && ((this.meo = t) ? (this.ceo.SetActive(!0), this.UiViewSequence.PlaySequence("ChoiceStart"), this.GetItem(30).SetUIActive(!0), this.QMa = TimerSystem_1.TimerSystem.Delay(() => {
            this.GetItem(30).SetUIActive(!1), this.QMa = void 0
        }, ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.ProtectOptionTime)) : (this.UiViewSequence.PlaySequence("ChoiceClose"), this.GetItem(30).SetUIActive(!1), this.QMa?.Remove(), this.QMa = void 0))
    }
    ParseSubtitle(t) {
        return t ? ModelManager_1.ModelManager.PlotModel.PlotTextReplacer.Replace(t) : ""
    }
    Bvo() {
        return !(!this.pvo.HasSubtitle() || "CenterText" !== this.pvo.CurrentConfig.Type) || "LevelA" === this.xSm || ModelManager_1.ModelManager.PlotModel.PlotConfig.IsAutoPlay
    }
    AddScreenEffectPlotRoot() {
        var t = (0, puerts_1.$ref)(void 0),
            i = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance();
        i?.IsValid() && (i.GetScreenEffectPlotRoot(t), this.ueo = (0, puerts_1.$unref)(t), i = this.GetItem(13), this.ueo?.IsValid()) && (this.ueo.K2_AttachRootComponentTo(i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 38, "PlotSubtitleView::AddScreenEffectPlotRoot")
    }
    RemoveScreenEffectPlotRoot() {
        this.ueo?.IsValid() && (this.ueo.K2_DetachFromActor(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 38, "PlotSubtitleView::RemoveScreenEffectPlotRoot"), this.ueo = void 0
    }
    GetOptionList() {
        return this.ceo.GetLayoutItemList()
    }
    OnTick(t) {
        this.Sbn && this.sto(t), this.yNc && (this.Eeo.SetAlpha(this.SNc.Icon透明度), this.Seo.SetAlpha(this.SNc.Icon遮罩透明度)), this.Mxm && !this.Lef && (this.yxm += t, this.Bxm.SetValue(1 - this.yxm / this.vxm), this.yxm >= this.vxm) && this.bxm(!0), Info_1.Info.IsBuildShipping || this.S6C()
    }
    SimulateClickSubtitle() {
        Info_1.Info.IsBuildShipping || this.OnBtnSubtitleSkipClick()
    }
    SimulateClickOption() {
        var t;
        Info_1.Info.IsBuildShipping || this.pvo.ShowOption && (t = ControllerHolder_1.ControllerHolder.FlowController.GetRecommendedOption(), t = this.GetOptionList()[t]) && t.OptionClick(!0)
    }
    async Cbn(t, i) {
        var s = t;
        if (s) {
            const o = new CustomPromise_1.CustomPromise;
            var e = () => {
                i && i(), o.SetResult()
            };
            switch (this.FWs = s.Type, s.Type) {
                case "Clean":
                    this.tto(!1, !0, void 0, e);
                    break;
                case "Image":
                    var h = s;
                    this.RemovePhotoAtOnce(), this.tto(!0, !0, h?.ImageAsset, e);
                    break;
                case "Icon":
                    h = s;
                    this.RemovePhotoAtOnce(), this.tto(!0, !1, h?.ImageAsset, e);
                    break;
                case "ImageByMcGender":
                    this.RemovePhotoAtOnce(), 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? this.tto(!0, !0, s.ImageAssetMale, e) : 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() && this.tto(!0, !0, s.ImageAssetFemale, e);
                    break;
                default:
                    e()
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
        this.Teo = new CustomPromise_1.CustomPromise, this.Aeo = !0, this.Reo = 0, this.xeo ? t ? this.SetTextureByPath(t, this.Meo, void 0, () => {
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
        this.Reo = FADE_TIME, this.Leo = t, this.Ieo = new CustomPromise_1.CustomPromise, this.fto(), await this.Ieo.Promise
    }
    async FadeInBgPhotoMiddle(t, i) {
        this.Teo = new CustomPromise_1.CustomPromise, this.Aeo = !0, this.Reo = 0, t ? this.SetTextureByPath(t, this.Eeo, void 0, () => {
            this.Seo?.SetUIActive(!0), this.Leo = i, this.fto()
        }) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("BlackScreen", 45, "PlotView设置图片,但未找到Path"), this.SetTextureByPath(DEFAULT_PATH, this.Eeo, void 0, () => {
            this.Leo = i, this.fto()
        })), await this.Teo.Promise
    }
    async FadeOutBgPhotoMiddle(t) {
        this.Reo = FADE_TIME, this.Leo = t, this.Ieo = new CustomPromise_1.CustomPromise, this.fto(), await this.Ieo.Promise
    }
    async RemovePhotoAtOnce() {
        this.hto(), this.Reo = 0, this.sto(0), this.Leo = void 0, await this.Teo?.Promise
    }
    Igp(t = !1) {
        return t ? this.Egp : this.sCa
    }
    async PreloadOpenBackgroundUi(i, t = !1) {
        if (!this.HasChildViewPreloaded) {
            i.Num() <= 0 && Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:Preload数组数量为空");
            var s = this.Igp(t),
                e = (this.ibc = new Map, []);
            for (let t = 0; t < i.Num(); t++) {
                var h = i.Get(t),
                    o = new PlotChildView_1.PlotChildView;
                this.ibc.set(h, o), e.push(o.PreOpenAsync(s, h))
            }
            await Promise.all(e)
        }
    }
    async PrePreloadOpenBackgroundUi(t, i = !1) {
        this.HasChildViewPreloaded = !0, t.length <= 0 && Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:Preload数组数量为空");
        var s = this.Igp(i),
            e = (this.ibc = new Map, []);
        for (const o of t) {
            var h = new PlotChildView_1.PlotChildView;
            this.ibc.set(o, h), e.push(h.PreOpenAsync(s, o))
        }
        await Promise.all(e)
    }
    async OpenBackgroundUi(t, i, s = !0, e = !1) {
        if ("" === t) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:尝试打开预览图但uiName为空");
        else {
            var e = this.Igp(e),
                h = this.rbc(t);
            if (h) {
                this.SVu?.Push(h), await h.OpenAsync(e, t, i, s, !0), this.SonUiInclude = h;
                for (var o = []; this.SVu && 1 < this.SVu?.Size;) {
                    var r = this.SVu.Pop();
                    r && o.push(this.CloseWhichBackgroundUi(r))
                }
                await Promise.all(o)
            } else {
                for (var h = new PlotChildView_1.PlotChildView, n = (this.SVu?.Push(h), await h.OpenAsync(e, t, i, s), this.SonUiInclude = h, []); this.SVu && 1 < this.SVu?.Size;) {
                    var _ = this.SVu.Pop();
                    _ && n.push(this.CloseWhichBackgroundUi(_))
                }
                await Promise.all(n)
            }
            this._Tl()
        }
    }
    async OpenBackgroundUiForSeekSpine(t, i, s = !1) {
        if ("" === t) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:尝试打开预览图但uiName为空");
        else {
            var s = this.Igp(s),
                e = this.rbc(t);
            if (e) {
                this.SVu?.Push(e), await e.OpenAsyncInArray(s, t, i, !0), this.SonUiInclude = e;
                for (var h = []; this.SVu && 1 < this.SVu?.Size;) {
                    var o = this.SVu.Pop();
                    o && h.push(this.CloseWhichBackgroundUi(o))
                }
                await Promise.all(h)
            } else {
                for (var e = new PlotChildView_1.PlotChildView, r = (this.SVu?.Push(e), await e.OpenAsyncInArray(s, t, i), this.SonUiInclude = e, []); this.SVu && 1 < this.SVu?.Size;) {
                    var n = this.SVu.Pop();
                    n && r.push(this.CloseWhichBackgroundUi(n))
                }
                await Promise.all(r)
            }
            this._Tl()
        }
    }
    async PlayUiLevelSeq(t) {
        this.SonUiInclude ? void 0 === t ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:名字为空") : await this.SonUiInclude.PlayUiLevelSequence(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:不存在的PlotView子界面")
    }
    async CloseBackgroundUiThis() {
        for (var t = []; this.SVu && 0 < this.SVu?.Size;) {
            var i = this.SVu.Pop();
            i && t.push(this.CloseWhichBackgroundUi(i))
        }
        await Promise.all(t), this.SonUiInclude = void 0
    }
    async CloseWhichBackgroundUi(t) {
        t ? (this.obc(t), (t = t) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:tempSonUi为空"), await t?.CloseAsync()) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:CloseWhichBackgroundUi,但不存在的PlotView子界面")
    }
    CloseSpineAnimation(t, i = 0) {
        t && (this.SonUiInclude ? this.SonUiInclude.CloseSpineAnimation(t, i) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:不存在的PlotView子界面，关闭失败"))
    }
    PlaySonUiSpine(t, i = !0, s = !1, e = 0) {
        t ? this.SonUiInclude ? this.SonUiInclude.PlaySpineAnimation(t, i, s, e) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:不存在的PlotView子界面,已加入队列"), (e = new SpineQueueInfo).Name = t, e.NeedLoop = i, e.Freeze = s, e.MixDuration = 0, this.hTl?.Push(e)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:SpineName为空")
    }
    PlaySonUiSpineInArray(i) {
        if (i.Num() <= 0) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:spineArray为空");
        else if (this.SonUiInclude)
            for (let t = 0; t < i.Num(); t++) this.SonUiInclude.PlaySpineAnimation(i.Get(t).Name, i.Get(t).NeedLoop);
        else {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:不存在的PlotView子界面,已加入队列");
            for (let t = 0; t < i.Num(); t++) {
                var s = i.Get(t),
                    e = new SpineQueueInfo;
                e.Name = s.Name, e.NeedLoop = s.NeedLoop, this.hTl?.Push(e)
            }
        }
    }
    UpdateSpineForQte(t) {
        this.SonUiInclude || Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45, "Ui预览图:不存在的PlotView子界面,已加入队列"), this.SonUiInclude?.UpdateFrozenSpine(t)
    }
    ManualUpdateNiagara(t, i) {
        t && 0 !== t.length && (this.SonUiInclude || Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45, "Ui预览图:不存在的PlotView子界面,已加入队列"), this.SonUiInclude?.ManualUpdateNiagara(t, i))
    }
    RestoreFreezeSpine(t, i = !1) {
        this.SonUiInclude || Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45, "Ui预览图:不存在的PlotView子界面,已加入队列"), this.SonUiInclude?.RestoreFreezeSpine(t, i)
    }
    RegisterCallback(t) {
        this.SonUiInclude ? this.SonUiInclude.FiniteSpineEndCallback = t : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45, "Ui预览图:不存在的PlotView子界面")
    }
    _Tl() {
        if (this.hTl && this.SonUiInclude)
            for (; 0 < this.hTl.Size;) {
                if (!this.hTl.Front) {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:Queue播放但Spine队列异常");
                    break
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:Queue播放", ["name", this.hTl.Front]), this.SonUiInclude.PlaySpineAnimation(this.hTl.Front.Name, this.hTl.Front.NeedLoop, this.hTl.Front.Freeze, this.hTl.Front.MixDuration), this.hTl.Pop()
            }
    }
    rbc(e) {
        if (this.ibc) {
            let s = void 0;
            return this.ibc.forEach((t, i) => {
                i === e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:FindSonViewInMap 找到对应的预制体", ["key", i], ["son", t]), s = t)
            }), s
        }
    }
    obc(e) {
        if (this.ibc) {
            let s = void 0;
            this.ibc.forEach((t, i) => {
                e === t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:DeleteSonViewInMap 找到对应的预制体", ["key", i], ["son", t]), s = i)
            }), s && this.ibc.delete(s)
        }
    }
    SetIconBySequence(t, i, s) {
        t ? (this.yNc = !0, this.SNc = s, this.Eeo?.SetTexture(i), this.Eeo?.SetUIActive(!0), this.Seo?.SetUIActive(!0)) : (this.yNc = !1, this.SNc = void 0, this.SetTextureByPath(DEFAULT_PATH, this.Eeo), this.Eeo?.SetUIActive(!1), this.Seo?.SetUIActive(!1))
    }
    S6C() {
        var t = ModelManager_1.ModelManager.PlotModel.ShouldShowDebugInfoOnView,
            i = this.GetText(40);
        i && (i.SetUIActive(t), t) && (t = ControllerHolder_1.ControllerHolder.SequenceController.GetCurrentSequenceDebugInfo(), i.SetText(t))
    }
}(exports.PlotSubtitleView = PlotSubtitleView).tMo = Stats_1.Stat.Create("HandleSubtitleAudio");
//# sourceMappingURL=PlotSubtitleView.js.map