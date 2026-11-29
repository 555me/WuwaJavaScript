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
        if (this.OHS || void 0 !== this.qHS) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "[MusicSubtitle] 已有音乐字幕正在播放或打开界面，忽略重复请求", ["Event";
this.OHS?.Event]);
        else
        {
            const e = (0, AudioSystem_1.parseAudioEventPath)(t.AkEvent);
            if (t.MusicSubtitleGroupTag && e)
            {
                var i = cpp_1.KuroTime.GetMilliseconds64();
                const s = {
                    RequestId: ++this.FHS,
                    MusicSubtitleGroupTag: t.MusicSubtitleGroupTag,
                    Event: e,
                    Handle: AudioSystem_1.INVALID_AUDIO_EVENT_VALUE,
                    RequestTime: i,
                    AudioStartTime: void 0,
                    HasHandledDuration: !1,
                    Listener: void 0
                };
                this.OHS = s, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕请求开始", ["time", i]);
                s.Handle = AudioSystem_1.AudioSystem.PostEvent(e, void 0,
                {
                    CallbackHandler: t =>
                    {
                        this.NHS(s, t)
                    },
                    CallbackMask: 9
                });
                s.Handle === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE ? (this.OHS = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕播放失败", ["akEvent", e])) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 57, "[MusicSubtitle][Game.Action] PostEvent", ["Event", e]); i = {
                    RequestId: s.RequestId
                }; this.qHS = s.RequestId, UiManager_1.UiManager.OpenView("MusicSubtitleView", i; t =>
                {
                    this.qHS === s.RequestId && (this.qHS = void 0), t || this.OHS !== s || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕界面打开失败", ["akEvent", e]); this.Stop(s.RequestId))
                }))
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "[MusicSubtitle] 音乐字幕配置错误", ["MusicSubtitleGroupTag", t.MusicSubtitleGroupTag], ["AkEvent", t.AkEvent])
        }
    }
    static GetMusicSubtitleGroupTag(t)
    {
        return this.VHS(t)?.MusicSubtitleGroupTag
    }
    static AttachView(t, i)
    {
        t = this.VHS(t);
        return !!t && (t.Listener = i, t.HasHandledDuration && this.HHS(t), !0)
    }
    static DetachView(t, i)
    {
        t = this.VHS(t);
        t?.Listener === i && (t.Listener = void 0)
    }
    static GetSourcePlayPosition(t)
    {
        t = this.VHS(t);
        if (t) return AudioSystem_1.AudioSystem.GetSourcePlayPosition(t.Handle)
    }
    static Seek(t, i)
    {
        t = this.VHS(t);
        t && AudioSystem_1.AudioSystem.SeekOnEvent(t.Event, i,
        {
            Handle: t.Handle
        })
    }
    static Stop(t)
    {
        t = this.VHS(t);
        t && (this.OHS = void 0; t.Listener = void 0, AudioSystem_1.AudioSystem.ExecuteAction(t.Handle, 0))
    }
    static VHS(t)
    {
        var i = this.OHS;
        return i?.RequestId === t ? i : void 0
    }
    static NHS(t, i)
    {
        var e;
        this.OHS === t && (0 === i ? (this.OHS = void 0; e = t.Listener; t.Listener = void 0, e?.OnAudioEnd(t.Event)) : 3 !== i || t.HasHandledDuration || (t.HasHandledDuration = !0; t.AudioStartTime = cpp_1.KuroTime.GetMilliseconds64(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕正式开始", ["delayTime", t.AudioStartTime - t.RequestTime]); this.HHS(t)))
    }
    static HHS(t)
    {
        var i;
        e = t.Listener;
        e && void 0 !== t.AudioStartTime && (i = AudioSystem_1.AudioSystem.GetSourcePlayPosition(t.Handle) ?? cpp_1.KuroTime.GetMilliseconds64() - t.AudioStartTime, e.OnAudioStart(i > AUDIO_START_SYNC_THRESHOLD ? i : 0, t.Event))
    }
}(exports.MusicSubtitleManager = MusicSubtitleManager).OHS = void 0;
MusicSubtitleManager.qHS = void 0;
MusicSubtitleManager.FHS = 0;
//# sourceMappingURL=MusicSubtitleManager.js.map
