"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotTextCommonLogic = exports.PlotAudioDelegate = exports.PLAY_FLAG = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
ExternalSourceSettingById_1 = require("../../../../Core/Define/ConfigQuery/ExternalSourceSettingById");
InterjectionByTimberIdAndUniversalToneId_1 = require("../../../../Core/Define/ConfigQuery/InterjectionByTimberIdAndUniversalToneId");
PlotAudioById_1 = require("../../../../Core/Define/ConfigQuery/PlotAudioById");
SpeakerById_1 = require("../../../../Core/Define/ConfigQuery/SpeakerById");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
PublicUtil_1 = require("../../../Common/PublicUtil");
TimeUtil_1 = require("../../../Common/TimeUtil");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiNavigationNewController_1 = require("../../UiNavigation/New/UiNavigationNewController");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
PlotAudioModel_1 = require("../PlotAudioModel");
PlotAutoSelectOptionComponent_1 = require("./PlotComponent/PlotAutoSelectOptionComponent");
PlotOptionItem_1 = require("./PlotOptionItem");
PlotPortraitItem_1 = require("./PlotPortraitItem");
PlotView_1 = require("./PlotView");
MAX_LOAD_AUDIO_TIME = 3e3;
BREAK_TIME = 1e3;
OPTIONHEIGHT_OFFSET = 265;
DEFAULT_AUTO_SCROLL_DELAY_CHAR_NUM = 25;
LEVEL_C_PLOT_VIEW_AUTO_SELECT_EXTRA_WAIT_TIME = 3e3;
exports.PLAY_FLAG = 8;
class PlotAudioDelegate
{
    constructor()
    {
        this.AudioDelegate = void 0;
        this.AudioDelegateEnable = !1;
        this.Callback = void 0;
        this.sZi = (t, i) =>
        {
            this.AudioDelegateEnable ? 3 === t && (t = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 22, "回调音频时长", ["", t.Duration]); this.Callback(t.Duration)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 17, "回调没移除成功")
        }
    }
    Init(t)
    {
        this.Callback = t
    }
    Clear()
    {
        this.Disable();
        this.Callback = void 0
    }
    Enable()
    {
        this.AudioDelegateEnable || (this.AudioDelegate = (0, puerts_1.toManualReleaseDelegate)(this.sZi); this.AudioDelegateEnable = !0)
    }
    Disable()
    {
        void 0 !== this.AudioDelegate && ((0, puerts_1.releaseManualReleaseDelegate)(this.sZi); this.AudioDelegate = void 0);
        this.AudioDelegateEnable = !1
    }
}
exports.PlotAudioDelegate = PlotAudioDelegate;
class PlotTextCommonLogic
{
    constructor(t, i, e, s, o, h, r, n, a, l, _, m, d, g, u, L, P, v, T, S)
    {
        this.PlotItem = t;
        this.NpcName = i;
        this.NpcTitle = e;
        this.PlotContent = s;
        this.LineItem = o;
        this.TextScrollView = h;
        this.Parent = r;
        this.LayOutBase = n;
        this.OptionItemBase = a;
        this.OptionLimitBar = l;
        this.UiViewSequence = _;
        this.BlockOption = m;
        this.OptionAdjustItem = d;
        this.ImportantList = g;
        this.ImportantOptionTipsIcon = u;
        this.ImportantOptionTipsText = L;
        this.SetTextureByPathDelegate = P;
        this.AutoSelectTimeBar = v;
        this.RefreshAutoPlayButtonDelegate = T;
        this.PnlLayoutTwo = S;
        this.CurrentContent = void 0;
        this.$bn = "";
        this.Nra = 0;
        this.znu = void 0;
        this.ceo = void 0;
        this.neo = void 0;
        this.meo = !1;
        this.CurOption = new Array;
        this.QMa = void 0;
        this.cV0 = new PlotAutoSelectOptionComponent_1.PlotAutoSelectOptionComponent;
        this.MuteTimeLimitedOption = !1;
        this.Exm = !1;
        this.TRn = () =>
        {
            this.meo || (this.ceo?.SetActive(!1); this.PnlLayoutTwo?.SetUIActive(!1); this.OptionLimitBar?.GetRootComponent().SetUIActive(!1); this.AutoSelectTimeBar?.GetRootComponent().SetUIActive(!1))
        };
        this.beo = () =>
        {
            var t = new PlotOptionItem_1.PlotOptionItem(this.Parent);
            return t.BindOnHover(this.qeo), t.BindOnUnHover(this.Ixm), t
        };
        this.Ixm = t =>
        {
            this.Exm || t.SetSelectedDisplay(!1)
        };
        this.qeo = t =>
        {
            this.neo?.SetSelectedDisplay(!1), (this.neo = t).SetSelectedDisplay(!0);
            this.cV0.OnSelectedOptionChanged()
        };
        this.Geo = () =>
        {
            this.Exm && (this.neo?.SetSelectedDisplay(!1); this.neo = PlotAutoSelectOptionComponent_1.PlotAutoSelectOptionComponent.GetDefaultSelectedOptionItem(this.GNv(); this.CurrentContent); this.neo) && (this.neo.SetSelectedDisplay(!0); this.cV0.OnSelectedOptionChanged(), UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(this.neo.GetToggleItem().GetRootComponent(), !0))
        };
        this.Txm = () =>
        {
            this.cV0.OnOptionSelected()
        };
        this.dV0 = t =>
        {
            var i;
            ModelManager_1.ModelManager.SequenceModel?.IsPlaying ? ControllerHolder_1.ControllerHolder.SequenceController.SelectOption(t; this.CurrentContent.Id) : (i = this.CurrentContent.Options[t], ControllerHolder_1.ControllerHolder.FlowController.FlowShowTalk.SelectOption(t, i.Actions))
        };
        this.PlayDelayTime = void 0;
        this.K2n = void 0;
        this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.Drc = 0;
        this.TRy = 0;
        this.hvM = void 0;
        this.RRy = () =>
        {
            var t;
            return this.$2n || this.lZi === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE || this.Drc <= 0 ? 0 : void 0 !== (t = AudioSystem_1.AudioSystem.GetSourcePlayPosition(this.lZi)) ? Math.max(0; this.Drc - t) : Math.max(0; this.TRy - TimeUtil_1.TimeUtil.GetServerTimeStamp())
        };
        this.IRy = () => this.Parent instanceof PlotView_1.PlotView && "LevelC" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel && this.CurrentContent.PlayVoice ? LEVEL_C_PLOT_VIEW_AUTO_SELECT_EXTRA_WAIT_TIME : 0;
        this.uZi = void 0;
        this.Q2n = 1;
        this.X2n = !1;
        this.y$t = !1;
        this.$2n = !1;
        this.Y2n = void 0;
        this.Fbn = 0;
        this.Vbn = 0;
        this.Hbn = void 0;
        this.jbn = void 0;
        this.Wbn = () =>
        {
            if (this.Y2n = void 0; this.Kbn(); this.TextScrollView)
            {
                var i = this.PlotContent.GetTextRenderSize().Y;
                e = this.TextScrollView.RootUIComp?.GetHeight() ?? this.Nra;
                if (this.OptionAdjustItem?.SetHeight(e + OPTIONHEIGHT_OFFSET), !(i <= e))
                {
                    i = this.Qbn();
                    let t = CommonParamById_1.configCommonParamById.GetIntConfig("PlotAutoScrollDelayCharNum") ?? DEFAULT_AUTO_SCROLL_DELAY_CHAR_NUM;
                    var e = this.PlotContent.GetDisplayCharLength();
                    s = (e <= t && (t = this.PlotContent.GetRenderLineCharNum(0)), (t = Math.min(t, Math.max(e - 1, 1))) / i * CommonDefine_1.MILLIONSECOND_PER_SECOND);
                    e = Math.max(e - t, 1);
                    this.Fbn = e / i * CommonDefine_1.MILLIONSECOND_PER_SECOND;
                    this.jbn = TimerSystem_1.GameplayTimerSystem.Delay(this.Xbn, s)
                }
            }
        };
        this.Xbn = () =>
        {
            this.Vbn = 0;
            this.Hbn = TimerSystem_1.GameplayTimerSystem.Forever(() =>
            {
                var t = this.Vbn / this.Fbn;
                this.TextScrollView?.SetScrollProgress(t), 1 <= t && TimerSystem_1.GameplayTimerSystem.Has(this.Hbn) && TimerSystem_1.GameplayTimerSystem.Remove(this.Hbn);
                this.Vbn += 100
            }, 100)
        };
        this.cZi = void 0;
        this.mZi = void 0;
        this.SubtitleAnimationTimer = void 0;
        this.IsInteraction = !1;
        this.IsTextAnimPlaying = !1;
        this.dZi = void 0;
        this.CZi = () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 打字机结束");
            var t = this.cZi?.GetPlayTween();
            t && (t.from = 1);
            this.gZi();
            this.IsTextAnimPlaying = !1;
            this.y$t = !0;
            this.dZi?.()
        };
        this._yM = void 0;
        this.fZi = void 0;
        this.PlotItem.SetUIActive(!1);
        this.LineItem.SetUIActive(!1);
        this.cZi = this.PlotContent.GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        this.mZi = this.PlotContent.GetOwner().GetComponentByClass(UE.UIEffectTextAnimation.StaticClass());
        this.$bn = LanguageSystem_1.LanguageSystem.PackageAudio;
        this.Nra = h?.RootUIComp?.GetHeight() ?? 174;
        this.meo = !1;
        this.OptionLimitBar?.GetRootComponent().SetUIActive(!1);
        this.AutoSelectTimeBar?.GetRootComponent().SetUIActive(!1);
        this.BlockOption?.SetUIActive(!1);
        this.LayOutBase && this.OptionItemBase && (this.OptionItemBase.SetUIActive(!1); this.LayOutBase.RootUIComp.SetAlpha(1); this.ceo = new GenericLayout_1.GenericLayout(this.LayOutBase; this.beo; this.OptionItemBase.GetOwner()); this.ceo.SetActive(!1));
        this.PnlLayoutTwo?.SetUIActive(!1);
        this.UiViewSequence?.AddSequenceFinishEvent("ChoiceClose"; this.TRn);
        this.Exm = this.Parent instanceof PlotView_1.PlotView;
        this.cV0.Init(
        {
            OptionLimitBar: this.OptionLimitBar,
            AutoSelectTimeBar: this.AutoSelectTimeBar,
            ImportantList: this.ImportantList,
            ImportantOptionTipsIcon: this.ImportantOptionTipsIcon,
            ImportantOptionTipsText: this.ImportantOptionTipsText,
            GetCurrentContentDelegate: () => this.CurrentContent,
            GetSelectedOptionDelegate: () => this.neo,
            GetOptionItemsDelegate: () => this.Options,
            GetAudioRemainingTimeDelegate: this.RRy,
            GetAutoSelectExtraWaitTimeDelegate: this.IRy,
            SelectOptionByIndexDelegate: this.dV0,
            SetTextureByPathDelegate: this.SetTextureByPathDelegate,
            RefreshAutoPlayButtonDelegate: this.RefreshAutoPlayButtonDelegate
        })
    }
    get Options()
    {
        return this.ceo?.GetLayoutItemList()
    }
    get HasOptions()
    {
        return !(!this.CurrentContent || !this.CurrentContent.Options) && 0 !== this.CurrentContent.Options.length
    }
    get InteractController()
    {
        if (this.Parent instanceof PlotView_1.PlotView) return this.Parent.InteractController
    }
    OnBeforeHide()
    {
        this.ClearPlotContent();
        this.QMa?.Remove();
        this.QMa = void 0;
        this.cV0.Clear();
        this.ceo?.SetActive(!1);
        this.PnlLayoutTwo?.SetUIActive(!1)
    }
    Clear()
    {
        this.gZi();
        this.ClearCurPlayAudio(), ModelManager_1.ModelManager.PlotModel.IsShowingHeadIcon && (ModelManager_1.ModelManager.PlotModel.IsShowingHeadIcon = !1; this.fZi?.Destroy(); this.fZi = void 0);
        this.Y2n?.Remove();
        this.Y2n = void 0;
        this.Kbn();
        this.cV0.Clear();
        this.b1u(!1);
        this.znu = void 0
    }
    ShowOptions()
    {
        this.HasOptions && (ModelManager_1.ModelManager.PlotModel.OptionEnable = !0; this.SetOptionsShow(!0); this.CurOption = this.jeo(this.CurrentContent.Options); this.ceo.RefreshByData(this.CurOption, () =>
        {
            this.Geo();
            this.cV0.OnOptionsShow()
        }))
    }
    ClearOptions()
    {
        this.CurOption.length = 0;
        this.SetOptionsShow(!1);
        this.neo = void 0;
        this.cV0.Clear()
    }
    OnAutoPlayStateChanged()
    {
        this.cV0.OnAutoPlayStateChanged()
    }
    OnImmersiveInputStateChange()
    {
        this.cV0.OnImmersiveInputStateChange()
    }
    GNv()
    {
        var i = new Array;
        e = this.ceo.GetDisplayGridEndIndex();
        for (let t = 0; t <= e; t++)
        {
            var s = this.ceo.GetLayoutItemByIndex(t);
            s && i.push(s)
        }
        return i
    }
    SetOptionsShow(t)
    {
        t !== this.meo && ((this.meo = t) ? (this.ceo.SetActive(!0); this.PnlLayoutTwo?.SetUIActive(!0); this.UiViewSequence?.PlaySequence("ChoiceStart"); this.BlockOption && (this.BlockOption.SetUIActive(!0); this.QMa = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.BlockOption.SetUIActive(!1);
            this.QMa = void 0
        }, ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.ProtectOptionTime))) : (this.UiViewSequence?.PlaySequence("ChoiceClose"); this.BlockOption && (this.BlockOption.SetUIActive(!1); this.QMa?.Remove(); this.QMa = void 0)))
    }
    jeo(i)
    {
        var e = new Array;
        for (let t = 0; t < i.length; t++)
        {
            var s = i[t];
            o = ModelManager_1.ModelManager.PlotModel.CheckOptionCondition(s, t; this.CurrentContent);
            (o || s.OptionLockTip) && e.push(
            {
                Config: s,
                ConditionCheck: o,
                OnClick: () =>
                {
                    this.Txm()
                }
            })
        }
        return e
    }
    InitInteractOptions()
    {
        var t;
        this.InteractController && (ModelManager_1.ModelManager.PlotModel.OptionEnable = !0; this.SetOptionsShow(!0); t = this.InteractController.ShowOptions; this.ceo.RefreshByData(t; this.Geo))
    }
    UpdatePlotSubtitle(t)
    {
        let i = !1;
        (i = "SystemOption" === t.Type ? t.OptionConfig.KeepPreTalkItem ?? !1 : i) || this.ClearPlotContent();
        this.IsInteraction = !1;
        this.PlaySubtitle(t)
    }
    ClearPlotContent(t = !1)
    {
        this.TextScrollView?.SetScrollProgress(0);
        this.b1u(!1);
        this.uZi = void 0;
        this.X2n = !1;
        this.y$t = !1;
        this.$2n = !1;
        this.Q2n = 1;
        this.gZi();
        this.ClearCurPlayAudio();
        this.Kbn();
        this.Y2n?.Remove();
        this.Y2n = void 0, t || (this.CurrentContent = void 0)
    }
    pZi(t = !0)
    {
        if (!this.$2n && this.CurrentContent.UniversalTone)
        {
            var i = this.CurrentContent.UniversalTone.TimberId || this.uZi?.TimberId;
            e = this.CurrentContent.UniversalTone.UniversalToneId;
            if (i && e)
            {
                var s = InterjectionByTimberIdAndUniversalToneId_1.configInterjectionByTimberIdAndUniversalToneId.GetConfig(i, e);
                if (s) return this.vZi(s, t), !0
            }
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "通用语气配置无法获取，策划检查配置", ["timberId", i], ["universalToneId", e])
        }
        return !1
    }
    b1u(t)
    {
        t ? (this.MZi(this.CurrentContent.TalkAkEvent); this.znu = this.CurrentContent.TalkEndAkEvent) : (this.MZi(this.znu); this.znu = void 0)
    }
    MZi(t)
    {
        var i, e;
        t && (i = (0, AudioSystem_1.parseAudioEventPath)(t.AkEvent)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 播放音频事件", ["name", i]); t.Type === IAction_1.EPostAkEvent.Global ? AudioSystem_1.AudioSystem.PostEvent(i) : t.Type === IAction_1.EPostAkEvent.Target && (t = t.EntityId, (e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t)) ? (e = e.Entity.GetComponent(1)?.Owner)?.IsValid() ? AudioSystem_1.AudioSystem.PostEvent(i, e) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 27, "未能获取到该实体对应的有效Actor", ["entityId", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 27, "实体不存在", ["entityId", t])))
    }
    EZi()
    {
        if (this.$2n) return !1;
        if (this.$bn !== LanguageSystem_1.LanguageSystem.PackageAudio && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 恢复时：音频切换了语言，重播"); this.$bn = LanguageSystem_1.LanguageSystem.PackageAudio; this.ClearCurPlayAudio()); this.lZi !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 恢复时：恢复音频播放"), AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 2,
        {
            TransitionDuration: BREAK_TIME
        });
        this.hZi();
        else if (this.K2n) this.K2n.Resume();
        else
        {
            var t = this.CurrentContent.PlayVoice ? PlotAudioById_1.configPlotAudioById.GetConfig(this.CurrentContent.TidTalk) : void 0;
            if (!t) return !1;
            const e = t.TailTime < 0 ? ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.AudioEndDelay : t.TailTime;
            var i = ExternalSourceSettingById_1.configExternalSourceSettingById.GetConfig(t.ExternalSourceSetting);
            const s = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(t);
            t = (0, AudioSystem_1.parseAudioEventPath)(i.SubtitleEvent);
            PlotTextCommonLogic.Ybn++;
            const o = PlotTextCommonLogic.Ybn;
            this.lZi = AudioSystem_1.AudioSystem.PostEvent(t, void 0,
            {
                ExternalSourceName: i.SubtitleSrc,
                ExternalSourceMediaName: s,
                CallbackMask: 8,
                CallbackHandler: (t, i) =>
                {
                    o !== PlotTextCommonLogic.Ybn ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 废弃的音频回调", ["id", o], ["mediaName", s], ["type", t]) : 0 === t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 音频播放完毕", ["mediaName", s]); this.$2n = !0; this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE; this.wRy(), PlotTextCommonLogic.Ybn++; this.hvM?.(e)) : 3 === t && (t = i.Duration + e; this.LRy(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 音频播放开始", ["mediaName", s], ["duration", t]); this.aZi(), ModelManager_1.ModelManager.PlotModel.PlotTemplate.HandleMouthAnim(this.CurrentContent); this.X2n || this.hZi())
                }
            });
            this.K2n = TimerSystem_1.GameplayTimerSystem.Delay(() =>
            {
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "[PlotTextLogic] 加载剧情音频超时，直接显示剧情文本");
                this.ClearCurPlayAudio();
                this.PlayDelayTime = void 0;
                this.$2n = !0;
                this.hvM?.(0);
                this.hZi()
            }, MAX_LOAD_AUDIO_TIME)
        }
        return !0
    }
    vZi(t, e)
    {
        if (this.K2n) this.K2n.Resume();
        else if (this.$bn !== LanguageSystem_1.LanguageSystem.PackageAudio && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 恢复时：音频切换了语言，重播"); this.$bn = LanguageSystem_1.LanguageSystem.PackageAudio; this.ClearCurPlayAudio()); this.lZi !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 恢复时：恢复音频播放"), AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 2,
        {
            TransitionDuration: BREAK_TIME
        }), e && this.hZi();
        else
        {
            const s = (0, AudioSystem_1.parseAudioEventPath)(t.AkEvent);
            o = PlotTextCommonLogic.Ybn;
            this.lZi = AudioSystem_1.AudioSystem.PostEvent(s, void 0,
            {
                CallbackMask: 8,
                CallbackHandler: (t, i) =>
                {
                    o !== PlotTextCommonLogic.Ybn ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "[PlotViewHud] 废弃的音频回调", ["id", o], ["eventName", s], ["type", t]) : 0 === t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 音频播放完毕", ["eventName", s]); this.$2n = !0; this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE; this.wRy(), PlotTextCommonLogic.Ybn++, e && this.hvM?.(0)) : 3 === t && (t = i.Duration; this.LRy(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 音频播放开始", ["eventName", s], ["duration", t]); this.aZi(), !this.X2n) && e && this.hZi()
                }
            }), e && (this.K2n = TimerSystem_1.GameplayTimerSystem.Delay(() =>
            {
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 17, "加载通用语气音频超时，直接显示剧情文本");
                this.ClearCurPlayAudio();
                this.PlayDelayTime = void 0;
                this.$2n = !0;
                this.hvM?.(0);
                this.hZi()
            }, MAX_LOAD_AUDIO_TIME))
        }
    }
    ClearCurPlayAudio()
    {
        this.aZi(), PlotTextCommonLogic.Ybn++, AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 0,
        {
            TransitionDuration: 0
        });
        this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.wRy()
    }
    aZi()
    {
        TimerSystem_1.GameplayTimerSystem.Has(this.K2n) && TimerSystem_1.GameplayTimerSystem.Remove(this.K2n);
        this.K2n = void 0
    }
    LRy(t)
    {
        this.Drc = t;
        this.TRy = TimeUtil_1.TimeUtil.GetServerTimeStamp() + t
    }
    wRy()
    {
        this.Drc = 0;
        this.TRy = 0
    }
    PlaySubtitle(t)
    {
        if (t)
            if (this.CurrentContent = t; this.b1u(!0), "Option" === this.CurrentContent.Type || "SystemOption" === this.CurrentContent.Type) this.ClearCurPlayAudio();
        this.pZi(!1);
        else
        {
            var i = this.CurrentContent.CaptionParams;
            if (this.uZi = SpeakerById_1.configSpeakerById.GetConfig(this.CurrentContent.WhoId), i && !i.StartTime) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "配置了字幕参数的无法播放语音", ["textId", t?.TidTalk], ["id", t?.Id], ["param", t?.CaptionParams]);
            this.$2n = !0;
            this.hvM?.(0);
            this.CurrentContent !== t ? void 0 : void this.hZi(i.TotalTime, i.IntervalTime);
            this.EZi() || this.pZi() || (this.$2n = !0; this.hvM?.(0); this.CurrentContent === t && this.hZi())
        }
    }
    PauseSubtitle()
    {
        this.CurrentContent && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 暂停字幕"); this.X2n = !0; this.K2n ? (this.K2n.Pause(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 暂停时：音频加载中")) : (this.lZi !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 1,
        {
            TransitionDuration: BREAK_TIME
        }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 暂停时：音频播放中"); this.Y2n?.Remove(); this.Y2n = void 0; this.Kbn(); this.SubtitleAnimationTimer && (this.Q2n = this.mZi.GetSelectorOffset(); this.cZi.Stop(); this.SubtitleAnimationTimer.Pause(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 暂停时：打字机播放中", ["offset";
this.Q2n])))
    }
    ResumeSubtitle(t)
    {
        this.X2n = !1;
        this.PlaySubtitle(t)
    }
    hZi(t, i)
    {
        this.SZi();
        this.yZi();
        this.IZi(t, i);
        this.Y2n = TimerSystem_1.GameplayTimerSystem.Next(() =>
        {
            this.Y2n = TimerSystem_1.GameplayTimerSystem.Next(this.Wbn)
        })
    }
    SZi()
    {
        var t;
        this.PlotItem.SetUIActive(!0), "LevelC" === ModelManager_1.ModelManager.PlotModel.PlotConfig.SubtitleLevel && ModelManager_1.ModelManager.PlotModel.IsUsingNewLevelBStyle() ? (this.NpcName.SetUIActive(!1); this.NpcTitle.SetUIActive(!1); this.LineItem.SetUIActive(!1)) : this.CurrentContent.Type && "Talk" !== this.CurrentContent.Type || "InnerVoice" === this.CurrentContent.Style?.Type ? (this.LineItem.SetUIActive(!1); this.NpcName.SetUIActive(!1); this.NpcTitle.SetUIActive(!1)) : (this.LineItem.SetUIActive(!0); t = PublicUtil_1.PublicUtil.GetConfigTextByTable(0; this.uZi.Id), StringUtils_1.StringUtils.IsEmpty(t) ? this.NpcName.SetUIActive(!1) : (this.NpcName.SetUIActive(!0); this.NpcName.SetText(t)); t = PublicUtil_1.PublicUtil.GetConfigTextByTable(1; this.uZi.Id), StringUtils_1.StringUtils.IsEmpty(t) ? this.NpcTitle.SetUIActive(!1) : (this.NpcTitle.SetUIActive(!0); this.NpcTitle.SetText(t)))
    }
    yZi()
    {
        if ("NoTextItem" === this.CurrentContent.Type) this.PlotContent.SetUIActive(!1);
        else
        {
            this.PlotContent.SetUIActive(!0);
            let t = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(this.CurrentContent.TidTalk);
            StringUtils_1.StringUtils.IsEmpty(t) && (ControllerHolder_1.ControllerHolder.FlowController.LogError("字幕为空", ["id";
this.CurrentContent.TidTalk]); t = this.CurrentContent.TidTalk);
            var i = "LevelD" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel;
            t = ModelManager_1.ModelManager.PlotModel.PlotTextReplacer.Replace(t, i);
            this.PlotContent.SetGameRichText(!0);
            this.PlotContent.SetText(t);
            this._yM?.(t)
        }
    }
    Qbn()
    {
        return this.IsInteraction ? ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedInteraction : "LevelC" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel ? ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedLevelC : ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedLevelD
    }
    Kbn()
    {
        TimerSystem_1.GameplayTimerSystem.Has(this.Hbn) && TimerSystem_1.GameplayTimerSystem.Remove(this.Hbn), TimerSystem_1.GameplayTimerSystem.Has(this.jbn) && TimerSystem_1.GameplayTimerSystem.Remove(this.jbn);
        this.Hbn = void 0;
        this.jbn = void 0
    }
    IZi(i, e)
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "CD级", ["字幕：";
this.PlotContent.GetText()]); this.cZi)
            if (this.SubtitleAnimationTimer) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 恢复时：恢复打字机动画", ["offset";
this.Q2n]);
        this.SubtitleAnimationTimer.Resume();
        this.cZi.GetPlayTween().from = this.Q2n;
        this.cZi.GetPlayTween().duration *= this.Q2n;
        this.cZi.Play();
        else if (this.y$t) this.mZi.SetSelectorOffset(0);
        else
        {
            var s = this.PlotContent.GetDisplayCharLength();
            this.cZi.Stop();
            let t = 1;
            t = i || (this.IsInteraction ? s / ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedInteraction : "LevelC" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel ? s / ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedLevelC : s / ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedLevelD);
            this.mZi.SetSelectorOffset(1);
            this.cZi.GetPlayTween().duration = t;
            this.cZi.Play();
            this.IsTextAnimPlaying = !0, t *= CommonDefine_1.MILLIONSECOND_PER_SECOND;
            this.PlayDelayTime = e ? e * CommonDefine_1.MILLIONSECOND_PER_SECOND : 0;
            this.TZi(t)
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 19, "找不到字幕动画组件");
        this.CZi()
    }
    TZi(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotTextLogic] 打字机开始", ["duration", t]);
        this.gZi();
        t = Math.max(t, TimerSystem_1.MIN_TIME);
        this.SubtitleAnimationTimer = TimerSystem_1.GameplayTimerSystem.Delay(this.CZi, t)
    }
    gZi()
    {
        TimerSystem_1.GameplayTimerSystem.Has(this.SubtitleAnimationTimer) && TimerSystem_1.GameplayTimerSystem.Remove(this.SubtitleAnimationTimer);
        this.SubtitleAnimationTimer = void 0
    }
    SetPlotContentAnimFinishCallback(t)
    {
        this.dZi = t
    }
    SetPlotContentUpdateCallback(t)
    {
        this._yM = t
    }
    SetPlotAudioEndCallback(t)
    {
        this.hvM = t
    }
    ForceSkipPlotContentAnim()
    {
        this.cZi.Stop();
        this.mZi.SetSelectorOffset(0);
        this.Kbn();
        this.TextScrollView?.SetScrollProgress(1);
        this.CZi()
    }
    GetPlotContentAnimDuration()
    {
        return this.cZi.GetPlayTween().duration
    }
    HandlePortraitVisible(t, i, e)
    {
        i && e && (i.Visible && !ModelManager_1.ModelManager.PlotModel.IsShowingHeadIcon ? (ModelManager_1.ModelManager.PlotModel.IsShowingHeadIcon = !0; this.fZi = new PlotPortraitItem_1.PlotPortraitItem; this.fZi.OpenAsync(t, i.HeadStyleConfig).finally(e)) : i.Visible && ModelManager_1.ModelManager.PlotModel.IsShowingHeadIcon ? (this.fZi.CloseAsync(); this.fZi = new PlotPortraitItem_1.PlotPortraitItem; this.fZi.OpenAsync(t, i.HeadStyleConfig).finally(e)) : !i.Visible && ModelManager_1.ModelManager.PlotModel.IsShowingHeadIcon ? (ModelManager_1.ModelManager.PlotModel.IsShowingHeadIcon = !1; this.fZi.CloseAsync().finally(e); this.fZi = void 0) : e())
    }
    async DestroyPortraitItem()
    {
        ModelManager_1.ModelManager.PlotModel.IsShowingHeadIcon && (ModelManager_1.ModelManager.PlotModel.IsShowingHeadIcon = !1, await this.fZi.CloseAsync(); this.fZi = void 0)
    }
    OnTick(t)
    {
        this.cV0.OnTick(t; this.MuteTimeLimitedOption)
    }
}(exports.PlotTextCommonLogic = PlotTextCommonLogic).Ybn = 0;
//# sourceMappingURL=PlotTextLogic.js.map
