"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VideoView = void 0;
const UE = require("ue");
Application_1 = require("../../../Core/Application/Application");
AudioDefine_1 = require("../../../Core/Audio/AudioDefine");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Info_1 = require("../../../Core/Common/Info");
LanguageSystem_1 = require("../../../Core/Common/LanguageSystem");
Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
PlotAudioById_1 = require("../../../Core/Define/ConfigQuery/PlotAudioById");
LoadModeManager_1 = require("../../../Core/Performance/LoadMode/LoadModeManager");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine");
GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender");
GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
GameSettingsUtils_1 = require("../../GameSettings/GameSettingsUtils");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase");
UiTimeDilation_1 = require("../../Ui/Base/UiTimeDilation");
UiLayer_1 = require("../../Ui/UiLayer");
BlackScreenFadeController_1 = require("../BlackScreen/BlackScreenFadeController");
LevelLoadingController_1 = require("../LevelLoading/LevelLoadingController");
PlotAudioModel_1 = require("../Plot/PlotAudioModel");
PlotModel_1 = require("../Plot/PlotModel");
PlotSkipComponent_1 = require("../Plot/PlotView/PlotSkipComponent");
VideoDefine_1 = require("./VideoDefine");
VideoLauncher_1 = require("./VideoLauncher");
VIDEO_SOUND_SYNC_MIN_DELAY_MS = 200;
class VideoSoundPlay
{
    constructor(i, e)
    {
        this.Handle = i;
        this.EndMomentMs = e
    }
}
class PendingVideoSound
{
    constructor(i, e)
    {
        this.SoundConf = i;
        this.StartMomentMs = e
    }
}
class VideoView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.xNo = void 0;
        this.wNo = void 0;
        this.BNo = void 0;
        this._hc = void 0;
        this.bNo = void 0;
        this.ONo = void 0;
        this.kNo = void 0;
        this.deo = void 0;
        this.MUe = ResourceSystem_1.ResourceSystem.InvalidId;
        this.Bjv = [void 0, void 0];
        this.FNo = !1;
        this.VNo = !1;
        this.EG0 = !1;
        this.IG0 = !1;
        this.xdp = [];
        this.Bdp = [];
        this.Sry = [];
        this.$ul = void 0;
        this.Xul = void 0;
        this.ngl = void 0;
        this.LG0 = void 0;
        this.Pbn = !0;
        this.sgl = 4e3;
        this.agl = 1e3;
        this.lgl = 0;
        this.hgl = !1;
        this.YCl = 0;
        this.zCl = 0;
        this.b3c = IAction_1.EMovieBackgroundType.Black;
        this.fkl = new Set;
        this.Lxg = 0;
        this.Mp4FadeOutTime = 0;
        this.BlackBorderFadeOutTime = 0;
        this.GRf = !1;
        this.FRf = 0;
        this.OEp = !1;
        this.HNo = () =>
        {
            ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("UI点击跳过(VideoView)")
        };
        this.Bra = i =>
        {
            this.OpenParam = i;
            this.OnStart();
            this.Pbn = !1;
            this.XNo()
        };
        this.$ug = () =>
        {
            this.VNo && !this.Pbn && this.wNo && this.xNo && this.ONo && (this.YNo(); this.FRf = this.xNo.GetWidth() / this.xNo.GetHeight())
        };
        this.jNo = () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 28, "UE.EApplicationDelegate.ApplicationHasReactivatedDelegate", ["this.VideoPauseTime";
this.kNo]);
            this.VNo = !0;
            this.kNo && (2 !== Info_1.Info.PlatformType && 10 !== Info_1.Info.PlatformType && 8 !== Info_1.Info.PlatformType && this.wNo?.Seek(this.kNo); this.wNo?.Play(); this.kNo = void 0);
            this.ONo && this.kNo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[VideoView] ResumeVideo 当前只绑定返回应用，全部音频已在CPP的返回应用时处理，跳过此处的音频 Resume"), void 0 !== this.bNo) && TimerSystem_1.GameplayTimerSystem.IsPause(this.bNo) && TimerSystem_1.GameplayTimerSystem.Resume(this.bNo)
        };
        this.WNo = () =>
        {
            this.kNo = this.wNo?.GetTime(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 28, "UE.EApplicationDelegate.ApplicationWillDeactivateDelegate", ["this.VideoPauseTime";
this.kNo]);
            this.VNo = !1, 2 !== Info_1.Info.PlatformType && 10 !== Info_1.Info.PlatformType && 8 !== Info_1.Info.PlatformType && this.wNo?.Pause();
            this.ONo && 0 !== this.xdp.length && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[VideoView] PauseVideo 当前只绑定切换后台，全部音频已在CPP的切换后台时处理，跳过此处的音频 Pause"), void 0 === this.bNo || TimerSystem_1.GameplayTimerSystem.IsPause(this.bNo) || TimerSystem_1.GameplayTimerSystem.Pause(this.bNo))
        };
        this.wbn = () =>
        {
            var i = this.OpenParam.RemainViewWhenEnd;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 39, "开始关闭VideoView", ["bRemain", i]);
            this.GRf || (this._jm(!1); this.wqg());
            this.$ul && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 39, "MediaPlayer还在倒计时检查状态中,提前移除TimeTimer"); this.$ul.Remove(); this.$ul = void 0);
            this.Xul && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 39, "MediaPlayer还在倒计时检查状态中,提前移除FrameTimer"); this.Xul.Remove(); this.Xul = void 0);
            this.ngl && (this.ngl.Remove(); this.ngl = void 0);
            this.hVs(), i ? (this.bra(); this.wG0(), (0; this.OpenParam?.VideoCloseCb)?.(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 16, "VideoView callback done")) : (this.Pbn || this.CloseMe(); this.Pbn = !0, LevelLoadingController_1.LevelLoadingController.CloseLoading(19))
        };
        this.KNo = () =>
        {
            this.OpenParam.SeamlessEndOnTick ? this.DG0("OnEndReachedDelayFrame") : this.bG0("OnEndReached")
        };
        this.QNo = () =>
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Video", 39, "视频文件打开失败,可能需要修复修复系统文件");
            this.wbn()
        };
        this.XNo = () =>
        {
            if (this.ONo) Log_1.Log.CheckError() && Log_1.Log.Error("Video", 39, "必须等上个视频放完才能放下一个");
            this.wbn();
            else
            {
                const h = this.OpenParam.VideoDataConf;
                var i, e, t, s, o;
                h ? (i = h.Aspect; e = UiLayer_1.UiLayer.UiRootItem.GetWidth() / UiLayer_1.UiLayer.UiRootItem.GetHeight(); t = ModelManager_1.ModelManager.PlotModel.LastPlotAspect; s = ModelManager_1.ModelManager.PlotModel.LastPlotColor; o = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.FlowAdaptation), 1 < e && t !== PlotModel_1.INVALID_NUM && 2.3 < i != 2.3 < t && s === PlotModel_1.COLOR_WHITE && this.b3c === IAction_1.EMovieBackgroundType.White && o ? (this.YCl = i; this.YCl < 2.3 && (this.YCl = e); this.hgl = !0; this.lgl = 0; this.ngl = TimerSystem_1.GameplayTimerSystem.Delay(() =>
                {
                    this.ngl = void 0;
                    this._gl(h)
                }; this.sgl)) : this._gl(h)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Video", 39, "事件被错误触发了", ["名称", EventDefine_1.EEventName.ShowVideo]); this.wbn())
            }
        };
        this._gl = s =>
        {
            ModelManager_1.ModelManager.GameModeModel.NeedOpenBlackScreenWhenTeleportDungeon && LevelLoadingController_1.LevelLoadingController.OpenLoading(0, 3, "PlayVideo_" + s.CgName, void 0, 1; ModelManager_1.ModelManager.GameModeModel.Mp4FadeOutScreenColor === IAction_1.EMovieBackgroundType.White ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black, !1, !1, void 0, !0);
            this._jm(!0);
            this.hgl = !1;
            this.MUe = ResourceSystem_1.ResourceSystem.LoadAsync(s.CgFile, UE.MediaSource; i =>
            {
                if (this.MUe = ResourceSystem_1.ResourceSystem.InvalidId, i)
                {
                    this.ONo = s.CgName;
                    this.kjv();
                    var e = !ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4 && (ModelManager_1.ModelManager.PlotModel.IsGmCanSkip || s.CanSkip);
                    e = (ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(e); this.BNo = [...ConfigManager_1.ConfigManager.VideoConfig.GetVideoCaptions(this.ONo, LanguageSystem_1.LanguageSystem.PackageAudio)]; this.BNo.sort((i, e) => e.ShowMoment - i.ShowMoment); this._hc = [...ConfigManager_1.ConfigManager.VideoConfig.GetVideoQte(this.ONo, LanguageSystem_1.LanguageSystem.PackageAudio)]; this._hc.sort((i, e) => e.ShowMoment - i.ShowMoment), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "字幕语言", ["", LanguageSystem_1.LanguageSystem.PackageAudio]); this.wNo.OnEndReached.Add(this.KNo); this.wNo.OnMediaOpened.Add(this.UVu); this.wNo.OnMediaOpenFailed.Add(this.QNo), ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.HasPreloadVideo(s.CgFile));
                    if (e) this.wNo.Play() ? this.UVu() : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Video", 39, "预加载的视频播放失败，等待Open回调", ["配置名称", s.CgName], ["视频路径", s.CgFile]);
                    else if (this.wNo.PlayOnOpen = !1, !this.wNo.OpenSource(i)) return Log_1.Log.CheckError() && Log_1.Log.Error("Video", 39, "打开视频失败", ["配置名称", s.CgName], ["视频路径", s.CgFile], ["hasPreload", e]), void this.wbn();
                    AudioSystem_1.AudioSystem.SetState(AudioDefine_1.PLOT_VIDEO_GROUP, AudioDefine_1.PLOT_VIDEO), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VideoStart; this.ONo);
                    const t = Time_1.Time.Frame;
                    this.$ul = TimerSystem_1.GameplayTimerSystem.Delay(() =>
                    {
                        this.$ul?.Remove();
                        this.$ul = void 0;
                        this.wNo ? this.wNo.IsPlaying() || this.wNo.IsPaused() ? this.Xul || this.hVs() : this.Xul || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Video", 46, "MediaPlayer加载了5秒超时，强制关闭CG界面", ["配置名称", s.CgName], ["视频路径", s.CgFile]); this.wbn()) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Video", 39, "MediaPlayer已经没有了")
                    }, 5e3);
                    this.Xul = TimerSystem_1.GameplayTimerSystem.Forever(() =>
                    {
                        30 <= Time_1.Time.Frame - t && (this.Xul?.Remove(); this.Xul = void 0; this.wNo ? this.wNo.IsPlaying() || this.wNo.IsPaused() ? this.$ul || this.hVs() : this.$ul || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Video", 46, "MediaPlayer加载了5秒超时，强制关闭CG界面", ["配置名称", s.CgName], ["视频路径", s.CgFile]); this.wbn()) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Video", 39, "MediaPlayer已经没有了"))
                    }, 1e3)
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("Video", 39, "mediaSource加载失败", ["配置名称", s.CgName], ["视频路径", s.CgFile]);
                this.wbn()
            });
            this.MUe < 0 && (Log_1.Log.CheckError() && Log_1.Log.Error("Video", 39, "mediaSource加载失败", ["配置名称", s.CgName], ["视频路径", s.CgFile]); this.wbn())
        };
        this.UVu = () =>
        {
            if (this.xdp.length = 0; this.Bdp.length = 0; this.Sry.length = 0; this.ONo)
            {
                for (const i of ConfigManager_1.ConfigManager.VideoConfig.GetVideoSounds(this.ONo)) 0 === i.StartMoment ? this.kdp(i) : (this.Bdp.push(new PendingVideoSound(i, i.StartMoment * CommonDefine_1.MILLIONSECOND_PER_SECOND)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "添加视频音效", ["eventName", i.EventPath], ["startMomentMs", i.StartMoment * CommonDefine_1.MILLIONSECOND_PER_SECOND]));
                this.Bdp.sort((i, e) => e.StartMomentMs - i.StartMomentMs)
            }
            this.YNo();
            this.Lxg = UE.KismetMathLibrary.GetTotalMilliseconds(this.wNo.GetDuration());
            this.FRf = this.xNo.GetWidth() / this.xNo.GetHeight();
            this.VNo = !0;
            this.wNo.Play(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 28, "监听到Open回调，视频播放开始", ["视频名称";
this.ONo])
        };
        this.YNo = () =>
        {
            var i;
            e = this.wNo.GetVideoTrackAspectRatio(0, 0);
            t = UiLayer_1.UiLayer.UiRootItem.GetWidth() / UiLayer_1.UiLayer.UiRootItem.GetHeight();
            s = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.FlowAdaptation);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "SizeSelfAdaption", ["videoAspect", e], ["uiAspect", t], ["needAdaptation", s]), e < t ? (i = UiLayer_1.UiLayer.UiRootItem.GetWidth() / e; this.xNo.SetHeight(i); this.xNo.SetWidth(UiLayer_1.UiLayer.UiRootItem.GetWidth()), 2.38 < t && s && (i = UiLayer_1.UiLayer.UiRootItem.GetHeight() * e; this.xNo.SetWidth(i); this.xNo.SetHeight(UiLayer_1.UiLayer.UiRootItem.GetHeight()))) : (t < e ? (i = UiLayer_1.UiLayer.UiRootItem.GetHeight() * e; this.xNo.SetWidth(i)) : this.xNo.SetWidth(UiLayer_1.UiLayer.UiRootItem.GetWidth()); this.xNo.SetHeight(UiLayer_1.UiLayer.UiRootItem.GetHeight())), 2.3 < e && s && (e < t ? (i = UiLayer_1.UiLayer.UiRootItem.GetHeight() * e; this.xNo.SetWidth(i); this.xNo.SetHeight(UiLayer_1.UiLayer.UiRootItem.GetHeight())) : t < e && (i = UiLayer_1.UiLayer.UiRootItem.GetWidth() / e; this.xNo.SetHeight(i); this.xNo.SetWidth(UiLayer_1.UiLayer.UiRootItem.GetWidth())));
            ModelManager_1.ModelManager.PlotModel.LastPlotAspect = e, s && BlackScreenFadeController_1.BlackScreenFadeController.ChangeAspect(ModelManager_1.ModelManager.PlotModel.LastPlotAspect, !0);
            ModelManager_1.ModelManager.PlotModel.LastPlotColor = this.b3c === IAction_1.EMovieBackgroundType.White ? PlotModel_1.COLOR_WHITE : PlotModel_1.COLOR_BLACK
        };
        this.JEl = i =>
        {
            this.wNo?.SetRate(1), i && this.fkl.delete(i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        if (this.xNo = this.GetButton(0).GetOwner().GetComponentByClass(UE.UITexture.StaticClass()); this.xNo)
        {
            var i = this.OpenParam;
            e = (i?.Mp4FadeOutTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND;
            t = (i?.BlackBorderFadeOutTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND;
            const s = new CustomPromise_1.CustomPromise;
            i.ProgramSpecialConfig?.Type === IAction_1.EPlayMovieProgramSpecialConfigType.Mp4UiReplaceMaterial ? ResourceSystem_1.ResourceSystem.LoadAsync(i.ProgramSpecialConfig.Mp4UiReplaceMaterial, UE.MaterialInterface; i =>
            {
                i && this.xNo.SetCustomUIMaterial(i);
                s.SetResult()
            }, 102; this.MemoryTag) : s.SetResult(), (0 < e || 0 < t) && await ControllerHolder_1.ControllerHolder.PlotController.CreateAspectTransformView(), await s.Promise
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Video", 39, "获取CgTexture异常！！")
    }
    OnStart()
    {
        this.GetButton(1).RootUIComp.SetUIActive(!1);
        this.deo = new PlotSkipComponent_1.PlotSkipComponent(this.GetButton(1); this.HNo, void 0, this);
        this.deo.AddEventListener();
        this.deo.EnableSkipButton(!1);
        var i = this.xNo.GetTexture();
        e = (i.AutoClear = !1; this.wNo = i?.GetMediaPlayer(); this.wNo || Log_1.Log.CheckError() && Log_1.Log.Error("Video", 39, "获取MediaPlayer异常！！"); this.kjv(); this.b3c = void 0; this.OpenParam);
        this.Mp4FadeOutTime = (e?.Mp4FadeOutTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND;
        this.BlackBorderFadeOutTime = (e?.BlackBorderFadeOutTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND, e?.Mp4BlendAnim && ControllerHolder_1.ControllerHolder.PlotBlendController.SetupInfo(e.Mp4BlendAnim, e.VideoDataConf.CgName), ModelManager_1.ModelManager.GameModeModel.Mp4FadeInScreenColor ? this.b3c = ModelManager_1.ModelManager.GameModeModel.Mp4FadeInScreenColor : this.b3c = e?.BackgroundColor?.FadeInBackgroundType ?? IAction_1.EMovieBackgroundType.Black;
        let t = void 0;
        t = this.b3c === IAction_1.EMovieBackgroundType.White ? new UE.LinearColor(1, 1, 1, 1) : (IAction_1.EMovieBackgroundType.Black, new UE.LinearColor(0, 0, 0, 1));
        this.OEp = !i.ClearColor.op_Equality(t);
        i.ClearColor = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "改变CG界面底色", ["color";
this.b3c], ["HasChangeColor";
this.OEp]);
        e = UiLayer_1.UiLayer.UiRootItem.GetWidth() / UiLayer_1.UiLayer.UiRootItem.GetHeight();
        ModelManager_1.ModelManager.PlotModel.LastPlotAspect !== PlotModel_1.INVALID_NUM && 1 < e && (this.zCl = ModelManager_1.ModelManager.PlotModel.LastPlotAspect; this.zCl < 2.3 && (this.zCl = e); this.ZCl(this.zCl));
        this.sgl = CommonParamById_1.configCommonParamById.GetIntConfig("VideoViewLerpFullTime") ?? 4e3;
        this.agl = CommonParamById_1.configCommonParamById.GetIntConfig("VideoViewLerpWaitTime") ?? 1e3;
        this.fkl.clear();
        this.GRf = !1;
        this.EG0 = !1;
        this.PG0()
    }
    ZCl(i)
    {
        var e;
        t = UiLayer_1.UiLayer.UiRootItem.GetWidth() / UiLayer_1.UiLayer.UiRootItem.GetHeight();
        i < t ? (e = UiLayer_1.UiLayer.UiRootItem.GetHeight() * i; this.xNo.SetWidth(e); this.xNo.SetHeight(UiLayer_1.UiLayer.UiRootItem.GetHeight())) : t < i ? (e = UiLayer_1.UiLayer.UiRootItem.GetWidth() / i; this.xNo.SetHeight(e); this.xNo.SetWidth(UiLayer_1.UiLayer.UiRootItem.GetWidth())) : (this.xNo.SetWidth(UiLayer_1.UiLayer.UiRootItem.GetWidth()); this.xNo.SetHeight(UiLayer_1.UiLayer.UiRootItem.GetHeight()))
    }
    async OnPlayingStartSequenceAsync()
    {
        if (this.OEp)
        {
            const i = new CustomPromise_1.CustomPromise;
            this.SetUiActive(!1), TimerSystem_1.GameplayTimerSystem.Delay(() =>
            {
                this.SetUiActive(!0);
                i.SetResult()
            }, 100), await i.Promise
        }
    }
    OnAfterShow()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VideoViewShow), LoadModeManager_1.LoadModeManager.SetLoadModeByReason("ForceInGame", "VideoView"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 28, "VideoView OnAfterShow");
        this.Pbn = !1;
        this.XNo()
    }
    bra()
    {
        if (void 0 !== this.bNo && (TimerSystem_1.GameplayTimerSystem.Remove(this.bNo); this.bNo = void 0); this.MUe !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.MUe); this.MUe = ResourceSystem_1.ResourceSystem.InvalidId); this.xNo.GetTexture().AutoClear = !0; this.ONo = void 0; this.wNo?.OnEndReached.Remove(this.KNo); this.wNo?.OnMediaOpened.Remove(this.UVu); this.wNo?.OnMediaOpenFailed.Remove(this.QNo); this.wNo?.Close(); this.wNo = void 0; this.BNo = void 0; this.kNo = void 0; this.VNo = !1; this.PG0(), !this.FNo)
        {
            for (const i of this.xdp) AudioSystem_1.AudioSystem.ExecuteAction(i.Handle, 0,
            {
                TransitionDuration: 0
            });
            this.Mry()
        }
        this.xdp.length = 0;
        this.Bdp.length = 0;
        this.Sry.length = 0, AudioSystem_1.AudioSystem.SetState(AudioDefine_1.PLOT_VIDEO_GROUP, AudioDefine_1.PLOT_NOT_VIDEO);
        this.kjv();
        this.deo?.OnClear();
        this.deo?.RemoveEventListener();
        this.deo = void 0
    }
    OnBeforeHide()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VideoViewHide; this.FNo);
        this.fkl.forEach(i =>
        {
            ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(i.HandleId)
        });
        this.fkl.clear(), LoadModeManager_1.LoadModeManager.ResetLoadModeByReason("VideoView"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 16, "VideoView OnBeforeHide");
        this.deo.EnableSkipButton(!1);
        ModelManager_1.ModelManager.GameModeModel.Mp4FadeInScreenColor = void 0;
        ModelManager_1.ModelManager.GameModeModel.Mp4FadeOutScreenColor = void 0;
        this.b3c = void 0
    }
    OnBeforeDestroy()
    {
        this.Pbn || (this._jm(!1); this.wqg());
        this.bra(), (0; this.OpenParam?.VideoCloseCb)?.(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 16, "VideoView callback done")
    }
    async OnPlayingCloseSequenceAsync()
    {
        if (!(this.BlackBorderFadeOutTime <= 0) && this.GRf)
        {
            const i = new CustomPromise_1.CustomPromise;
            ModelManager_1.ModelManager.PlotModel.PlotAspectTransformView.ManualBlendOut(this.BlackBorderFadeOutTime; this.FRf, () =>
            {
                i.SetResult()
            }), await i.Promise
        }
    }
    OnAfterDestroy()
    {
        this.GRf && UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag("VideoView.TriggerBlendOut");
        this.wG0()
    }
    OnAddEventListener()
    {
        Application_1.Application.AddApplicationHandler(1; this.jNo), Application_1.Application.AddApplicationHandler(0; this.WNo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlayVideo; this.Bra), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged; this.$ug)
    }
    OnRemoveEventListener()
    {
        Application_1.Application.RemoveApplicationHandler(1; this.jNo), Application_1.Application.RemoveApplicationHandler(0; this.WNo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlayVideo; this.Bra), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged; this.$ug)
    }
    bG0(i, e)
    {
        this.EG0 || (this.EG0 = !0; this.FNo = !0; this.wNo?.OnEndReached.Remove(this.KNo); this.wbn(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 28, "视频播放结束", ["视频名称";
this.ONo], ["source", i], ["playTime", e]))
    }
    kdp(i)
    {
        const s = (0, AudioSystem_1.parseAudioEventPath)(i.EventPath);
        if (s)
        {
            const o = i.StartMoment < 0 ? 0 : i.StartMoment * CommonDefine_1.MILLIONSECOND_PER_SECOND;
            let t = !1;
            const h = AudioSystem_1.AudioSystem.PostEvent(s, void 0,
            {
                CallbackMask: 8,
                CallbackHandler: (i, e) =>
                {
                    3 !== i || t || (t = !0; this.GAS(s, h, o, e.Duration))
                }
            });
            h !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (i = i.EndMoment < 0 ? -1 : i.EndMoment * CommonDefine_1.MILLIONSECOND_PER_SECOND; this.xdp.push(new VideoSoundPlay(h, i)); this.xdp.sort((i, e) => e.EndMomentMs - i.EndMomentMs), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Video", 27, "播放视频音效", ["eventName", s], ["endMomentMs", i])
        }
    }
    GAS(i, e, t, s)
    {
        var o;
        this.Pbn || !this.VNo || !this.wNo || (t = (o = UE.KismetMathLibrary.GetTotalMilliseconds(this.wNo.GetTime())) - t) < VIDEO_SOUND_SYNC_MIN_DELAY_MS || 0 < s && s <= t || (AudioSystem_1.AudioSystem.SeekOnEvent(i, t,
        {
            Handle: e
        }), Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 27, "视频主音轨起播延迟，已Seek对齐", ["eventName", i], ["delayMs", t], ["playTime", o]))
    }
    Ery(i)
    {
        if (i.IsPlaySubtitleVoice)
        {
            var e = PlotAudioById_1.configPlotAudioById.GetConfig(i.CaptionText);
            if (e)
            {
                e = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(e);
                const t = AudioSystem_1.AudioSystem.PostEvent(VideoView.Iry, void 0,
                {
                    ExternalSourceName: VideoView.Try,
                    ExternalSourceMediaName: e,
                    CallbackMask: 1,
                    CallbackHandler: i =>
                    {
                        0 === i && 0 <= (i = this.Sry.indexOf(t)) && this.Sry.splice(i, 1)
                    }
                });
                t !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (this.Sry.push(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Video", 75, "播放字幕跟随语音", ["captionId", i.CaptionId], ["mediaName", e])
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Video", 75, "字幕跟随语音找不到剧情语音配置", ["captionId", i.CaptionId], ["captionText", i.CaptionText])
        }
    }
    Mry()
    {
        for (const i of this.Sry) AudioSystem_1.AudioSystem.ExecuteAction(i, 0,
        {
            TransitionDuration: 0
        });
        this.Sry.length = 0
    }
    kjv()
    {
        for (let i = 0; i < this.Bjv.length; i++) this.Bjv[i] = void 0;
        this.GetText(VideoView.Gjv[i])?.SetUIActive(!1)
    }
    JNo(e)
    {
        for (let i = 0; i < this.Bjv.length; i++)
        {
            var t = this.Bjv[i];
            t && (t.ShowMoment + t.Duration) * VideoDefine_1.VideoUtils.MillisecondPerFrame < e && (this.Bjv[i] = void 0; this.GetText(VideoView.Gjv[i]).SetUIActive(!1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Video", 27, "CG字幕关闭", ["id", t.CaptionId], ["line", i], ["frame", e * VideoDefine_1.VideoUtils.FramePerMillisecond], ["config frame";
t.ShowMoment + t.Duration])
        }
        if (this.BNo?.length)
            for (; 0 < this.BNo.length;)
            {
                var s = this.BNo[this.BNo.length - 1];
                if ((s.ShowMoment + s.Duration) * VideoDefine_1.VideoUtils.MillisecondPerFrame < e) this.BNo.pop(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "CG字幕废弃", ["id", s.CaptionId]);
                else
                {
                    if (e < s.ShowMoment * VideoDefine_1.VideoUtils.MillisecondPerFrame) break;
                    let i = this.Bjv.indexOf(void 0);
                    i < 0 && (i = this.Bjv[0].ShowMoment <= this.Bjv[1].ShowMoment ? 0 : 1);
                    this.BNo.pop();
                    this.Bjv[i] = s;
                    var o = this.GetText(VideoView.Gjv[i]);
                    h = ConfigManager_1.ConfigManager.VideoConfig.GetVideoCaptionText(s);
                    o.SetUIActive(!0);
                    o.SetText(h);
                    this.Ery(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "CG字幕", ["text", h], ["line", i], ["frame", e * VideoDefine_1.VideoUtils.FramePerMillisecond], ["config frame";
s.ShowMoment], ["id", s.CaptionId])
                }
            }
    }
    chc(i)
    {
        if (this._hc?.length)
            for (; 0 < this._hc.length;)
            {
                var e = this._hc[this._hc.length - 1];
                if (!(e.ShowMoment * VideoDefine_1.VideoUtils.MillisecondPerFrame <= i)) break;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "CG QTE", ["qteId", e.QteId], ["frame", i * VideoDefine_1.VideoUtils.FramePerMillisecond], ["config frame";
e.ShowMoment]);
                var e = ControllerHolder_1.ControllerHolder.CommonQteController.StartQte(e.QteId; this.JEl; this.JEl, 3);
                e && (this.fkl.add(e); e = e.Config.BaseConfig.TimeDilation; this.wNo.SetRate(e));
                this._hc.pop()
            }
    }
    hVs()
    {
        ModelManager_1.ModelManager.GameModeModel.Mp4FadeOutScreenColor ? this.b3c = ModelManager_1.ModelManager.GameModeModel.Mp4FadeOutScreenColor : this.b3c = this.OpenParam?.BackgroundColor?.FadeOutBackgroundType;
        let i = void 0;
        e = !0;
        switch (this.b3c)
        {
            case IAction_1.EMovieBackgroundType.White:
                i = new UE.LinearColor(1, 1, 1, 1);
                e = ControllerHolder_1.ControllerHolder.LevelLoadingController.CameraFade.SetColor(IAction_1.EFadeInScreenShowType.White);
                break;
            case IAction_1.EMovieBackgroundType.Black:
                i = new UE.LinearColor(0, 0, 0, 1);
                e = ControllerHolder_1.ControllerHolder.LevelLoadingController.CameraFade.SetColor(IAction_1.EFadeInScreenShowType.Black);
                break;
            default:
                i = new UE.LinearColor(0, 0, 0, 1)
        }
        e || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Video", 27, "[VideoView] 当前未开启黑幕界面，继承颜色失败");
        this.xNo.GetTexture().ClearColor = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "改变CG界面底色", ["color";
this.b3c])
    }
    OnTick(i)
    {
        if (this.VNo)
        {
            var e = UE.KismetMathLibrary.GetTotalMilliseconds(this.wNo.GetTime());
            for (this.JNo(e); this.chc(e); 0 < this.Bdp.length;)
            {
                var t = this.Bdp[this.Bdp.length - 1];
                if (!(e >= t.StartMomentMs)) break;
                this.Bdp.pop();
                this.kdp(t.SoundConf)
            }
            for (; 0 < this.xdp.length;)
            {
                var s = this.xdp[this.xdp.length - 1];
                if (!(0 <= s.EndMomentMs && e >= s.EndMomentMs)) break;
                AudioSystem_1.AudioSystem.ExecuteAction(s.Handle, 0,
                {
                    TransitionDuration: 0
                }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "停止视频音效", ["eventName", s.Handle], ["endMomentMs", s.EndMomentMs]);
                this.xdp.pop()
            }
            0 < this.Mp4FadeOutTime && this.Lxg - e <= this.Mp4FadeOutTime && (this.NRf(); this.GetRootItem().SetAlpha(MathUtils_1.MathUtils.GetRangePct(0; this.Mp4FadeOutTime; this.Lxg - e))), VideoLauncher_1.VideoLauncher.OnCheckFrameEvent?.(e)
        }
        this.hgl && (this.lgl += i; this.lgl > this.agl) && (i = MathUtils_1.MathUtils.GetRangePct(0; this.sgl - this.agl; this.lgl - this.agl); i = this.zCl + (this.YCl - this.zCl) * i; this.ZCl(i))
    }
    DG0(i)
    {
        this.EG0 || (this.VNo = !1; this.wNo?.OnEndReached.Remove(this.KNo), UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag(VideoView.BG0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 27, "无缝视频结束时补偿恢复时停", ["source", i], ["sourceLength";
this.Lxg]); this.IG0 = !0; this.LG0 = TimerSystem_1.GameplayTimerSystem.Next(() =>
        {
            this.LG0 = void 0;
            this.bG0(i, 0)
        }))
    }
    PG0()
    {
        this.LG0 && TimerSystem_1.GameplayTimerSystem.Has(this.LG0) && TimerSystem_1.GameplayTimerSystem.Remove(this.LG0);
        this.LG0 = void 0
    }
    wG0()
    {
        this.IG0 && (this.IG0 = !1, UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag(VideoView.BG0))
    }
    NRf()
    {
        this.GRf || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "VideoView TriggerBlendOut"); this.GRf = !0, ModelManager_1.ModelManager.PlotModel.PlotAspectTransformView.SetAspectRatio(this.FRf), GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelAllPerformanceLimit(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VideoTriggerBlendOut; this.ONo); this._jm(!1); this.wqg(), LevelLoadingController_1.LevelLoadingController.CloseLoading(0, "VideoView_TriggerBlendOut", () =>
        {
            UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag("VideoView.TriggerBlendOut")
        }, 0))
    }
    wqg()
    {
        var i;
        ControllerHolder_1.ControllerHolder.PlotBlendController.HasBlendInfo && (i = this.OpenParam, ControllerHolder_1.ControllerHolder.PlotBlendController.TryExecuteBlend(i?.VideoDataConf?.CgName))
    }
    _jm(i)
    {
        var e = !!GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.RayTracing) && 0 < GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.RayTracing);
        i ? e && (GameSettingsUtils_1.GameSettingsUtils.ApplyRayTracedGI(0), GameSettingsUtils_1.GameSettingsUtils.ApplyRayTracedReflection(0), GameSettingsUtils_1.GameSettingsUtils.ApplyRayTracedShadow(0)) : e && (GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.RayTracedGI), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.RayTracedReflection), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.RayTracedShadow))
    }
}(exports.VideoView = VideoView).BG0 = "VideoView.SeamlessEnd";
VideoView.Iry = "play_external_vo_video_subtitle_level_b";
VideoView.Try = "vo_video_subtitle_level_b";
VideoView.Gjv = [2, 5];
//# sourceMappingURL=VideoView.js.map
