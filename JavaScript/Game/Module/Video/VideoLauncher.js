"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VideoLauncher = void 0;
const AudioController_1 = require("../../../Core/Audio/AudioController"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    UiManager_1 = require("../../Ui/UiManager");
class VideoLauncher {
    static ShowVideoCg(e, i, o) {
        e ? VideoLauncher.ShowVideoCgAsync(e, i, o) : i()
    }
    static async ShowVideoCgAsync(e, i, o) {
        this.PNo = i;
        var r = ConfigManager_1.ConfigManager.VideoConfig.GetVideoData(e);
        if (r) {
            this.pDe = {
                VideoDataConf: r,
                VideoCloseCb: this.Bto,
                BackgroundColor: o?.BackgroundFade,
                RemainViewWhenEnd: o?.RemainViewWhenEnd,
                ProgramSpecialConfig: o?.ProgramSpecialConfig,
                Mp4FadeOutTime: o?.Mp4FadeOutTime,
                BlackBorderFadeOutTime: o?.BlackBorderFadeOutTime,
                Mp4BlendAnim: o?.Mp4BlendAnim
            };
            r = o?.InPlot;
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Video", 38, "打开视频播放界面", ["视频配置", e]), UiManager_1.UiManager.IsViewShow("VideoView")) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlayVideo, this.pDe);
            else if (r) {
                const n = new CustomPromise_1.CustomPromise;
                UiManager_1.UiManager.OpenViewByPlot("VideoView", this.pDe, () => {
                    n.SetResult()
                }), await n.Promise
            } else await UiManager_1.UiManager.OpenViewAsync("VideoView", this.pDe)
        } else i?.()
    }
    static CloseVideoCg(e) {
        this.PNo = void 0, UiManager_1.UiManager.CloseView("VideoView", e)
    }
    static SetupFrameEvent(e) {
        e ? (this.FrameEvents = [...e], this.FrameEvents && 0 < this.FrameEvents.length && this.FrameEvents.sort((e, i) => i.Second - e.Second)) : this.FrameEvents = void 0
    }
    static OnCheckFrameEvent(e) {
        if (this.FrameEvents)
            for (; 0 < this.FrameEvents.length;) {
                if (!(this.FrameEvents[this.FrameEvents.length - 1].Second <= e * CommonDefine_1.SECOND_PER_MILLIONSECOND)) break;
                var i = this.FrameEvents.pop();
                ControllerHolder_1.ControllerHolder.FlowController.ExecuteSubActions(i.EventActions, void 0, !0)
            }
    }
}
exports.VideoLauncher = VideoLauncher, (_a = VideoLauncher).PNo = void 0, VideoLauncher.pDe = void 0, VideoLauncher.FrameEvents = void 0, VideoLauncher.AudioEventResult = new AudioController_1.PlayResult, VideoLauncher.Bto = () => {
    var e;
    _a.PNo && (e = _a.PNo, _a.PNo = void 0, e())
};
//# sourceMappingURL=VideoLauncher.js.map