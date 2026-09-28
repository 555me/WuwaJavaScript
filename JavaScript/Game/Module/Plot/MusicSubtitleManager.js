"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MusicSubtitleManager = void 0;
const cpp_1 = require("cpp");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
UiManager_1 = require("../../Ui/UiManager");
AUDIO_START_SYNC_THRESHOLD = 40;
class MusicSubtitleManager
{
    static Play(t)
    {
        if (this.ZES || void 0 !== this.eIS) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "[MusicSubtitle] 已有音乐字幕正在播放或打开界面，忽略重复请求", ["Event";
this.ZES?.Event]);
        else
        {
            const e = (0, AudioSystem_1.parseAudioEventPath)(t.AkEvent);
            if (t.MusicSubtitleGroupTag && e)
            {
                var i = cpp_1.KuroTime.GetMilliseconds64();
                const s = {
                    RequestId: ++this.tIS,
                    MusicSubtitleGroupTag: t.MusicSubtitleGroupTag,
                    Event: e,
                    Handle: AudioSystem_1.INVALID_AUDIO_EVENT_VALUE,
                    RequestTime: i,
                    AudioStartTime: void 0,
                    HasHandledDuration: !1,
                    Listener: void 0
                };
                this.ZES = s, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕请求开始", ["time", i]);
                s.Handle = AudioSystem_1.AudioSystem.PostEvent(e, void 0,
                {
                    CallbackHandler: t =>
                    {
                        this.iIS(s, t)
                    },
                    CallbackMask: 9
                });
                s.Handle === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE ? (this.ZES = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕播放失败", ["akEvent", e])) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 57, "[MusicSubtitle][Game.Action] PostEvent", ["Event", e]); i = {
                    RequestId: s.RequestId
                }; this.eIS = s.RequestId, UiManager_1.UiManager.OpenView("MusicSubtitleView", i; t =>
                {
                    this.eIS === s.RequestId && (this.eIS = void 0), t || this.ZES !== s || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕界面打开失败", ["akEvent", e]); this.Stop(s.RequestId))
                }))
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "[MusicSubtitle] 音乐字幕配置错误", ["MusicSubtitleGroupTag", t.MusicSubtitleGroupTag], ["AkEvent", t.AkEvent])
        }
    }
    static GetMusicSubtitleGroupTag(t)
    {
        return this.rIS(t)?.MusicSubtitleGroupTag
    }
    static AttachView(t, i)
    {
        t = this.rIS(t);
        return !!t && (t.Listener = i, t.HasHandledDuration && this.oIS(t), !0)
    }
    static DetachView(t, i)
    {
        t = this.rIS(t);
        t?.Listener === i && (t.Listener = void 0)
    }
    static GetSourcePlayPosition(t)
    {
        t = this.rIS(t);
        if (t) return AudioSystem_1.AudioSystem.GetSourcePlayPosition(t.Handle)
    }
    static Seek(t, i)
    {
        t = this.rIS(t);
        t && AudioSystem_1.AudioSystem.SeekOnEvent(t.Event, i,
        {
            Handle: t.Handle
        })
    }
    static Stop(t)
    {
        t = this.rIS(t);
        t && (this.ZES = void 0; t.Listener = void 0, AudioSystem_1.AudioSystem.ExecuteAction(t.Handle, 0))
    }
    static rIS(t)
    {
        var i = this.ZES;
        return i?.RequestId === t ? i : void 0
    }
    static iIS(t, i)
    {
        var e;
        this.ZES === t && (0 === i ? (this.ZES = void 0; e = t.Listener; t.Listener = void 0, e?.OnAudioEnd(t.Event)) : 3 !== i || t.HasHandledDuration || (t.HasHandledDuration = !0; t.AudioStartTime = cpp_1.KuroTime.GetMilliseconds64(); e = t.AudioStartTime - t.RequestTime, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕正式开始", ["delayTime", e]), e > AUDIO_START_SYNC_THRESHOLD ? (i = Math.trunc(e); this.Seek(t.RequestId, i); t.AudioStartTime = t.RequestTime; this.oIS(t, i)) : this.oIS(t)))
    }
    static oIS(t, i)
    {
        var e = t.Listener;
        e && void 0 !== t.AudioStartTime && (i = i ?? AudioSystem_1.AudioSystem.GetSourcePlayPosition(t.Handle) ?? cpp_1.KuroTime.GetMilliseconds64() - t.AudioStartTime, e.OnAudioStart(i, t.Event))
    }
}(exports.MusicSubtitleManager = MusicSubtitleManager).ZES = void 0;
MusicSubtitleManager.eIS = void 0;
MusicSubtitleManager.tIS = 0;
//# sourceMappingURL=MusicSubtitleManager.js.map
