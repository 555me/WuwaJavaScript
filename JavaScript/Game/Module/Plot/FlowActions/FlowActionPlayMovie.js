"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowActionPlayMovie = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    VideoLauncher_1 = require("../../Video/VideoLauncher"),
    FlowActionBase_1 = require("./FlowActionBase");
class FlowActionPlayMovie extends FlowActionBase_1.FlowActionBase {
    OnExecute() {
        var e = this.ActionInfo.Params,
            o = "PlayMovie" === ControllerHolder_1.ControllerHolder.FlowController.GetNextAction()
            ?.Name;
        VideoLauncher_1.VideoLauncher.ShowVideoCg(e.VideoName, () => {
            VideoLauncher_1.VideoLauncher.SetupFrameEvent(void 0), ControllerHolder_1.ControllerHolder
                .FlowController.EnableSkip(!1), this.FinishExecute(!0)
        }, {
            BackgroundFade: e.BackgroundFade,
            RemainViewWhenEnd: o,
            InPlot: !0,
            ProgramSpecialConfig: e.ProgramSpecialConfig,
            Mp4FadeOutTime: e.Mp4FadeOutTime,
            BlackBorderFadeOutTime: e.BlackBorderFadeOutTime,
            Mp4BlendAnim: e.Mp4BlendAnim,
            SeamlessEndOnTick: !0 === this.Context?.SeamlessPlot
        }), VideoLauncher_1.VideoLauncher.SetupFrameEvent(e.Mp4FrameEvents)
    }
    OnInterruptExecute() {
        VideoLauncher_1.VideoLauncher.CloseVideoCg(), VideoLauncher_1.VideoLauncher.SetupFrameEvent(void 0),
            this.FinishExecute(!0)
    }
}
exports.FlowActionPlayMovie = FlowActionPlayMovie;
//# sourceMappingURL=FlowActionPlayMovie.js.map
