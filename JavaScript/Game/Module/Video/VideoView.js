"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VideoView = void 0;
const UE = require("ue"),
    Application_1 = require("../../../Core/Application/Application"),
    AudioController_1 = require("../../../Core/Audio/AudioController"),
    AudioDefine_1 = require("../../../Core/Audio/AudioDefine"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
    LanguageSystem_1 = require("../../../Core/Common/LanguageSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    LoadModeManager_1 = require("../../../Core/Performance/LoadMode/LoadModeManager"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine"),
    GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender"),
    GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager"),
    GameSettingsUtils_1 = require("../../GameSettings/GameSettingsUtils"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    UiTimeDilation_1 = require("../../Ui/Base/UiTimeDilation"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    BlackScreenFadeController_1 = require("../BlackScreen/BlackScreenFadeController"),
    LevelLoadingController_1 = require("../LevelLoading/LevelLoadingController"),
    PlotModel_1 = require("../Plot/PlotModel"),
    PlotSkipComponent_1 = require("../Plot/PlotView/PlotSkipComponent"),
    VideoDefine_1 = require("./VideoDefine"),
    VideoLauncher_1 = require("./VideoLauncher");
class VideoView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.xNo = void 0, this.wNo = void 0, this.BNo = void 0, this._hc = void 0, this.bNo = void 0, this.ONo = void 0, this.kNo = void 0, this.deo = void 0, this.MUe = ResourceSystem_1.ResourceSystem.InvalidId, this.RTn = !1, this.FNo = !1, this.VNo = !1, this.$ul = void 0, this.Xul = void 0, this.ngl = void 0, this.Pbn = !0, this.sgl = 4e3, this.agl = 1e3, this.lgl = 0, this.hgl = !1, this.YCl = 0, this.zCl = 0, this.b3c = IAction_1.EMovieBackgroundType.Black, this.fkl = new Set, this.Rxg = 0, this.Mp4FadeOutTime = 0, this.BlackBorderFadeOutTime = 0, this.GRf = !1, this.FRf = 0, this.HNo = () => {
            ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("UI点击跳过(VideoView)")
        }, this.Bra = e => {
            this.OpenParam = e, this.OnStart(), this.Pbn = !1, this.XNo()
        }, this.jNo = () => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "UE.EApplicationDelegate.ApplicationHasReactivatedDelegate", ["this.VideoPauseTime", this.kNo]), this.VNo = !0, this.kNo && (2 !== Info_1.Info.PlatformType && 8 !== Info_1.Info.PlatformType && this.wNo?.Seek(this.kNo), this.wNo?.Play(), this.kNo = void 0), this.ONo && this.kNo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 55, "[VideoView] ResumeVideo 当前只绑定返回应用，全部音频已在CPP的返回应用时处理，跳过此处的音频 Resume"), void 0 !== this.bNo) && TimerSystem_1.GameplayTimerSystem.IsPause(this.bNo) && TimerSystem_1.GameplayTimerSystem.Resume(this.bNo)
        }, this.WNo = () => {
            this.kNo = this.wNo?.GetTime(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "UE.EApplicationDelegate.ApplicationWillDeactivateDelegate", ["this.VideoPauseTime", this.kNo]), this.VNo = !1, 2 !== Info_1.Info.PlatformType && 8 !== Info_1.Info.PlatformType && this.wNo?.Pause(), this.ONo && 0 !== VideoLauncher_1.VideoLauncher.AudioEventResult.PlayingIds.length && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 55, "[VideoView] PauseVideo 当前只绑定切换后台，全部音频已在CPP的切换后台时处理，跳过此处的音频 Pause"), void 0 === this.bNo || TimerSystem_1.GameplayTimerSystem.IsPause(this.bNo) || TimerSystem_1.GameplayTimerSystem.Pause(this.bNo))
        }, this.wbn = () => {
            var e = this.OpenParam.RemainViewWhenEnd;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 38, "开始关闭VideoView", ["bRemain", e]), this.GRf || (this._jm(!1), this.wqg()), this.$ul && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 38, "MediaPlayer还在倒计时检查状态中,提前移除TimeTimer"), this.$ul.Remove(), this.$ul = void 0), this.Xul && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 38, "MediaPlayer还在倒计时检查状态中,提前移除FrameTimer"), this.Xul.Remove(), this.Xul = void 0), this.ngl && (this.ngl.Remove(), this.ngl = void 0), this.hVs(), e ? (this.bra(), (0, this.OpenParam?.VideoCloseCb)?.(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 16, "VideoView callback done")) : (this.Pbn || this.CloseMe(), this.Pbn = !0, LevelLoadingController_1.LevelLoadingController.CloseLoading(18))
        }, this.KNo = () => {
            this.FNo = !0, this.wbn(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 27, "视频播放结束", ["视频名称", this.ONo])
        }, this.QNo = () => {
            Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "视频文件打开失败,可能需要修复修复系统文件"), this.wbn()
        }, this.XNo = () => {
            if (this.ONo) Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "必须等上个视频放完才能放下一个"), this.wbn();
            else {
                const r = this.OpenParam.VideoDataConf;
                var e, i, t, o, s;
                r ? (e = r.Aspect, i = UiLayer_1.UiLayer.UiRootItem.GetWidth() / UiLayer_1.UiLayer.UiRootItem.GetHeight(), t = ModelManager_1.ModelManager.PlotModel.LastPlotAspect, o = ModelManager_1.ModelManager.PlotModel.LastPlotColor, s = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.FlowAdaptation), 1 < i && t !== PlotModel_1.INVALID_NUM && 2.3 < e != 2.3 < t && o === PlotModel_1.COLOR_WHITE && this.b3c === IAction_1.EMovieBackgroundType.White && s ? (this.YCl = e, this.YCl < 2.3 && (this.YCl = i), this.hgl = !0, this.lgl = 0, this.ngl = TimerSystem_1.GameplayTimerSystem.Delay(() => {
                    this.ngl = void 0, this._gl(r)
                }, this.sgl)) : this._gl(r)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "事件被错误触发了", ["名称", EventDefine_1.EEventName.ShowVideo]), this.wbn())
            }
        }, this._gl = t => {
            ModelManager_1.ModelManager.GameModeModel.NeedOpenBlackScreenWhenTeleportDungeon && LevelLoadingController_1.LevelLoadingController.OpenLoading(0, 3, void 0, 1, ModelManager_1.ModelManager.GameModeModel.Mp4FadeOutScreenColor === IAction_1.EMovieBackgroundType.White ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black, !1, !1, void 0, !0), this._jm(!0), this.hgl = !1, this.MUe = ResourceSystem_1.ResourceSystem.LoadAsync(t.CgFile, UE.MediaSource, e => {
                if (e)
                    if (this.MUe = ResourceSystem_1.ResourceSystem.InvalidId, this.wNo.OpenSource(e)) {
                        AudioController_1.AudioController.SetState(AudioDefine_1.PLOT_VIDEO_GROUP, AudioDefine_1.PLOT_VIDEO), this.ONo = t.CgName, this.RTn = !1;
                        e = !ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4 && (ModelManager_1.ModelManager.PlotModel.IsGmCanSkip || t.CanSkip);
                        ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(e), this.BNo = [...ConfigManager_1.ConfigManager.VideoConfig.GetVideoCaptions(this.ONo, LanguageSystem_1.LanguageSystem.PackageAudio)], this.BNo.sort((e, i) => i.ShowMoment - e.ShowMoment), this._hc = [...ConfigManager_1.ConfigManager.VideoConfig.GetVideoQte(this.ONo, LanguageSystem_1.LanguageSystem.PackageAudio)], this._hc.sort((e, i) => i.ShowMoment - e.ShowMoment), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 26, "字幕语言", ["", LanguageSystem_1.LanguageSystem.PackageAudio]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VideoStart, this.ONo), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 38, "MediaPlayer开始5秒倒计时检查");
                        const i = Time_1.Time.Frame;
                        this.$ul = TimerSystem_1.GameplayTimerSystem.Delay(() => {
                            this.$ul?.Remove(), this.$ul = void 0, this.wNo ? this.wNo.IsPlaying() || this.wNo.IsPaused() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 38, "MediaPlayer状态检查通过"), this.Xul || this.hVs()) : this.Xul || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Video", 45, "MediaPlayer加载了5秒超时，强制关闭CG界面", ["配置名称", t.CgName], ["视频路径", t.CgFile]), this.wbn()) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 38, "MediaPlayer已经没有了")
                        }, 5e3), this.Xul = TimerSystem_1.GameplayTimerSystem.Forever(() => {
                            30 <= Time_1.Time.Frame - i && (this.Xul?.Remove(), this.Xul = void 0, this.wNo ? this.wNo.IsPlaying() || this.wNo.IsPaused() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 38, "MediaPlayer状态检查通过"), this.$ul || this.hVs()) : this.$ul || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Video", 45, "MediaPlayer加载了5秒超时，强制关闭CG界面", ["配置名称", t.CgName], ["视频路径", t.CgFile]), this.wbn()) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 38, "MediaPlayer已经没有了"))
                        }, 1e3)
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "打开视频失败", ["配置名称", t.CgName], ["视频路径", t.CgFile]), this.wbn();
                else Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "mediaSource加载失败", ["配置名称", t.CgName], ["视频路径", t.CgFile]), this.wbn()
            }), this.MUe < 0 && (Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "mediaSource加载失败", ["配置名称", t.CgName], ["视频路径", t.CgFile]), this.wbn())
        }, this.UVu = () => {
            if (this.ONo)
                for (const i of ConfigManager_1.ConfigManager.VideoConfig.GetVideoSounds(this.ONo)) {
                    var e = i.EventPath;
                    AudioController_1.AudioController.PostEventByUi(e, VideoLauncher_1.VideoLauncher.AudioEventResult)
                }
            this.YNo(), this.Rxg = UE.KismetMathLibrary.GetTotalMilliseconds(this.wNo.GetDuration()), this.FRf = this.xNo.GetWidth() / this.xNo.GetHeight(), this.VNo = !0
        }, this.YNo = () => {
            var e, i = this.wNo.GetVideoTrackAspectRatio(0, 0),
                t = UiLayer_1.UiLayer.UiRootItem.GetWidth() / UiLayer_1.UiLayer.UiRootItem.GetHeight(),
                o = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.FlowAdaptation);
            i < t ? (e = UiLayer_1.UiLayer.UiRootItem.GetWidth() / i, this.xNo.SetHeight(e), this.xNo.SetWidth(UiLayer_1.UiLayer.UiRootItem.GetWidth()), 2.38 < t && o && (e = UiLayer_1.UiLayer.UiRootItem.GetHeight() * i, this.xNo.SetWidth(e), this.xNo.SetHeight(UiLayer_1.UiLayer.UiRootItem.GetHeight()))) : t < i && (e = UiLayer_1.UiLayer.UiRootItem.GetHeight() * i, this.xNo.SetWidth(e), this.xNo.SetHeight(UiLayer_1.UiLayer.UiRootItem.GetHeight())), 2.3 < i && o && (i < t ? (e = UiLayer_1.UiLayer.UiRootItem.GetHeight() * i, this.xNo.SetWidth(e), this.xNo.SetHeight(UiLayer_1.UiLayer.UiRootItem.GetHeight())) : t < i && (e = UiLayer_1.UiLayer.UiRootItem.GetWidth() / i, this.xNo.SetHeight(e), this.xNo.SetWidth(UiLayer_1.UiLayer.UiRootItem.GetWidth()))), ModelManager_1.ModelManager.PlotModel.LastPlotAspect = i, o && BlackScreenFadeController_1.BlackScreenFadeController.ChangeAspect(ModelManager_1.ModelManager.PlotModel.LastPlotAspect, !0), ModelManager_1.ModelManager.PlotModel.LastPlotColor = this.b3c === IAction_1.EMovieBackgroundType.White ? PlotModel_1.COLOR_WHITE : PlotModel_1.COLOR_BLACK
        }, this.JEl = e => {
            this.wNo?.SetRate(1), e && this.fkl.delete(e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent]
        ]
    }
    async OnBeforeStartAsync() {
        if (this.xNo = this.GetButton(0).GetOwner().GetComponentByClass(UE.UITexture.StaticClass()), this.xNo) {
            var e = this.OpenParam,
                i = (e?.Mp4FadeOutTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND,
                t = (e?.BlackBorderFadeOutTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND;
            const o = new CustomPromise_1.CustomPromise;
            e.ProgramSpecialConfig?.Type === IAction_1.EPlayMovieProgramSpecialConfigType.Mp4UiReplaceMaterial ? ResourceSystem_1.ResourceSystem.LoadAsync(e.ProgramSpecialConfig.Mp4UiReplaceMaterial, UE.MaterialInterface, e => {
                e && this.xNo.SetCustomUIMaterial(e), o.SetResult()
            }, 102, this.MemoryTag) : o.SetResult(), (0 < i || 0 < t) && await ControllerHolder_1.ControllerHolder.PlotController.CreateAspectTransformView(), await o.Promise
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "获取CgTexture异常！！")
    }
    OnStart() {
        this.GetButton(1).RootUIComp.SetUIActive(!1), this.deo = new PlotSkipComponent_1.PlotSkipComponent(this.GetButton(1), this.HNo, void 0, this), this.deo.AddEventListener(), this.deo.EnableSkipButton(!1);
        var e = this.xNo.GetTexture(),
            i = (this.wNo = e?.GetMediaPlayer(), this.wNo || Log_1.Log.CheckError() && Log_1.Log.Error("Video", 38, "获取MediaPlayer异常！！"), this.wNo.OnEndReached.Add(this.KNo), this.wNo.OnMediaOpened.Add(this.UVu), this.wNo.OnMediaOpenFailed.Add(this.QNo), this.GetText(2).SetUIActive(!1), this.b3c = void 0, this.OpenParam);
        this.Mp4FadeOutTime = (i?.Mp4FadeOutTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND, this.BlackBorderFadeOutTime = (i?.BlackBorderFadeOutTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND, i?.Mp4BlendAnim && ControllerHolder_1.ControllerHolder.PlotBlendController.SetupInfo(i.Mp4BlendAnim, i.VideoDataConf.CgName), ModelManager_1.ModelManager.GameModeModel.Mp4FadeInScreenColor ? this.b3c = ModelManager_1.ModelManager.GameModeModel.Mp4FadeInScreenColor : this.b3c = i?.BackgroundColor?.FadeInBackgroundType ?? IAction_1.EMovieBackgroundType.Black;
        let t = void 0;
        t = this.b3c === IAction_1.EMovieBackgroundType.White ? new UE.LinearColor(1, 1, 1, 1) : (IAction_1.EMovieBackgroundType.Black, new UE.LinearColor(0, 0, 0, 1)), e.ClearColor = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 26, "改变CG界面底色", ["color", this.b3c]);
        i = UiLayer_1.UiLayer.UiRootItem.GetWidth() / UiLayer_1.UiLayer.UiRootItem.GetHeight();
        ModelManager_1.ModelManager.PlotModel.LastPlotAspect !== PlotModel_1.INVALID_NUM && 1 < i && (this.zCl = ModelManager_1.ModelManager.PlotModel.LastPlotAspect, this.zCl < 2.3 && (this.zCl = i), this.ZCl(this.zCl)), this.sgl = CommonParamById_1.configCommonParamById.GetIntConfig("VideoViewLerpFullTime") ?? 4e3, this.agl = CommonParamById_1.configCommonParamById.GetIntConfig("VideoViewLerpWaitTime") ?? 1e3, this.fkl.clear(), this.GRf = !1
    }
    ZCl(e) {
        var i, t = UiLayer_1.UiLayer.UiRootItem.GetWidth() / UiLayer_1.UiLayer.UiRootItem.GetHeight();
        e < t ? (i = UiLayer_1.UiLayer.UiRootItem.GetHeight() * e, this.xNo.SetWidth(i), this.xNo.SetHeight(UiLayer_1.UiLayer.UiRootItem.GetHeight())) : t < e && (i = UiLayer_1.UiLayer.UiRootItem.GetWidth() / e, this.xNo.SetHeight(i), this.xNo.SetWidth(UiLayer_1.UiLayer.UiRootItem.GetWidth()))
    }
    async OnPlayingStartSequenceAsync() {
        const e = new CustomPromise_1.CustomPromise;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 26, "VideoView界面隐藏"), this.SetUiActive(!1), TimerSystem_1.GameplayTimerSystem.Delay(() => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 26, "VideoView界面显示"), this.SetUiActive(!0), e.SetResult()
        }, 100), await e.Promise
    }
    OnAfterShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VideoViewShow), LoadModeManager_1.LoadModeManager.SetLoadModeByReason("ForceInGame", "VideoView"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 27, "VideoView OnShow"), this.Pbn = !1, this.XNo()
    }
    bra() {
        void 0 !== this.bNo && (TimerSystem_1.GameplayTimerSystem.Remove(this.bNo), this.bNo = void 0), this.MUe !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.MUe), this.MUe = ResourceSystem_1.ResourceSystem.InvalidId), this.ONo = void 0, this.wNo?.OnEndReached.Remove(this.KNo), this.wNo?.OnMediaOpened.Remove(this.UVu), this.wNo?.OnMediaOpenFailed.Remove(this.QNo), this.wNo?.Close(), this.wNo = void 0, this.BNo = void 0, this.kNo = void 0, this.VNo = !1, AudioController_1.AudioController.StopEvent(VideoLauncher_1.VideoLauncher.AudioEventResult, !this.FNo), AudioController_1.AudioController.SetState(AudioDefine_1.PLOT_VIDEO_GROUP, AudioDefine_1.PLOT_NOT_VIDEO), this.RTn = !1, this.deo?.OnClear(), this.deo?.RemoveEventListener(), this.deo = void 0
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VideoViewHide, this.FNo), this.fkl.forEach(e => {
            ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(e.HandleId)
        }), this.fkl.clear(), LoadModeManager_1.LoadModeManager.ResetLoadModeByReason("VideoView"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 16, "VideoView OnBeforeHide"), this.deo.EnableSkipButton(!1), ModelManager_1.ModelManager.GameModeModel.Mp4FadeInScreenColor = void 0, ModelManager_1.ModelManager.GameModeModel.Mp4FadeOutScreenColor = void 0, this.b3c = void 0
    }
    OnBeforeDestroy() {
        this.Pbn || (this._jm(!1), this.wqg()), this.bra(), (0, this.OpenParam?.VideoCloseCb)?.(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 16, "VideoView callback done")
    }
    async OnPlayingCloseSequenceAsync() {
        if (!(this.BlackBorderFadeOutTime <= 0) && this.GRf) {
            const e = new CustomPromise_1.CustomPromise;
            ModelManager_1.ModelManager.PlotModel.PlotAspectTransformView.ManualBlendOut(this.BlackBorderFadeOutTime, this.FRf, () => {
                e.SetResult()
            }), await e.Promise
        }
    }
    OnAfterDestroy() {
        this.GRf && UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag("VideoView.TriggerBlendOut")
    }
    OnAddEventListener() {
        Application_1.Application.AddApplicationHandler(1, this.jNo), Application_1.Application.AddApplicationHandler(0, this.WNo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlayVideo, this.Bra)
    }
    OnRemoveEventListener() {
        Application_1.Application.RemoveApplicationHandler(1, this.jNo), Application_1.Application.RemoveApplicationHandler(0, this.WNo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlayVideo, this.Bra)
    }
    JNo(i) {
        if (this.BNo?.length) {
            let e = void 0;
            for (; 0 < this.BNo.length;) {
                if (!(((e = this.BNo[this.BNo.length - 1]).ShowMoment + e.Duration) * VideoDefine_1.VideoUtils.MillisecondPerFrame < i)) break;
                this.BNo.pop(), this.RTn ? (this.RTn = !1, this.GetText(2).SetUIActive(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 26, "CG字幕关闭", ["id", e.CaptionId], ["frame", i * VideoDefine_1.VideoUtils.FramePerMillisecond], ["config frame", e.ShowMoment + e.Duration])) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 26, "CG字幕废弃", ["id", e.CaptionId]), e = void 0
            }
            var t, o;
            !e || this.RTn || i < e.ShowMoment * VideoDefine_1.VideoUtils.MillisecondPerFrame || (this.RTn = !0, t = this.GetText(2), o = ConfigManager_1.ConfigManager.VideoConfig.GetVideoCaptionText(e), t.SetUIActive(!0), t.SetText(o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 26, "CG字幕", ["text", o], ["frame", i * VideoDefine_1.VideoUtils.FramePerMillisecond], ["config frame", e.ShowMoment], ["id", e.CaptionId]))
        }
    }
    chc(e) {
        if (this._hc?.length)
            for (; 0 < this._hc.length;) {
                var i = this._hc[this._hc.length - 1];
                if (!(i.ShowMoment * VideoDefine_1.VideoUtils.MillisecondPerFrame <= e)) break;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 26, "CG QTE", ["qteId", i.QteId], ["frame", e * VideoDefine_1.VideoUtils.FramePerMillisecond], ["config frame", i.ShowMoment]);
                var i = ControllerHolder_1.ControllerHolder.CommonQteController.StartQte(i.QteId, this.JEl, this.JEl, 3);
                i && (this.fkl.add(i), i = i.Config.BaseConfig.TimeDilation, this.wNo.SetRate(i)), this._hc.pop()
            }
    }
    hVs() {
        ModelManager_1.ModelManager.GameModeModel.Mp4FadeOutScreenColor ? this.b3c = ModelManager_1.ModelManager.GameModeModel.Mp4FadeOutScreenColor : this.b3c = this.OpenParam?.BackgroundColor?.FadeOutBackgroundType;
        let e = void 0,
            i = !0;
        switch (this.b3c) {
            case IAction_1.EMovieBackgroundType.White:
                e = new UE.LinearColor(1, 1, 1, 1), i = ControllerHolder_1.ControllerHolder.LevelLoadingController.CameraFade.SetColor(IAction_1.EFadeInScreenShowType.White);
                break;
            case IAction_1.EMovieBackgroundType.Black:
                e = new UE.LinearColor(0, 0, 0, 1), i = ControllerHolder_1.ControllerHolder.LevelLoadingController.CameraFade.SetColor(IAction_1.EFadeInScreenShowType.Black);
                break;
            default:
                e = new UE.LinearColor(0, 0, 0, 1)
        }
        i || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Video", 26, "[VideoView] 当前未开启黑幕界面，继承颜色失败"), this.xNo.GetTexture().ClearColor = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 26, "改变CG界面底色", ["color", this.b3c])
    }
    OnTick(e) {
        var i;
        this.VNo && (i = UE.KismetMathLibrary.GetTotalMilliseconds(this.wNo.GetTime()), this.JNo(i), this.chc(i), 0 < this.Mp4FadeOutTime && this.Rxg - i <= this.Mp4FadeOutTime && (this.NRf(), this.GetRootItem().SetAlpha(MathUtils_1.MathUtils.GetRangePct(0, this.Mp4FadeOutTime, this.Rxg - i))), VideoLauncher_1.VideoLauncher.OnCheckFrameEvent?.(i)), this.hgl && (this.lgl += e, this.lgl > this.agl) && (i = MathUtils_1.MathUtils.GetRangePct(0, this.sgl - this.agl, this.lgl - this.agl), e = this.zCl + (this.YCl - this.zCl) * i, this.ZCl(e))
    }
    NRf() {
        this.GRf || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Video", 26, "VideoView TriggerBlendOut"), this.GRf = !0, ModelManager_1.ModelManager.PlotModel.PlotAspectTransformView.SetAspectRatio(this.FRf), GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelAllPerformanceLimit(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VideoTriggerBlendOut, this.ONo), this._jm(!1), this.wqg(), LevelLoadingController_1.LevelLoadingController.CloseLoading(0, () => {
            UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag("VideoView.TriggerBlendOut")
        }, 0))
    }
    wqg() {
        var e;
        ControllerHolder_1.ControllerHolder.PlotBlendController.HasBlendInfo && (e = this.OpenParam, ControllerHolder_1.ControllerHolder.PlotBlendController.TryExecuteBlend(e?.VideoDataConf?.CgName))
    }
    _jm(e) {
        var i = !!GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.RayTracing) && 0 < GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.RayTracing);
        e ? i && (GameSettingsUtils_1.GameSettingsUtils.ApplyRayTracedGI(0), GameSettingsUtils_1.GameSettingsUtils.ApplyRayTracedReflection(0), GameSettingsUtils_1.GameSettingsUtils.ApplyRayTracedShadow(0)) : i && (GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.RayTracedGI), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.RayTracedReflection), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.RayTracedShadow))
    }
}
exports.VideoView = VideoView;
//# sourceMappingURL=VideoView.js.map