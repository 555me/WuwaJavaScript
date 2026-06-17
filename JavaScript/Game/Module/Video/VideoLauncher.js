"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VideoLauncher = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager");
class VideoLauncher {
    static ShowVideoCg(e, i, o) {
        e ? VideoLauncher.ShowVideoCgAsync(e, i, o) : i()
    }
    static async ShowVideoCgAsync(e, i, o) {
        this.PNo = i;
        var a = ConfigManager_1.ConfigManager.VideoConfig.GetVideoData(e);
        a ? (this.pDe = {
                VideoDataConf: a,
                VideoCloseCb: this.Bto,
                BackgroundColor: o?.BackgroundFade,
                RemainViewWhenEnd: o?.RemainViewWhenEnd,
                ProgramSpecialConfig: o?.ProgramSpecialConfig,
                Mp4FadeOutTime: o?.Mp4FadeOutTime,
                BlackBorderFadeOutTime: o?.BlackBorderFadeOutTime,
                Mp4BlendAnim: o?.Mp4BlendAnim,
                SeamlessEndOnTick: o?.SeamlessEndOnTick
            }, a = o?.InPlot, Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 38, "打开视频播放界面", ["视频配置", e]),
            UiManager_1.UiManager.IsViewShow("VideoView") ? EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.PlayVideo, this.pDe) : a ? await ModelManager_1.ModelManager.PreloadModelNew
            .PlotAssetManager.OpenVideoViewAsync(this.pDe) : await UiManager_1.UiManager.OpenViewAsync(
                "VideoView", this.pDe)) : i?.()
    }
    static CloseVideoCg(e) {
        this.PNo = void 0, UiManager_1.UiManager.CloseView("VideoView", e)
    }
    static SetupFrameEvent(e) {
        e ? (this.FrameEvents = [...e], this.FrameEvents && 0 < this.FrameEvents.length && this.FrameEvents.sort((e,
            i) => i.Second - e.Second)) : this.FrameEvents = void 0
    }
    static OnCheckFrameEvent(e) {
        if (this.FrameEvents)
            for (; 0 < this.FrameEvents.length;) {
                if (!(this.FrameEvents[this.FrameEvents.length - 1].Second <= e * CommonDefine_1
                        .SECOND_PER_MILLIONSECOND)) break;
                var i = this.FrameEvents.pop();
                ControllerHolder_1.ControllerHolder.FlowController.ExecuteSubActions(i.EventActions, void 0, !0)
            }
    }
}
exports.VideoLauncher = VideoLauncher, (_a = VideoLauncher)
    .PNo = void 0, VideoLauncher.pDe = void 0, VideoLauncher.FrameEvents = void 0, VideoLauncher.Bto = () => {
        var e;
        _a.PNo && (e = _a.PNo, _a.PNo = void 0, e())
    };
//# sourceMappingURL=VideoLauncher.js.map
