"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MediaPlayer = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
class MediaPlayer
{
    constructor(i)
    {
        this.CgTexture = void 0;
        this.MediaPlayer = void 0;
        this.VideoName = void 0;
        this.MUe = ResourceSystem_1.ResourceSystem.InvalidId;
        this.Jja = void 0;
        this.bXS = void 0;
        this.DXS = void 0;
        this.UVu = () =>
        {
            this.DXS && (this.MediaPlayer?.Seek(this.DXS); this.DXS = void 0);
            this.MediaPlayer?.Play();
            this.bXS?.(this.VideoName), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 38, "[MediaPlayer] 视频打开完成,开始播放", ["视频名称";
this.VideoName])
        };
        this.KNo = () =>
        {
            this.Jja?.(this.VideoName), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 38, "[MediaPlayer] 视频播放结束", ["视频名称";
this.VideoName])
        };
        this.QNo = () =>
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "[MediaPlayer] 视频文件打开失败", ["视频名称";
this.VideoName])
        };
        this.CgTexture = i;
        i = this.CgTexture.GetTexture();
        this.MediaPlayer = i?.GetMediaPlayer();
        this.MediaPlayer ? (this.MediaPlayer.OnMediaOpened.Add(this.UVu); this.MediaPlayer.OnEndReached.Add(this.KNo); this.MediaPlayer.OnMediaOpenFailed.Add(this.QNo)) : Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "[MediaPlayer] 获取MediaPlayer异常")
    }
    Clear()
    {
        this.bra();
        this.MediaPlayer?.OnMediaOpened.Remove(this.UVu);
        this.MediaPlayer?.OnEndReached.Remove(this.KNo);
        this.MediaPlayer?.OnMediaOpenFailed.Remove(this.QNo);
        this.MediaPlayer?.Close();
        this.MediaPlayer = void 0
    }
    bra()
    {
        this.MUe !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.MUe); this.MUe = ResourceSystem_1.ResourceSystem.InvalidId);
        this.MediaPlayer && !this.MediaPlayer.IsClosed() && this.MediaPlayer.Close();
        this.VideoName = void 0
    }
    PlayVideo(e, s; t = !1)
    {
        s && (this.bra(); this.MUe = ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.MediaSource; i =>
        {
            i ? (this.MUe = ResourceSystem_1.ResourceSystem.InvalidId; this.MediaPlayer.OpenSource(i) ? (this.MediaPlayer.SetLooping(t); this.VideoName = e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "[MediaPlayer] 打开视频失败", ["配置名称", e], ["视频路径", s]); this.MediaPlayer.Close())) : Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "[MediaPlayer] mediaSource加载失败", ["配置名称", e], ["视频路径", s])
        }, 100, "Ui.UiVideo"); this.MUe < 0) && Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "[MediaPlayer] mediaSource加载失败", ["配置名称", e], ["视频路径", s])
    }
    async LoadVideoAndPlay(e, s; t = !1)
    {
        if (s)
        {
            this.bra();
            const o = new CustomPromise_1.CustomPromise;
            this.MUe = ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.MediaSource; i =>
            {
                i ? (this.MUe = ResourceSystem_1.ResourceSystem.InvalidId; this.MediaPlayer.OpenSource(i) ? (this.MediaPlayer.SetLooping(t); this.VideoName = e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "[MediaPlayer] 打开视频失败", ["配置名称", e], ["视频路径", s]); this.MediaPlayer.Close())) : Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "[MediaPlayer] mediaSource加载失败", ["配置名称", e], ["视频路径", s]);
                o.SetResult()
            }, 100, "Ui.UiVideo"), await o.Promise
        }
    }
    StopVideo(i)
    {
        this.VideoName === i && ((this.MediaPlayer.IsPlaying() || this.MediaPlayer.IsPaused()) && this.MediaPlayer.Close(); this.VideoName = void 0)
    }
    PauseVideo(i)
    {
        this.VideoName === i && this.MediaPlayer.IsPlaying() && this.MediaPlayer.Pause()
    }
    ResumeVideo(i)
    {
        this.VideoName === i && this.MediaPlayer.IsPaused() && this.MediaPlayer.Play()
    }
    BindCallbackOnVideoEnd(i)
    {
        this.Jja = i
    }
    BindCallbackOnVideoStart(i)
    {
        this.bXS = i
    }
    GetVideoAspect(i = 0; e = 0)
    {
        return this.MediaPlayer.GetVideoTrackAspectRatio(i, e)
    }
    GetPlayTime()
    {
        return this.MediaPlayer?.GetTime()
    }
    SetStartSeekTime(i)
    {
        this.DXS = i
    }
}
exports.MediaPlayer = MediaPlayer;
//# sourceMappingURL=MediaPlayer.js.map
