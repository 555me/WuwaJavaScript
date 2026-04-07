"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotTextAudioComponent = void 0;
const AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    LanguageSystem_1 = require("../../../../../Core/Common/LanguageSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ExternalSourceSettingById_1 = require("../../../../../Core/Define/ConfigQuery/ExternalSourceSettingById"),
    InterjectionByTimberIdAndUniversalToneId_1 = require("../../../../../Core/Define/ConfigQuery/InterjectionByTimberIdAndUniversalToneId"),
    PlotAudioById_1 = require("../../../../../Core/Define/ConfigQuery/PlotAudioById"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    IAction_1 = require("../../../../../UniverseEditor/Interface/IAction"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    PlotAudioModel_1 = require("../../PlotAudioModel"),
    MAX_LOAD_AUDIO_TIME = 3e3,
    BREAK_TIME = 1e3;
class PlotTextAudioComponent {
    constructor() {
        this.wTt = 0, this.SMC = "", this.Drc = 0, this.MMC = 0, this.EMC = void 0, this.IMC = void 0, this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.sye = !1, this.v$e = !1, this.Gjr = !1, this.TMC = void 0, this.$bn = LanguageSystem_1.LanguageSystem.PackageAudio, this.RMC = void 0, this.LMC = void 0, this.bMC = void 0, this.OnAudioLoadTimeout = () => {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 43, "[PlotAudioComponent] 音频加载超时"), this.StopAudio(), this.bMC?.()
        }
    }
    Init(t) {
        this.RMC = t.OnAudioStartDelegate, this.LMC = t.OnAudioEndDelegate, this.bMC = t.OnAudioLoadTimeoutDelegate
    }
    PlayTalkAudio(t) {
        if (this.sye || this.v$e) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 43, "正在播放音频，无法同时播放"), !1;
        this.v$e = !0;
        var i = t.PlotAudioConfig,
            o = ExternalSourceSettingById_1.configExternalSourceSettingById.GetConfig(i.ExternalSourceSetting),
            i = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(i);
        const e = (0, AudioSystem_1.parseAudioEventPath)(o.SubtitleEvent),
            s = (this.MMC = 0, this.EMC = t, this.wTt);
        return this.lZi = AudioSystem_1.AudioSystem.PostEvent(e, void 0, {
            ExternalSourceName: o.SubtitleSrc,
            ExternalSourceMediaName: i,
            CallbackMask: 1048584,
            CallbackHandler: (t, i) => {
                this.OnAudioPlayCallback(s, e, t, i)
            }
        }), this.AddAudioLoadTimeoutTimer(), !0
    }
    TryPlayTalkAudioByTalkItem(t) {
        t = t.PlayVoice ? PlotAudioById_1.configPlotAudioById.GetConfig(t.TidTalk) : void 0;
        return !!t && this.PlayTalkAudio({
            PlotAudioConfig: t
        })
    }
    PlayTone(t) {
        if (this.sye || this.v$e) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 43, "正在播放音频，无法同时播放"), !1;
        this.v$e = !0;
        var i = InterjectionByTimberIdAndUniversalToneId_1.configInterjectionByTimberIdAndUniversalToneId.GetConfig(t.TimberId, t.UniversalToneId);
        if (!i) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 43, "通用语气配置无法获取，策划检查配置"), !1;
        const o = (0, AudioSystem_1.parseAudioEventPath)(i.AkEvent),
            e = this.wTt;
        return this.SMC = o, this.MMC = 1, this.IMC = t, this.lZi = AudioSystem_1.AudioSystem.PostEvent(o, void 0, {
            CallbackMask: 1048584,
            CallbackHandler: (t, i) => {
                this.OnAudioPlayCallback(e, o, t, i)
            }
        }), this.AddAudioLoadTimeoutTimer(), !0
    }
    TryPlayToneByTalkItem(t) {
        return !this.sye && !this.v$e && !(!(t = t.UniversalTone) || void 0 === t.TimberId || void 0 === t.UniversalToneId) && (t = {
            TimberId: t.TimberId,
            UniversalToneId: t.UniversalToneId
        }, this.PlayTone(t))
    }
    PlayAkEvent(t) {
        var i, o;
        t && (i = (0, AudioSystem_1.parseAudioEventPath)(t.AkEvent)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 43, "[PlotAudioComponent] 播放音频事件", ["name", i]), t.Type === IAction_1.EPostAkEvent.Global ? AudioSystem_1.AudioSystem.PostEvent(i) : t.Type === IAction_1.EPostAkEvent.Target && (t = t.EntityId, (o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t)) ? (o = o.Entity.GetComponent(1)?.Owner)?.IsValid() ? AudioSystem_1.AudioSystem.PostEvent(i, o) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "未能获取到该实体对应的有效Actor", ["entityId", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "实体不存在", ["entityId", t])))
    }
    PlayTalkItemStartEvent(t) {
        this.PlayAkEvent(t.TalkAkEvent)
    }
    PlayTalkItemEndEvent(t) {
        this.PlayAkEvent(t.TalkEndAkEvent)
    }
    PauseAudio() {
        this.Gjr || (this.v$e ? (this.TMC?.Pause(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 43, "[PlotAudioComponent] 暂停音频加载超时定时器")) : this.lZi !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 43, "[PlotAudioComponent] 暂停音频播放"), AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 1, {
            TransitionDuration: BREAK_TIME
        }), this.Gjr = !0))
    }
    ResumeAudio() {
        this.Gjr && (this.v$e ? (this.TMC?.Resume(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 43, "[PlotAudioComponent] 恢复音频加载超时定时器")) : this.lZi !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (this.$bn !== LanguageSystem_1.LanguageSystem.PackageAudio ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 43, "[PlotTextLogic] 恢复时：音频切换了语言，重播"), this.$bn = LanguageSystem_1.LanguageSystem.PackageAudio, this.StopAudio(), this.Replay()) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 43, "[PlotAudioComponent] 恢复时音频播放"), AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 2, {
            TransitionDuration: BREAK_TIME
        }), this.Gjr = !1)))
    }
    StopAudio() {
        this.RemoveAudioLoadTimeoutTimer(), this.wTt++, AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 0, {
            TransitionDuration: 0
        }), this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.SMC = "", this.sye = !1, this.v$e = !1, this.Gjr = !1
    }
    Replay() {
        switch (this.MMC) {
            case 0:
                this.EMC && this.PlayTalkAudio(this.EMC);
                break;
            case 1:
                this.IMC && this.PlayTone(this.IMC)
        }
    }
    OnAudioPlayCallback(t, i, o, e) {
        t !== this.wTt ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 43, "[PlotViewHud] 废弃的音频回调", ["id", t], ["eventName", i], ["type", o]) : 0 === o ? this.OnAudioEnd() : 3 === o && (this.Drc = e.Duration, this.OnAudioStart())
    }
    AddAudioLoadTimeoutTimer() {
        this.TMC ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 43, "[PlotAudioComponent] 音频加载超时定时器已存在") : this.v$e ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 43, "[PlotAudioComponent] 正在加载音频，无法添加音频加载超时定时器") : this.sye ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 43, "[PlotAudioComponent] 正在播放音频，无法添加音频加载超时定时器") : this.TMC = TimerSystem_1.GameplayTimerSystem.Delay(this.OnAudioLoadTimeout, MAX_LOAD_AUDIO_TIME)
    }
    RemoveAudioLoadTimeoutTimer() {
        this.TMC && (TimerSystem_1.GameplayTimerSystem.Remove(this.TMC), this.TMC = void 0)
    }
    OnAudioStart() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 43, "[PlotViewHud] 音频播放开始"), this.v$e = !1, this.sye = !0, this.RemoveAudioLoadTimeoutTimer(), this.RMC?.()
    }
    OnAudioEnd() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 43, "[PlotViewHud] 音频播放完毕"), this.sye = !1, this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.wTt++, this.LMC?.()
    }
    GetAudioDuration() {
        return this.Drc
    }
    GetIsPlaying() {
        return this.sye
    }
    GetIsLoading() {
        return this.v$e
    }
    GetIsPaused() {
        return this.Gjr
    }
    GetPlayType() {
        return this.MMC
    }
    GetEventName() {
        return this.SMC
    }
}
exports.PlotTextAudioComponent = PlotTextAudioComponent;
//# sourceMappingURL=PlotTextAudioComponent.js.map