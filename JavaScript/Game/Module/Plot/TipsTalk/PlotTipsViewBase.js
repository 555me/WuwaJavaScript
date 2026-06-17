"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotTipsViewBase = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    ExternalSourceSettingById_1 = require("../../../../Core/Define/ConfigQuery/ExternalSourceSettingById"),
    InterjectionByTimberIdAndUniversalToneId_1 = require(
        "../../../../Core/Define/ConfigQuery/InterjectionByTimberIdAndUniversalToneId"),
    PlotAudioById_1 = require("../../../../Core/Define/ConfigQuery/PlotAudioById"),
    SpeakerById_1 = require("../../../../Core/Define/ConfigQuery/SpeakerById"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ObjectUtils_1 = require("../../../../Core/Utils/ObjectUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    IAction_1 = require("../../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../Common/PublicUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiLayerType_1 = require("../../../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    PlotAudioModel_1 = require("../PlotAudioModel"),
    BREAK_TIME = 1e3;
class PlotTipsViewBase extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.m3d = void 0, this.Ebn = void 0, this.ybn = void 0, this.Izm = !1, this.lZi =
            AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.Ybn = 0, this.Lbn = new Map, this.$bn = "", this
            .ResourceId = "", this.IconItem = void 0, this.SubtitleItem = void 0, this.NameItem = void 0, this
            .OverrideAudioEventName = void 0, this.OverrideAudioSrcName = void 0, this.SPe = void 0, this
            .FirstShow = !1, this.LastHide = !1, this.Mto = e => {
                var t, i;
                this.ybn ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26,
                    "[PlotTips] 语音完成或没有语音，恢复提交字幕定时"), this.ybn.Resume()) : (this.Ebn !== e && (this.Ebn = e,
                    this.MZi(), t = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(this.Ebn.TidTalk),
                    t = ModelManager_1.ModelManager.PlotModel.PlotTextReplacer.Replace(t, !0) ?? "",
                    this.SubtitleItem?.SetText(t), (i = this.Lbn.get(this.Ebn.WhoId)) ? this.IconItem
                    ?.SetTexture(i) : ControllerHolder_1.ControllerHolder.FlowController.LogError(
                        "[PlotTips] 没有头像"), i = PublicUtil_1.PublicUtil.GetConfigTextByTable(0, e
                        .WhoId ?? ""), StringUtils_1.StringUtils.IsEmpty(i) ? ControllerHolder_1
                    .ControllerHolder.FlowController.LogError("[PlotTips] 没有对话人") : this.NameItem
                    ?.SetText(i), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Plot", 26, "[PlotTips] 字幕:",
                    ["Text", t]), this.$bn !== LanguageSystem_1.LanguageSystem.PackageAudio && (this
                    .lZi !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (this.Ybn++, AudioSystem_1
                        .AudioSystem.ExecuteAction(this.lZi, 0, {
                            TransitionDuration: 0
                        }), this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE), this.$bn =
                    LanguageSystem_1.LanguageSystem.PackageAudio), this.EZi() || this.pZi() || this.Rbn(
                    this.Ebn.CaptionParams?.TotalTime || ModelManager_1.ModelManager.PlotModel
                    .PlotGlobalConfig.DefaultDurationPrompt))
            }, this.Qzi = e => {
                this.SetUiActive(!e)
            }, this.Eto = (e = !1, t = !0) => {
                this.Izm === e || !e && this.IsHideOrHiding || ((this.Izm = e) ? (t && this.SetUiActive(!1),
                        this.Abn(), ControllerHolder_1.ControllerHolder.FlowController.CountDownSkip(!0)) :
                    (t && this.SetUiActive(!0), ModelManager_1.ModelManager.PlotModel.CurTalkItem && this
                        .Mto(ModelManager_1.ModelManager.PlotModel.CurTalkItem), ControllerHolder_1
                        .ControllerHolder.FlowController.CountDownSkip(!1)))
            }, this.rto = () => {
                this.ybn?.Remove(), this.ybn = void 0, this.Ebn = void 0, this.lZi !== AudioSystem_1
                    .INVALID_AUDIO_EVENT_VALUE && AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 0), this
                    .lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.Ybn++
            }
    }
    async OpenAsync(e) {
        if (!(this.m3d = e)
            ?.ViewName) return !1;
        if (this.FirstShow = !0, await this.CreateThenShowByResourceIdAsync(this.ResourceId, this
            .GetParentItem(), !0), this.m3d?.ViewName) {
            var t = UiManager_1.UiManager.GetViewByName(e.ViewName);
            if (!t) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotViewHud] 父界面已经不在，子界面直接关闭",
                ["parent", e.ViewName]), this.CloseAsync(), !1;
            t.AddChild(this), t.IsHideOrHiding && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26,
                "[PlotViewHud] 父界面已经隐藏，attach时子界面主动隐藏"), this.Hide())
        }
        return !0
    }
    GetParentItem() {
        return UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.HUD)
    }
    async CloseAsync() {
        this.LastHide = !0, await this.HideAsync(), await this.DestroyAsync()
    }
    OnInit() {}
    f3d() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UpdatePlotSubtitle, this.Mto), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.HidePlotUi, this.Qzi), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.HangPlotViewHud, this.Eto), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.ClearPlotSubtitle, this.rto)
    }
    g3d() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UpdatePlotSubtitle, this.Mto), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.HidePlotUi, this.Qzi), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.HangPlotViewHud, this.Eto), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.ClearPlotSubtitle, this.rto)
    }
    async OnCreateAsync() {
        var e = new Array;
        if (this.m3d?.TipsTalkTexturePaths) {
            for (const t of this.m3d.TipsTalkTexturePaths) {
                const i = new CustomPromise_1.CustomPromise;
                e.push(i.Promise), ResourceSystem_1.ResourceSystem.LoadAsync(t[1], UE.Texture, e => {
                    ObjectUtils_1.ObjectUtils.IsValid(e) && this.Lbn.set(t[0], e), i.SetResult()
                })
            }
            await Promise.all(e)
        }
    }
    OnStart() {
        this.OnInit(), ModelManager_1.ModelManager.PlotModel.CurTalkItem && this.Mto(ModelManager_1.ModelManager
            .PlotModel.CurTalkItem), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this
            .GetOriginalItem()), this.$bn = LanguageSystem_1.LanguageSystem.PackageAudio
    }
    OnAfterShow() {
        this.f3d(), this.Eto(ModelManager_1.ModelManager.PlotModel.HangViewHud, !1)
    }
    OnBeforeHide() {
        this.g3d(), this.LastHide || this.Eto(!0, !1)
    }
    OnBeforeDestroy() {
        this.Lbn.clear(), this.rto(), this.SPe?.Clear(), ControllerHolder_1.ControllerHolder.FlowController
            .CountDownSkip(!1)
    }
    async OnShowAsyncImplementImplement() {
        this.FirstShow && (this.FirstShow = !1, await this.PlaySequenceAsync("Start"))
    }
    async OnHideAsyncImplementImplement() {
        this.LastHide && (this.LastHide = !1, await this.PlaySequenceAsync("Close"))
    }
    async PlaySequenceAsync(e, t = !1, i = !1, s = void 0) {
        var o = new CustomPromise_1.CustomPromise;
        await this.SPe.PlaySequenceAsync(e, o, t, i, s)
    }
    Rbn(e, t = !1) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotTips] 开始延迟完成字幕", ["delay", e], ["isPause",
            t]), this.ybn = TimerSystem_1.TimerSystem.Delay(() => {
                var e = this.Ebn;
                this.rto(), ControllerHolder_1.ControllerHolder.FlowController.FlowShowTalk.SubmitSubtitle(
                    e)
            }, e * CommonDefine_1.MILLIONSECOND_PER_SECOND), t && this.ybn.Pause()
    }
    Abn() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotTips] 暂停字幕"), this.ybn?.Pause(), this.lZi !==
            AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26,
                "[PlotTips] 暂停音频播放"), AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 1, {
                TransitionDuration: BREAK_TIME
            }))
    }
    EZi() {
        var e = this.Ebn.PlayVoice ? PlotAudioById_1.configPlotAudioById.GetConfig(this.Ebn.TidTalk) : void 0;
        if (!e) return !1;
        var t = ExternalSourceSettingById_1.configExternalSourceSettingById.GetConfig(e.ExternalSourceSetting);
        const i = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(e);
        e = (0, AudioSystem_1.parseAudioEventPath)(t.SubtitleEvent);
        if (this.lZi === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotTips] 语音播放", ["mediaName", i]), this
            .Ybn++;
            const s = this.Ybn;
            this.lZi = AudioSystem_1.AudioSystem.PostEvent(this.OverrideAudioEventName ?? e, this.m3d
                ?.AudioAttachActor, {
                    ExternalSourceName: this.OverrideAudioSrcName ?? t.SubtitleSrc,
                    ExternalSourceMediaName: i,
                    CallbackMask: 1,
                    CallbackHandler: (e, t) => {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotTips] 语音播放完成回调", [
                            "mediaName", i
                        ], ["callbackType", e]), 0 === e && s === this.Ybn && (this.lZi =
                            AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.Rbn(this.Ebn.CaptionParams
                                ?.IntervalTime || ModelManager_1.ModelManager.PlotModel
                                .PlotGlobalConfig.AudioEndWaitTimePrompt, this.Izm))
                    }
                })
        } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotTips] 恢复语音播放", ["mediaName", i]),
            AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 2, {
                TransitionDuration: BREAK_TIME
            }), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotTips] 恢复音频播放", ["mediaName", i]);
        return !0
    }
    pZi() {
        if (!this.Ebn?.UniversalTone) return !1;
        var e = this.Ebn.UniversalTone.TimberId || SpeakerById_1.configSpeakerById.GetConfig(this.Ebn.WhoId)
            ?.TimberId,
            t = this.Ebn.UniversalTone.UniversalToneId;
        if (!e || !t) return ControllerHolder_1.ControllerHolder.FlowController.LogError("语气配置无效"), !1;
        var i = InterjectionByTimberIdAndUniversalToneId_1.configInterjectionByTimberIdAndUniversalToneId
            .GetConfig(e, t);
        if (!i) return ControllerHolder_1.ControllerHolder.FlowController.LogError("无法获取语气配置", ["timberId", e],
            ["tone", t]), !1;
        const s = (0, AudioSystem_1.parseAudioEventPath)(i.AkEvent);
        if (this.lZi === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotTips] 语气播放", ["event", s]), this.Ybn++;
            const o = this.Ybn;
            this.lZi = AudioSystem_1.AudioSystem.PostEvent(s, void 0, {
                CallbackMask: 1,
                CallbackHandler: (e, t) => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotTips] 语气播放完成回调", [
                        "event", s
                    ]), 0 === e && o === this.Ybn && (this.lZi = AudioSystem_1
                        .INVALID_AUDIO_EVENT_VALUE, this.Rbn(this.Ebn.CaptionParams
                            ?.IntervalTime || ModelManager_1.ModelManager.PlotModel
                            .PlotGlobalConfig.AudioEndWaitTimePrompt, this.Izm))
                }
            })
        } else AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 2, {
            TransitionDuration: BREAK_TIME
        });
        return !0
    }
    MZi() {
        var e, t, i = this.Ebn.TalkAkEvent;
        i && (e = (0, AudioSystem_1.parseAudioEventPath)(i.AkEvent)) && (i.Type === IAction_1.EPostAkEvent
            .Global ? AudioSystem_1.AudioSystem.PostEvent(e) : i.Type === IAction_1.EPostAkEvent.Target && (
                i = i.EntityId, (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i)) ? (
                    t = t.Entity.GetComponent(1)
                    ?.Owner)
                ?.IsValid() ? AudioSystem_1.AudioSystem.PostEvent(e, t) : Log_1.Log.CheckError() && Log_1
                .Log.Error("Event", 26, "未能获取到该实体对应的有效Actor", ["entityId", i]) : Log_1.Log.CheckError() &&
                Log_1.Log.Error("Event", 26, "实体不存在", ["entityId", i])))
    }
    get IsHang() {
        return this.Izm
    }
    GetViewName() {
        return this.m3d?.ViewName
    }
}
exports.PlotTipsViewBase = PlotTipsViewBase;
//# sourceMappingURL=PlotTipsViewBase.js.map
