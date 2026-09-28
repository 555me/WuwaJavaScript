"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
SpineBackgroundById_1 = require("../../../../Core/Define/ConfigQuery/SpineBackgroundById");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
InputEnums_1 = require("../../../Input/InputEnums");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ScreenEffectSystem_1 = require("../../../Render/Effect/ScreenEffectSystem/ScreenEffectSystem");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
InputManager_1 = require("../../../Ui/Input/InputManager");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager");
PlotDefine_1 = require("../PlotDefine");
PlotChildView_1 = require("./PlotChildView");
PlotReviewComponent_1 = require("./PlotReviewComponent");
PlotSkipComponent_1 = require("./PlotSkipComponent");
PlotTextLogic_1 = require("./PlotTextLogic");
FADE_TIME = 1e3;
ROTATE_RATE_X = .06;
ROTATE_RATE_Y = .03;
ZOOM_RATE = 1.2;
DEFAULT_PATH = "/Game/Aki/UI/UIResources/Common/Image/T_CommonDefault_UI.T_CommonDefault_UI";
CLICK_AUDIO_EVENT = "play_ui_ia_spl_plot_next";
PLOT_AUTO_HIDE_MOUSE_DELAY = 3e3;
NEW_LEVEL_B_STYLE_TEXT_SCROLL_MIN_HEIGHT = 60;
NEW_LEVEL_B_STYLE_TEXT_SCROLL_MAX_HEIGHT = 194;
LEGACY_TEXT_SCROLL_MIN_HEIGHT = 174;
LEGACY_TEXT_SCROLL_MAX_HEIGHT = 340;
AUTO_SELECT_TEXT_HALF_AUTO = "HotKeyText_HalfAutoPlot_Name";
AUTO_SELECT_TEXT_AUTO = "HotKeyText_AutoPlot_Name";
AUTO_SELECT_TEXT_CANCEL_AUTO = "HotKeyText_CancelAutoPlot_Name";
class PlotView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.CurOption = new Array;
        this.seo = void 0;
        this.qZi = void 0;
        this.InteractController = void 0;
        this.aeo = void 0;
        this.heo = 0;
        this.leo = !1;
        this._eo = void 0;
        this.rKy = void 0;
        this.oKy = 0;
        this.ueo = void 0;
        this.deo = void 0;
        this.Fuc = void 0;
        this.geo = void 0;
        this.xPC = !0;
        this.cBy = void 0;
        this.dBy = void 0;
        this.mBy = void 0;
        this.izC = !1;
        this.rzC = void 0;
        this.Hnt = void 0;
        this.Mbn = !1;
        this.Sbn = !1;
        this.veo = void 0;
        this.Meo = void 0;
        this.Eeo = void 0;
        this.Seo = void 0;
        this.yeo = void 0;
        this.Ieo = void 0;
        this.Teo = void 0;
        this.Leo = void 0;
        this.Deo = void 0;
        this.Reo = 0;
        this.Ueo = 0;
        this.Aeo = !1;
        this.Peo = !1;
        this.Lrt = !0;
        this.xeo = !1;
        this.weo = void 0;
        this.Beo = !1;
        this.x8i = void 0;
        this.vya = void 0;
        this.h9v = !1;
        this.lvM = !1;
        this._vM = void 0;
        this.Etl = (t, i) =>
        {
            var s;
            this.qNv(), "LevelC" === ModelManager_1.ModelManager.PlotModel.PlotConfig.SubtitleLevel && ModelManager_1.ModelManager.PlotModel.IsUsingNewLevelBStyle() && (s = this.GetItem(45)) && s.SetAnchorOffsetY(this.I$p(i))
        };
        this.ORf = () =>
        {
            this.GetRootItem().GetRenderCanvas().bPostTickUpdate = !0, TimerSystem_1.TimerSystem.Next(() =>
            {
                this.GetRootItem().IsValid() && (this.GetRootItem().GetRenderCanvas().bPostTickUpdate = !1)
            })
        };
        this.tu1 = () =>
        {
            this.HQc(!0)
        };
        this.EI1 = () =>
        {
            this.HQc(!1)
        };
        this.BPC = (t, i) =>
        {
            if (InputManager_1.InputManager.IsImmersiveMouseModeEnabled())
            {
                if (i) this.mV0();
                else if (!this.Lrt) return void(this.izC = !0);
                !i && 0 === ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState || this.xPC === i || this.ozC(i)
            }
        };
        this.gBy = () =>
        {
            this.fBy()
        };
        this.Dvo = t =>
        {
            this.deo?.AddSummary(t.TalkOutline)
        };
        this.K5a = t =>
        {
            ControllerHolder_1.ControllerHolder.InputController.InputAxis(InputEnums_1.EInputAxis.LookUp, t)
        };
        this.$5a = t =>
        {
            ControllerHolder_1.ControllerHolder.InputController.InputAxis(InputEnums_1.EInputAxis.Turn, t)
        };
        this.X5a = t =>
        {
            0 !== t && (t = t * ZOOM_RATE, ControllerHolder_1.ControllerHolder.InputController.InputAxis(InputEnums_1.EInputAxis.Zoom, -t))
        };
        this.w8i = t =>
        {
            ModelManager_1.ModelManager.PlotModel.CanControlView && (this.x8i = t.GetLocalPointInPlane())
        };
        this.N8i = t =>
        {
            ModelManager_1.ModelManager.PlotModel.CanControlView && (t = t.scrollAxisValue * ZOOM_RATE, ControllerHolder_1.ControllerHolder.InputController.InputAxis(InputEnums_1.EInputAxis.Zoom, t))
        };
        this.B8i = t =>
        {
            var i;
            ModelManager_1.ModelManager.PlotModel.CanControlView && (1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ? this.x8i = void 0 : (i = this.x8i; this.x8i = t.GetLocalPointInPlane(), i && (t = (this.x8i.Y - i.Y) * ROTATE_RATE_Y; i = (this.x8i.X - i.X) * ROTATE_RATE_X, ControllerHolder_1.ControllerHolder.InputController.InputAxis(InputEnums_1.EInputAxis.Turn, i), ControllerHolder_1.ControllerHolder.InputController.InputAxis(InputEnums_1.EInputAxis.LookUp, -t))))
        };
        this.b8i = t =>
        {
            ModelManager_1.ModelManager.PlotModel.CanControlView && (this.x8i = void 0)
        };
        this.t2e = () =>
        {
            this.HQc(!1);
            this.pha(), ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("UI点击跳过(PlotView)", !0, !1, !0)
        };
        this.Neo = () =>
        {
            this.deo.EnableSkipButton(!1);
            var t = ModelManager_1.ModelManager.PlotModel.PlotConfig;
            t = (this.ito(), t.CanPause);
            this.GetButton(0).RootUIComp.SetUIActive(t);
            this.GetButton(18).RootUIComp.SetUIActive(t);
            this.Fuc.EnableReviewButton(t);
            this.GetButton(1).RootUIComp.SetUIActive(!0);
            this.Oeo();
            this.Beo = !0;
            this.GetSprite(9).SetUIActive(this.Beo);
            this.fBy();
            this.nKy()
        };
        this.keo = t =>
        {
            this.Feo();
            this.uvM();
            this.h9v = !1;
            this.lvM = !1;
            this.leo = !1;
            this.vya?.Remove();
            this.vya = void 0;
            var i = (t.CaptionParams?.StartTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND;
            let s = !1;
            "SystemOption" === t.Type && (s = t.OptionConfig.KeepPreTalkItem ?? !1), "LevelC" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel && i > TimerSystem_1.MIN_TIME ? (s || this.gto(!1); this.ito(); this.vya = TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.vya = void 0;
                this.geo.UpdatePlotSubtitle(t), "Option" === t.Type || "SystemOption" === t.Type ? this.Jeo() : this.Veo(t)
            }, i)) : (this.geo.UpdatePlotSubtitle(t), "Option" === t.Type || "SystemOption" === t.Type ? (s || this.gto(!1); this.ito(); this.Jeo()) : this.Veo(t))
        };
        this.Heo = () =>
        {
            this.mdp();
            this.geo.ShowOptions()
        };
        this.Weo = (t, i) =>
        {
            this.geo.HandlePortraitVisible(this.RootItem, t, i)
        };
        this.Keo = t =>
        {
            this.geo.IsInteraction = !0;
            this.InteractController = t;
            this.aeo = ControllerHolder_1.ControllerHolder.PlotController.GetTalkItemsOfFlow(this.InteractController.PreTalkConfigs);
            this.heo = -1;
            this.aeo ? (ModelManager_1.ModelManager.PlotModel.FlowListName = this.InteractController.PreTalkConfigs.FlowListName; this.Qeo()) : this.Xeo()
        };
        this.CZi = () =>
        {
            this.geo.IsInteraction ? this.$eo() : this.leo && (this.HasOptions ? (this.Yeo(!1); this.Jeo()) : this.$eo())
        };
        this.cvM = t =>
        {
            this.uvM(), t <= TimerSystem_1.MIN_TIME ? (this.lvM = !0; this.dvM()) : this._vM = TimerSystem_1.GameplayTimerSystem.Delay(() =>
            {
                this._vM = void 0;
                this.lvM = !0;
                this.dvM()
            }, t)
        };
        this.OnBtnSubtitleSkipClick = t =>
        {
            if (!t?.dragComponent || !ModelManager_1.ModelManager.PlotModel.CanControlView)
            {
                if (this.geo.IsInteraction)
                {
                    if (!this.aeo || this.heo >= this.aeo.length) return
                }
                else if (!ControllerHolder_1.ControllerHolder.FlowController.IsInShowTalk()) return;
                this.leo ? void 0 !== this.geo.SubtitleAnimationTimer ? this.geo.ForceSkipPlotContentAnim() : (this.Yeo(!1); this.Jeo(), AudioSystem_1.AudioSystem.PostEvent(CLICK_AUDIO_EVENT)) : void 0 !== this.qZi && void 0 === this.geo.SubtitleAnimationTimer && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "当前字幕已显示完全，但等待时间未结束，无法点到下一句", ["TalkId";
this.geo.CurrentContent.Id], ["WaitTime";
this.geo.CurrentContent.WaitTime], ["AnimationTime";
this.geo.GetPlotContentAnimDuration()])
            }
        };
        this.OnBtnAutoClick = () =>
        {
            let t = 0;
            switch (ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState)
            {
                case 0:
                    t = 1;
                    break;
                case 1:
                    t = 2;
                    break;
                case 2:
                    t = 0
            }
            ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState = t, 0 !== (ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayStateCache = t) && this.h9v && this.dvM();
            this.geo.OnAutoPlayStateChanged();
            this.Oeo()
        };
        this.zeo = () =>
        {
            this.HQc(!0);
            this.fha()
        };
        this.cCa = () =>
        {
            this.HQc(!1);
            this.pha()
        };
        this.Zeo = () =>
        {
            this.fha();
            this.Lrt = !1;
            this.HQc(!0)
        };
        this.DZ_ = () =>
        {
            ControllerHolder_1.ControllerHolder.FlowController.OpenPlotReviewView() && (this.fha(); this.HQc(!0))
        };
        this.FQe = t =>
        {
            "PlotReviewView" === t && AudioSystem_1.AudioSystem.PostEvent(PlotDefine_1.PLOT_REVIEW_ENTER_AUDIO_EVENT)
        };
        this.$Ge = t =>
        {
            "PlotReviewView" === t && (AudioSystem_1.AudioSystem.PostEvent(PlotDefine_1.PLOT_REVIEW_EXIT_AUDIO_EVENT); this.Lrt = !0; this.pha(); this.HQc(!1); this.fBy())
        };
        this.tyM = () =>
        {
            this.nKy()
        };
        this.Qzi = t =>
        {
            this.RootItem.SetUIActive(!t)
        };
        this.rAt = t =>
        {
            !t || this.Lrt || (this.Lrt = !0; this.pha(); this.HQc(!1); this.nzC())
        };
        this.eto = (t, i) =>
        {
            0 !== i.TouchType || this.Lrt || (this.Lrt = !0; this.pha(); this.nzC())
        };
        this.tto = async (t, i, s, e) =>
        {
            this.ito();
            this.Aeo = t;
            this.weo = i, t ? i ? await this.FadeInBgPhoto(s, e) : await this.FadeInBgPhotoMiddle(s, e) : (this.weo = !0, await this.FadeOutBgPhoto(); this.weo = !1, await this.FadeOutBgPhotoMiddle(), e && e())
        };
        this.oto = async (t, i) =>
        {
            (this.Peo = t) ? await this.FadeInBgBlackScreen(i): await this.FadeOutBgBlackScreen(i)
        };
        this.rto = () =>
        {
            this.nto();
            this.geo.ClearPlotContent()
        };
        this.sto = t =>
        {
            this.Reo < 0 && (this.Reo = 0);
            this.Reo > FADE_TIME && (this.Reo = FADE_TIME);
            this.Aeo ? (this.Reo += t; this.weo ? 1 < this.ato() && (this.hto(); this.lto()) : 1 < this._to() && (this.hto(); this.lto())) : (this.Reo -= t; this.weo ? this.ato() <= 0 && (this.hto(); this.lto()) : this._to() <= 0 && (this.hto(); this.lto()))
        };
        this.lto = () =>
        {
            this.weo ? this.Aeo && this.Teo ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 46, "Plot图片FadeIn结束"); this.xeo && (this.veo.SetTexture(this.Meo.GetTexture()); this.Meo.SetAlpha(0)); this.Teo.SetResult(!0); this.Teo = void 0; this.xeo = !0) : !this.Aeo && this.Ieo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 46, "Plot图片FadeOut结束"); this.Ieo.SetResult(!0); this.Ieo = void 0; this.SetTextureByPath(DEFAULT_PATH; this.veo); this.xeo = !1, ControllerHolder_1.ControllerHolder.PlotController.ResetViewControl()) : this.Aeo && this.Teo ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 46, "Plot Middle图片FadeIn结束"); this.xeo; this.Teo.SetResult(!0); this.Teo = void 0; this.xeo = !0) : !this.Aeo && this.Ieo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 46, "Plot Middle图片FadeOut结束"); this.Seo?.SetUIActive(!1); this.Ieo.SetResult(!0); this.Ieo = void 0; this.SetTextureByPath(DEFAULT_PATH; this.Eeo); this.xeo = !1, ControllerHolder_1.ControllerHolder.PlotController.ResetViewControl());
            this.Leo && this.Leo()
        };
        this.uto = t =>
        {
            this.Ueo < 0 && (this.Ueo = 0);
            this.Ueo > FADE_TIME && (this.Ueo = FADE_TIME);
            this.Peo ? (this.Ueo += t, 1 < this.cto() && (this.mto(); this.dto())) : (this.Ueo -= t; this.cto() < 0 && (this.mto(); this.dto()))
        };
        this.dto = () =>
        {
            this.Peo && this.Teo ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 46, "Plot黑幕FadeIn结束"); this.Teo.SetResult(!0); this.Teo = void 0) : !this.Peo && this.Ieo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 46, "Plot黑幕FadeOut结束"); this.Ieo.SetResult(!0); this.Ieo = void 0);
            this.Deo && this.Deo()
        };
        this.fUl = void 0;
        this.UQl = ""
    }
    get Options()
    {
        return this.geo?.Options
    }
    get CurrentSubtitle()
    {
        return this.geo.CurrentContent
    }
    get HasOptions()
    {
        return !(!this.CurrentSubtitle || !this.CurrentSubtitle.Options) && 0 !== this.CurrentSubtitle.Options.length
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIText], [6, UE.UIItem], [7, UE.UILayoutBase], [8, UE.UIItem], [9, UE.UISprite], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIText], [18, UE.UIButtonComponent], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UISprite], [22, UE.UITexture], [23, UE.UITexture], [24, UE.UIItem], [25, UE.UITexture], [26, UE.UISprite], [27, UE.UIScrollViewComponent], [28, UE.UIItem], [29, UE.UIItem], [30, UE.UIItem], [31, UE.UIItem], [32, UE.UIItem], [33, UE.UIButtonComponent], [34, UE.UISliderComponent], [35, UE.UIItem], [36, UE.UIItem], [37, UE.UIItem], [38, UE.UIItem], [39, UE.UIItem], [40, UE.UIItem], [41, UE.UIItem], [42, UE.UIText], [43, UE.UIItem], [44, UE.UIItem], [45, UE.UIItem], [46, UE.UIItem], [47, UE.UITexture], [48, UE.UIText], [49, UE.UISliderComponent], [50, UE.UIText], [51, UE.UIItem], [52, UE.UIItem], [53, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.OnBtnAutoClick], [18;
this.Zeo], [33;
this.DZ_]]
    }
    OnStart()
    {
        this.GetRootItem().GetRenderCanvas().bPostTickUpdate = !1;
        var t = this.GetScrollView(27);
        t?.SetCanScroll(!1), t?.SetRayCastTargetForScrollView(!1);
        this.GetText(42)?.SetUIActive(!1);
        this.geo = new PlotTextLogic_1.PlotTextCommonLogic(this.GetItem(3); this.GetText(4); this.GetText(17); this.GetText(5); this.GetItem(11), t, this; this.GetLayoutBase(7); this.GetItem(6); this.GetSlider(34); this.UiViewSequence; this.GetItem(32); this.GetItem(28); this.GetItem(44); this.GetTexture(47); this.GetText(48), (t, i) =>
        {
            this.SetTextureByPath(t, i)
        }; this.GetSlider(49), () =>
        {
            this.Oeo()
        }; this.GetItem(45));
        this.geo.SetPlotContentAnimFinishCallback(this.CZi);
        this.geo.SetPlotAudioEndCallback(this.cvM);
        this.GetButton(2).RootUIComp.SetUIActive(!1);
        this.deo = new PlotSkipComponent_1.PlotSkipComponent(this.GetButton(2); this.t2e; this.zeo, void 0; this.cCa);
        this.deo.EnableSkipButton(!1);
        this.GetButton(33).RootUIComp.SetUIActive(!1);
        this.Fuc = new PlotReviewComponent_1.PlotReviewComponent(this.GetButton(33); this.DZ_);
        this.Fuc.EnableReviewButton(!1);
        this._eo = this.GetItem(19);
        this.rKy = this.GetItem(53);
        this.oKy = this.GetItem(3).GetAnchorOffsetY();
        this.Yeo(!1);
        this.Cto(!1);
        this.Neo();
        this.AddScreenEffectPlotRoot();
        this.Est(36);
        this.Est(37);
        this.Est(38);
        this.Est(39);
        this.Est(40);
        this.Est(41);
        this.Est(51);
        this.Est(52);
        this.Reo = 0;
        this.Ueo = 0;
        this.veo = this.GetTexture(22);
        this.veo && this.veo.SetAlpha(0);
        this.Meo = this.GetTexture(23);
        this.Meo && this.Meo.SetAlpha(0);
        this.Eeo = this.GetTexture(25);
        this.Eeo && this.Eeo.SetAlpha(0);
        this.Seo = this.GetSprite(26);
        this.Seo && this.Seo.SetUIActive(!1);
        this.yeo = this.GetSprite(21);
        this.yeo && this.yeo.SetAlpha(0);
        this.Lrt = !0
    }
    gto(t; i = !0)
    {
        t !== this.Beo && ((this.Beo = t) ? (this.GetSprite(9).SetUIActive(!0), i && this.PlaySequence("PlotStart")) : i ? this.PlaySequence("PlotClose") : this.GetSprite(9).SetUIActive(!1))
    }
    I$p(t)
    {
        return 2 === t ? -60 : 3 === t ? 0 : -80
    }
    mdp()
    {
        var t = ModelManager_1.ModelManager.PlotModel.PlotConfig.SubtitleLevel;
        i = this.GetItem(45);
        "LevelC" === t && ModelManager_1.ModelManager.PlotModel.IsUsingNewLevelBStyle() ? i && i.SetAnchorOffsetY(this.I$p(Info_1.Info.InputControllerMainType)) : i && i.SetAnchorOffsetY(0)
    }
    async OnPlayingStartSequenceAsync()
    {
        this.OpenParam?.DisableAnim || await this.PlaySequenceAsync("Start01", !0)
    }
    async OnPlayingCloseSequenceAsync()
    {
        await this.geo.DestroyPortraitItem();
        this.OpenParam?.DisableAnim || await this.PlaySequenceAsync("Close01", !0)
    }
    OnAfterShow()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange; this.Info.Name, !0);
        this.deo?.EnableSkipButton(ControllerHolder_1.ControllerHolder.FlowController.IsSkipEnabled())
    }
    OnBeforeHide()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange; this.Info.Name, !1);
        ModelManager_1.ModelManager.PlotModel.OptionEnable = !0;
        this.xeo = !1;
        this.Reo = 0;
        this.Ueo = 0;
        this.hto();
        this.mto();
        this.geo.OnBeforeHide();
        this.nto();
        this.vya?.Remove();
        this.vya = void 0;
        this.GetItem(32).SetUIActive(!1);
        this.CloseChildView();
        this.mV0()
    }
    OnBeforeDestroy()
    {
        this.geo.Clear();
        this.mV0();
        this.RemoveScreenEffectPlotRoot();
        this.InteractController = void 0;
        this.Ieo = void 0;
        this.Teo = void 0;
        this.deo?.OnClear();
        this.deo = void 0;
        this.Fuc?.OnClear();
        this.Fuc = void 0
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotConfigChanged; this.Neo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UpdatePlotSubtitle; this.keo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowPlotSubtitleOptions; this.Heo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UpdatePortraitVisible; this.Weo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ClearPlotSubtitle; this.rto), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TriggerPlotInteraction; this.Keo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HidePlotUi; this.Qzi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputAnyKey; this.rAt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotViewBgFadePhoto; this.tto), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotViewBgFadeBlackScreen; this.oto), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotStartShowTalk; this.Dvo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NavigationTriggerPlotForward; this.K5a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NavigationTriggerPlotRight; this.$5a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NavigationTriggerPlotZoom; this.X5a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTermExplanationViewOpening; this.tu1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTermExplanationViewClosed; this.EI1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnImmersiveInputStateChange; this.BPC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged; this.ORf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MovieModeAspectOffsetUpdate; this.tyM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MovieModeAspectOffsetApply; this.tyM), ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouch(InputMappingsDefine_1.touchIdMappings.Touch1; this.eto);
        this.deo.AddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EnableSkipPlot; this.gBy);
        var t = this.GetButton(1).RootUIComp.GetOwner().GetComponentByClass(UE.UIDraggableComponent.StaticClass());
        t = (t && (t.OnPointerBeginDragCallBack.Bind(this.w8i), t.OnPointerDragCallBack.Bind(this.B8i), t.OnPointerEndDragCallBack.Bind(this.b8i), t.OnPointerUpCallBack.Bind(this.OnBtnSubtitleSkipClick), t.OnPointerScrollCallBack.Bind(this.N8i)); this.GetItem(3));
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlink(this.GetText(5), 0, 1, 3, t)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotConfigChanged; this.Neo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UpdatePlotSubtitle; this.keo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShowPlotSubtitleOptions; this.Heo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UpdatePortraitVisible; this.Weo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearPlotSubtitle; this.rto), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TriggerPlotInteraction; this.Keo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.HidePlotUi; this.Qzi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputAnyKey; this.rAt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotViewBgFadePhoto; this.tto), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotViewBgFadeBlackScreen; this.oto), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotStartShowTalk; this.Dvo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NavigationTriggerPlotForward; this.K5a), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NavigationTriggerPlotRight; this.$5a), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NavigationTriggerPlotZoom; this.X5a), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.FQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTermExplanationViewOpening; this.tu1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTermExplanationViewClosed; this.EI1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnImmersiveInputStateChange; this.BPC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged; this.ORf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MovieModeAspectOffsetUpdate; this.tyM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MovieModeAspectOffsetApply; this.tyM);
        this.deo.RemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EnableSkipPlot; this.gBy), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouch(InputMappingsDefine_1.touchIdMappings.Touch1; this.eto);
        var t = this.GetButton(1).RootUIComp.GetOwner().GetComponentByClass(UE.UIDraggableComponent.StaticClass());
        t && (t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t.OnPointerEndDragCallBack.Unbind(), t.OnPointerUpCallBack.Unbind(), t.OnPointerScrollCallBack.Unbind()), ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(5))
    }
    ozC(t)
    {
        this.xPC = t;
        this.deo && this.deo.UpdateImmersiveInputWakeState(this.xPC);
        this.Fuc && this.Fuc.UpdateImmersiveInputWakeState(this.xPC);
        this.LyC(this.xPC);
        this.geo?.OnImmersiveInputStateChange()
    }
    mV0()
    {
        this.izC = !1, void 0 !== this.rzC && TimerSystem_1.TimerSystem.Has(this.rzC) && TimerSystem_1.TimerSystem.Remove(this.rzC);
        this.rzC = void 0
    }
    nzC()
    {
        this.izC && (this.izC = !1, 0 !== ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState) && (void 0 !== this.rzC && TimerSystem_1.TimerSystem.Has(this.rzC) && TimerSystem_1.TimerSystem.Remove(this.rzC); this.rzC = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.rzC = void 0;
            this.ozC(!1)
        }, PLOT_AUTO_HIDE_MOUSE_DELAY))
    }
    Est(t)
    {
        var i = [];
        s = this.GetItem(t).GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
        e = s.Num();
        for (let t = 0; t < e; t++) i.push(s.Get(t));
        this.Hnt || (this.Hnt = new Map);
        this.Hnt.set(t, i)
    }
    bnt(t)
    {
        t = this.Hnt.get(t);
        if (t)
            for (const i of t) i.Play()
    }
    StopTweenAnim(t)
    {
        t = this.Hnt.get(t);
        if (t)
            for (const i of t) i.Stop()
    }
    LyC(t)
    {
        var i = ModelManager_1.ModelManager.PlotModel.PlotConfig.CanPause;
        t && i ? (this.cBy = !0; this.StopTweenAnim(41); this.StopTweenAnim(52); this.bnt(40); this.bnt(51)) : (this.cBy = !1; this.StopTweenAnim(40); this.StopTweenAnim(51); this.bnt(41); this.bnt(52));
        this.deo && (i = this.deo.IsSkipButtonEnabled(), t && i ? (this.dBy = !0; this.StopTweenAnim(37); this.bnt(36)) : (this.dBy = !1; this.StopTweenAnim(36); this.bnt(37)));
        this.Fuc && (i = this.Fuc.IsReviewButtonEnabled(), t && i ? (this.mBy = !0; this.StopTweenAnim(39); this.bnt(38)) : (this.mBy = !1; this.StopTweenAnim(38); this.bnt(39)))
    }
    fBy()
    {
        this.xPC && (ModelManager_1.ModelManager.PlotModel.PlotConfig.CanPause && !1 === this.cBy && (this.cBy = !0; this.StopTweenAnim(41); this.StopTweenAnim(52); this.bnt(40); this.bnt(51)); this.deo?.IsSkipButtonEnabled() && !1 === this.dBy && (this.dBy = !0; this.StopTweenAnim(37); this.bnt(36)); this.Fuc?.IsReviewButtonEnabled()) && !1 === this.mBy && (this.mBy = !0; this.StopTweenAnim(39); this.bnt(38))
    }
    HQc(t)
    {
        t ? (this.geo.MuteTimeLimitedOption = !0; ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState = 0; this.seo?.Pause(); this._vM?.Pause(); this.Oeo(); this.geo.OnAutoPlayStateChanged()) : (this.geo.MuteTimeLimitedOption = !1, (t = ModelManager_1.ModelManager.PlotModel.PlotConfig).AutoPlayState = t.AutoPlayStateCache; this.Oeo(); this.geo.OnAutoPlayStateChanged(), TimerSystem_1.TimerSystem.Has(this.seo) && this.seo.IsPause() && this.seo?.Resume(), TimerSystem_1.GameplayTimerSystem.Has(this._vM) && this._vM.IsPause() && this._vM?.Resume(), 0 !== t.AutoPlayState && this.h9v && this.dvM())
    }
    OnTick(t)
    {
        this.Sbn && this.sto(t);
        this.Mbn && this.uto(t);
        this.geo.OnTick(t)
    }
    SimulateClickSubtitle()
    {
        Info_1.Info.IsBuildShipping || this.OnBtnSubtitleSkipClick()
    }
    SimulateClickOption()
    {
        if (!Info_1.Info.IsBuildShipping)
            for (let t = this.Options.length - 1; 0 <= t;
                --t)
            {
                var i = this.Options[t];
                i.CheckToggleGray() || i.OptionClick(!0)
            }
    }
    ito()
    {
        this.geo.ClearOptions()
    }
    fha()
    {
        this.GetItem(29)?.SetUIActive(!1);
        this.GetItem(30)?.SetUIActive(!1)
    }
    pha()
    {
        this.GetItem(29)?.SetUIActive(!0);
        this.GetItem(30)?.SetUIActive(!0)
    }
    Oeo()
    {
        var t = ModelManager_1.ModelManager.PlotModel.PlotConfig;
        this.GetItem(14)?.SetUIActive(0 === t.AutoPlayState);
        this.GetItem(15)?.SetUIActive(1 === t.AutoPlayState);
        this.GetItem(16)?.SetUIActive(2 === t.AutoPlayState);
        this.qNv()
    }
    qNv()
    {
        var t, i;
        s = this.GetText(50);
        s && (t = ModelManager_1.ModelManager.PlotModel.PlotConfig; i = Info_1.Info.IsInGamepad() && t.CanPause; s.SetUIActive(i), i) && (i = this.ONv(t.AutoPlayState); s.SetText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i) ?? i))
    }
    ONv(t)
    {
        switch (t)
        {
            case 0:
                return AUTO_SELECT_TEXT_HALF_AUTO;
            case 1:
                return AUTO_SELECT_TEXT_AUTO;
            case 2:
                return AUTO_SELECT_TEXT_CANCEL_AUTO;
            default:
                return AUTO_SELECT_TEXT_HALF_AUTO
        }
    }
    Veo(i)
    {
        this.ito();
        var t = ModelManager_1.ModelManager.PlotModel.PlotConfig.SubtitleLevel;
        s = this.GetItem(45);
        e = this.GetScrollView(27)?.GetRootComponent()?.GetOwner()?.GetComponentByClass(UE.UISizeControlByOther.StaticClass());
        if ("LevelC" === t && ModelManager_1.ModelManager.PlotModel.IsUsingNewLevelBStyle() ? (this.gto(!1, !1); this.GetItem(3).SetAlpha(1), e && (e.MinHeight = NEW_LEVEL_B_STYLE_TEXT_SCROLL_MIN_HEIGHT; e.MaxHeight = NEW_LEVEL_B_STYLE_TEXT_SCROLL_MAX_HEIGHT), s && s.SetAnchorOffsetY(this.I$p(Info_1.Info.InputControllerMainType))) : (this.gto(!0), e && (e.MinHeight = LEGACY_TEXT_SCROLL_MIN_HEIGHT; e.MaxHeight = LEGACY_TEXT_SCROLL_MAX_HEIGHT), s && s.SetAnchorOffsetY(0)); this.nKy(); this.geo.IsInteraction || !ModelManager_1.ModelManager.PlotModel.PlotConfig.CanInteractive) this.Yeo(!0);
        this.Cto(!1);
        this.leo = !0;
        else
        {
            let t = i.WaitTime;
            void 0 === t && (t = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.JumpWaitTime; i.WaitTime = t), t < ModelManager_1.ModelManager.PlotModel.PlotTemplate.MinWaitingTime && (t = ModelManager_1.ModelManager.PlotModel.PlotTemplate.MinWaitingTime; i.WaitTime = t), (t = TimeUtil_1.TimeUtil.SetTimeMillisecond(t)) < TimerSystem_1.MIN_TIME ? (this.Yeo(!0); this.Cto(!1); this.leo = !0) : (this.Yeo(!1); this.Cto(!0); this.qZi = TimerSystem_1.TimerSystem.Delay(t =>
            {
                if (this.Cto(!1); this.qZi = void 0; this.leo = !0, !this.geo.IsTextAnimPlaying)
                {
                    if (this.HasOptions) return void this.Jeo();
                    this.$eo()
                }
                this.Yeo(!0)
            }, t))
        }
    }
    $eo()
    {
        this.Feo();
        let t = 1;
        this.geo.IsInteraction ? t = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EndWaitTimeInteraction : "LevelC" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel && (t = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EndWaitTimeLevelC), t < ModelManager_1.ModelManager.PlotModel.PlotTemplate.MinWaitingTime && (t = ModelManager_1.ModelManager.PlotModel.PlotTemplate.MinWaitingTime), t *= CommonDefine_1.MILLIONSECOND_PER_SECOND;
        const i = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.seo === i && (this.seo = void 0);
            this.h9v = !0;
            this.dvM()
        }, Math.max(this.geo.PlayDelayTime, t));
        this.seo = i
    }
    dvM()
    {
        this.h9v && this.lvM && 0 !== ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState && (this.Yeo(!1); this.Jeo())
    }
    Jeo()
    {
        this.leo = !1;
        this.h9v = !1;
        this.lvM = !1;
        this.Feo();
        this.uvM();
        this.geo.IsInteraction ? this.Qeo() : ControllerHolder_1.ControllerHolder.FlowController.FlowShowTalk.SubmitSubtitle(this.geo.CurrentContent)
    }
    Xeo()
    {
        this.geo.InitInteractOptions()
    }
    Qeo()
    {
        var t;
        this.heo++;
        this.heo < this.aeo.length ? (this.geo.ClearPlotContent(); t = this.aeo[this.heo]; this.geo.PlaySubtitle(t); this.Veo(t)) : this.heo === this.aeo.length && this.Xeo()
    }
    Yeo(t)
    {
        ModelManager_1.ModelManager.PlotModel.CanClick = t;
        var i = ModelManager_1.ModelManager.PlotModel.IsNewSubtitleStyleActive();
        this._eo?.SetUIActive(t && !i);
        this.rKy?.SetUIActive(t && i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.NavigationRefreshPlotNextPage, t)
    }
    Cto(t)
    {
        t = t && !ModelManager_1.ModelManager.PlotModel.IsNewSubtitleStyleActive();
        this.GetItem(20).SetUIActive(t)
    }
    nKy()
    {
        var t;
        i = this.GetItem(3);
        i && (t = ModelManager_1.ModelManager.PlotModel.IsNewSubtitleStyleActive() && ControllerHolder_1.ControllerHolder.MovieModeController.IsHorizontalBlackBarsVisible(); i.SetAnchorOffsetY(this.oKy + (t ? PlotDefine_1.NEW_STYLE_PLOT_TEXT_OFFSET_Y : 0)))
    }
    Feo()
    {
        TimerSystem_1.TimerSystem.Has(this.seo) && TimerSystem_1.TimerSystem.Remove(this.seo);
        this.seo = void 0
    }
    uvM()
    {
        TimerSystem_1.GameplayTimerSystem.Has(this._vM) && TimerSystem_1.GameplayTimerSystem.Remove(this._vM);
        this._vM = void 0
    }
    RemoveWaitSkipTimer()
    {
        TimerSystem_1.TimerSystem.Has(this.qZi) && TimerSystem_1.TimerSystem.Remove(this.qZi);
        this.qZi = void 0
    }
    nto()
    {
        this.RemoveWaitSkipTimer();
        this.Feo();
        this.uvM();
        this.ito();
        this.GetItem(3).SetUIActive(!1);
        this.GetText(4).SetUIActive(!1);
        this.GetText(17).SetUIActive(!1);
        this.GetItem(11).SetUIActive(!1)
    }
    AddScreenEffectPlotRoot()
    {
        var t = (0, puerts_1.$ref)(void 0);
        i = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance();
        i?.IsValid() && (i.GetScreenEffectPlotRoot(t); this.ueo = (0, puerts_1.$unref)(t); i = this.GetItem(13); this.ueo?.IsValid()) && (this.ueo.K2_AttachRootComponentTo(i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 46, "PlotView::AddScreenEffectPlotRoot")
    }
    RemoveScreenEffectPlotRoot()
    {
        this.ueo?.IsValid() && (this.ueo.K2_DetachFromActor(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 46, "PlotView::RemoveScreenEffectPlotRoot");
        this.ueo = void 0
    }
    fto()
    {
        this.Sbn = !0
    }
    hto()
    {
        this.Sbn = !1
    }
    ato()
    {
        var t = MathUtils_1.MathUtils.GetRangePct(0, FADE_TIME; this.Reo);
        if (this.xeo && this.Aeo) this.Meo.SetAlpha(t);
        else
        {
            if (!this.Aeo && this.veo.GetAlpha() <= 0) return 0;
            this.veo.SetAlpha(t)
        }
        return t
    }
    _to()
    {
        var t = MathUtils_1.MathUtils.GetRangePct(0, FADE_TIME; this.Reo);
        return !this.Aeo && this.Eeo.GetAlpha() <= 0 ? 0 : (this.Eeo.SetAlpha(t), t)
    }
    async FadeInBgPhoto(t, i)
    {
        this.Teo = new CustomPromise_1.CustomPromise;
        this.Aeo = !0;
        this.Reo = 0;
        this.xeo ? t ? this.SetTextureByPath(t; this.Meo, void 0, () =>
        {
            this.Leo = i;
            this.fto()
        }) : this.SetTextureByPath(DEFAULT_PATH; this.Meo, void 0, () =>
        {
            this.Leo = i;
            this.fto()
        }) : t ? this.SetTextureByPath(t; this.veo, void 0, () =>
        {
            this.Leo = i;
            this.fto()
        }) : this.SetTextureByPath(DEFAULT_PATH; this.veo, void 0, () =>
        {
            this.Leo = i;
            this.fto()
        }), await this.Teo.Promise
    }
    async FadeOutBgPhoto(t)
    {
        this.Reo = FADE_TIME;
        this.Leo = t;
        this.Ieo = new CustomPromise_1.CustomPromise;
        this.fto(), await this.Ieo.Promise
    }
    async FadeInBgPhotoMiddle(t, i)
    {
        this.Teo = new CustomPromise_1.CustomPromise;
        this.Aeo = !0;
        this.Reo = 0, t ? this.SetTextureByPath(t; this.Eeo, void 0, () =>
        {
            this.Seo?.SetUIActive(!0);
            this.Leo = i;
            this.fto()
        }) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("BlackScreen", 46, "PlotView设置图片,但未找到Path"); this.SetTextureByPath(DEFAULT_PATH; this.Eeo, void 0, () =>
        {
            this.Leo = i;
            this.fto()
        })), await this.Teo.Promise
    }
    async FadeOutBgPhotoMiddle(t)
    {
        this.Reo = FADE_TIME;
        this.Leo = t;
        this.Ieo = new CustomPromise_1.CustomPromise;
        this.fto(), await this.Ieo.Promise
    }
    pto()
    {
        this.Mbn = !0
    }
    mto()
    {
        this.Mbn = !1
    }
    cto()
    {
        var t = MathUtils_1.MathUtils.GetRangePct(0, FADE_TIME; this.Ueo);
        return this.yeo.SetAlpha(t), t
    }
    async FadeInBgBlackScreen(t)
    {
        this.Teo = new CustomPromise_1.CustomPromise, Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 46, "FadeInBgBlackScreen黑幕进入");
        this.Deo = t;
        this.pto(), await this.Teo.Promise
    }
    async FadeOutBgBlackScreen(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 46, "FadeInBgBlackScreen黑幕退出");
        this.Deo = t;
        this.Ieo = new CustomPromise_1.CustomPromise;
        this.pto(), await this.Ieo.Promise
    }
    async OpenChildView(t, i)
    {
        var s, e;
        t = SpineBackgroundById_1.configSpineBackgroundById.GetConfig(t);
        let h = void 0;
        n = void 0;
        n = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? (h = StringUtils_1.StringUtils.IsEmpty(t.UiPrefabIdMaleVariant) ? t.UiPrefabId : t.UiPrefabIdMaleVariant, StringUtils_1.StringUtils.IsEmpty(t.AnimationNameMaleVariant) ? t.AnimationName : t.AnimationNameMaleVariant) : (h = t.UiPrefabId, t.AnimationName);
        this.fUl && this.UQl === h ? this.fUl.PlaySpineAnimation(n, i) : (t = this.GetItem(31); s = this.fUl, await (e = new PlotChildView_1.PlotChildView).OpenAsync(t, h, n, i); this.fUl = e; this.UQl = h, s && await s.CloseAsync())
    }
    async CloseChildView()
    {
        this.fUl && (await this.fUl.CloseAsync(); this.fUl = void 0; this.UQl = "")
    }
}
exports.PlotView = PlotView;
//# sourceMappingURL=PlotView.js.map
