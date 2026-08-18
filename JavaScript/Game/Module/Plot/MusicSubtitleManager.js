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
        if (this.QSy || void 0 !== this.XSy) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "[MusicSubtitle] 已有音乐字幕正在播放或打开界面，忽略重复请求", ["Event";
this.QSy?.Event]);
        else
        {
            const e = (0, AudioSystem_1.parseAudioEventPath)(t.AkEvent);
            if (t.MusicSubtitleGroupTag && e)
            {
                var i = cpp_1.KuroTime.GetMilliseconds64();
                const s = {
                    RequestId: ++this.YSy,
                    MusicSubtitleGroupTag: t.MusicSubtitleGroupTag,
                    Event: e,
                    Handle: AudioSystem_1.INVALID_AUDIO_EVENT_VALUE,
                    RequestTime: i,
                    AudioStartTime: void 0,
                    HasHandledDuration: !1,
                    Listener: void 0
                };
                this.QSy = s, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕请求开始", ["time", i]);
                s.Handle = AudioSystem_1.AudioSystem.PostEvent(e, void 0,
                {
                    CallbackHandler: t =>
                    {
                        this.zSy(s, t)
                    },
                    CallbackMask: 9
                });
                s.Handle === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE ? (this.QSy = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕播放失败", ["akEvent", e])) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 57, "[MusicSubtitle][Game.Action] PostEvent", ["Event", e]); i = {
                    RequestId: s.RequestId
                }; this.XSy = s.RequestId, UiManager_1.UiManager.OpenView("MusicSubtitleView", i; t =>
                {
                    this.XSy === s.RequestId && (this.XSy = void 0), t || this.QSy !== s || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕界面打开失败", ["akEvent", e]); this.Stop(s.RequestId))
                }))
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "[MusicSubtitle] 音乐字幕配置错误", ["MusicSubtitleGroupTag", t.MusicSubtitleGroupTag], ["AkEvent", t.AkEvent])
        }
    }
    static GetMusicSubtitleGroupTag(t)
    {
        return this.JSy(t)?.MusicSubtitleGroupTag
    }
    static AttachView(t, i)
    {
        t = this.JSy(t);
        return !!t && (t.Listener = i, t.HasHandledDuration && this.ZSy(t), !0)
    }
    static DetachView(t, i)
    {
        t = this.JSy(t);
        t?.Listener === i && (t.Listener = void 0)
    }
    static GetSourcePlayPosition(t)
    {
        t = this.JSy(t);
        if (t) return AudioSystem_1.AudioSystem.GetSourcePlayPosition(t.Handle)
    }
    static Seek(t, i)
    {
        t = this.JSy(t);
        t && AudioSystem_1.AudioSystem.SeekOnEvent(t.Event, i,
        {
            Handle: t.Handle
        })
    }
    static Stop(t)
    {
        t = this.JSy(t);
        t && (this.QSy = void 0; t.Listener = void 0, AudioSystem_1.AudioSystem.ExecuteAction(t.Handle, 0))
    }
    static JSy(t)
    {
        var i = this.QSy;
        return i?.RequestId === t ? i : void 0
    }
    static zSy(t, i)
    {
        var e;
        this.QSy === t && (0 === i ? (this.QSy = void 0; e = t.Listener; t.Listener = void 0, e?.OnAudioEnd(t.Event)) : 3 !== i || t.HasHandledDuration || (t.HasHandledDuration = !0; t.AudioStartTime = cpp_1.KuroTime.GetMilliseconds64(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕正式开始", ["delayTime", t.AudioStartTime - t.RequestTime]); this.ZSy(t)))
    }
    static ZSy(t)
    {
        var i;
        e = t.Listener;
        e && void 0 !== t.AudioStartTime && (i = AudioSystem_1.AudioSystem.GetSourcePlayPosition(t.Handle) ?? cpp_1.KuroTime.GetMilliseconds64() - t.AudioStartTime, e.OnAudioStart(i > AUDIO_START_SYNC_THRESHOLD ? i : 0, t.Event))
    }
}(exports.MusicSubtitleManager = MusicSubtitleManager).QSy = void 0;
MusicSubtitleManager.XSy = void 0;
MusicSubtitleManager.YSy = 0;
//# sourceMappingURL=MusicSubtitleManager.js.map
