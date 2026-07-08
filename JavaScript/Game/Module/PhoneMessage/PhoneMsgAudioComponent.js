"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneMsgAudioComponent = exports.PLOT_SILENCE_EXTERNAL_SOURCE_NAME = exports.PLOT_SILENCE_AUDIO_EVENT = exports.PLOT_PHONE_MESSAGE_EXTERNAL_SOURCE_NAME = exports.PLOT_PHONE_MESSAGE_AUDIO_EVENT = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
PlotAudioById_1 = require("../../../Core/Define/ConfigQuery/PlotAudioById");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
PlotAudioModel_1 = require("../Plot/PlotAudioModel");
MAX_LOAD_AUDIO_TIME = 3e3;
exports.PLOT_PHONE_MESSAGE_AUDIO_EVENT = "play_vo_external_phone_message";
exports.PLOT_PHONE_MESSAGE_EXTERNAL_SOURCE_NAME = "external_vo_phone_message";
exports.PLOT_SILENCE_AUDIO_EVENT = "play_external_silence";
exports.PLOT_SILENCE_EXTERNAL_SOURCE_NAME = "external_silence";
class PhoneMsgAudioComponent
{
    constructor()
    {
        this.wTt = 0;
        this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.sye = !1;
        this.v$e = !1;
        this.CRC = void 0;
        this.pRC = void 0;
        this.vRC = void 0;
        this.yRC = void 0;
        this.idv = () =>
        {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 43, "[PhoneMsgAudioComponent] 音频加载超时");
            this.StopAudio();
            this.yRC?.()
        }
    }
    Init(t)
    {
        this.pRC = t.OnAudioStartDelegate;
        this.vRC = t.OnAudioEndDelegate;
        this.yRC = t.OnAudioLoadTimeoutDelegate
    }
    TryPlayPhoneMessageVoice(t)
    {
        if (this.sye || this.v$e) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 43, "正在播放音频，无法同时播放"), !1;
        t = t.PlayVoice ? PlotAudioById_1.configPlotAudioById.GetConfig(t.TidTalk) : void 0;
        if (!t) return !1;
        t = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(t);
        this.v$e = !0;
        const i = this.wTt;
        return this.lZi = AudioSystem_1.AudioSystem.PostEvent(exports.PLOT_PHONE_MESSAGE_AUDIO_EVENT, void 0,
        {
            ExternalSourceName: exports.PLOT_PHONE_MESSAGE_EXTERNAL_SOURCE_NAME,
            ExternalSourceMediaName: t,
            CallbackMask: 9,
            CallbackHandler: (t, o) =>
            {
                this.rdv(i, t, o)
            }
        });
        this.odv(), !0
    }
    StopAudio()
    {
        this.ndv();
        this.wTt++, AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 0,
        {
            TransitionDuration: 0
        });
        this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.sye = !1;
        this.v$e = !1
    }
    odv()
    {
        this.CRC || (this.v$e ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 43, "[PhoneMsgAudioComponent] 正在加载音频，无法添加音频加载超时定时器") : this.sye ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 43, "[PhoneMsgAudioComponent] 正在播放音频，无法添加音频加载超时定时器") : this.CRC = TimerSystem_1.GameplayTimerSystem.Delay(this.idv, MAX_LOAD_AUDIO_TIME))
    }
    ndv()
    {
        this.CRC && (TimerSystem_1.GameplayTimerSystem.Remove(this.CRC); this.CRC = void 0)
    }
    rdv(t, o, i)
    {
        t === this.wTt && (0 === o ? this.wvo() : 3 === o && this.Rlg())
    }
    Rlg()
    {
        this.v$e = !1;
        this.sye = !0;
        this.ndv();
        this.pRC?.()
    }
    wvo()
    {
        this.sye = !1;
        this.wTt++;
        this.vRC?.()
    }
}
exports.PhoneMsgAudioComponent = PhoneMsgAudioComponent;
//# sourceMappingURL=PhoneMsgAudioComponent.js.map
