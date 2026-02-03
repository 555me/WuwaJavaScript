"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MovieModeController = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiLayerType_1 = require("../../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    MovieModeAspectView_1 = require("./MovieModeAspectView"),
    MovieModeUiView_1 = require("./MovieModeUiView");
class MovieModeController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return !0
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotSequenceStarted, this.Vug), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotSequenceEnd, this.Hug), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged, this.jug)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequenceStarted, this.Vug), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequenceEnd, this.Hug), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged, this.jug)
    }
    static AddTick(e) {
        return this.UYi++, this.PYi.set(this.UYi, e), this.UYi
    }
    static RemoveTick(e) {
        this.PYi.delete(e)
    }
    static OnTick(t) {
        this.PYi.size <= 0 || this.PYi.forEach((e, i) => {
            e(t)
        })
    }
    static async EnterMovieMode(e, i) {
        2 === this.G2e ? (this.N1f(), i?.(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "进入电影模式,还在取消进入的过程中,黑边反向")) : 0 !== this.G2e ? (i?.(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "进入电影模式失败,非电影模式空闲态", ["CurrentState", this.G2e])) : (this.G2e = 1, await this.V1f(e), 1 !== this.G2e ? (this.ClearViews(), i?.(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "进入电影模式失败,已经不在进入状态", ["CurrentState", this.G2e])) : (this.Jdg = e.IsAutoExitInFlowSequence ?? !1, this.G2e = 3, this.h0f(e), this.ResetMovieModeHideUi(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MovieModeAspectOffsetApply, !0, this.GetAspectOffset()), i?.(!0)))
    }
    static async V1f(e) {
        await this.CreateAspectView(e), 1 !== this.G2e ? Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "进入电影模式失败,已经不在进入状态", ["CurrentState", this.G2e]) : await this.CreateUiView(e)
    }
    static async ExitMovieMode(e, i) {
        1 === this.G2e ? (0 === e.BlendTime ? this.ClearViews() : this.j1f(), i?.(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "退出电影模式,还在进入的过程中,黑边反向")) : 3 !== this.G2e ? (i?.(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "退出电影模式失败,非电影模式激活态", ["CurrentState", this.G2e])) : (this.G2e = 4, this.ResetMovieModeHideUi(!0), ModelManager_1.ModelManager.MovieModeModel?.FreezeUi("ExitMovieMode"), await this.$1f(e), ModelManager_1.ModelManager.MovieModeModel?.UnFreezeUi("ExitMovieMode"), this.G2e = 0, this.ResetMovieModeHideUi(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MovieModeAspectOffsetApply, !1, this.GetAspectOffset()), i?.(!0))
    }
    static async $1f(e) {
        this.ResetMovieModeHideUi(!0);
        var i = [];
        e.BlackFadeInTime && i.push(ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(0, 3, e.BlackFadeInTime)), i.push(this.RemoveAspectView(e)), await Promise.all(i), await e.AfterBlackFadeInCallbackAsync?.(), this.RemoveUiView(), await this._0f(), e.BlackFadeInTime && ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0)
    }
    static async CreateAspectView(e) {
        var i;
        this.W1f ? Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "执行黑边淡入逻辑失败,黑边已存在", ["CurrentState", this.G2e]) : (this.W1f = new MovieModeAspectView_1.MovieModeAspectView, e.Parent?.AddChild(this.W1f), i = {
            IsBanAdaptation: e.IsBanAdaptation ?? !1
        }, this.W1f.OpenParam = i, await this.W1f.CreateThenShowByResourceIdAsync("UiView_BlackFadeScreen_Prefab", UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Pop)), 1 !== this.G2e ? Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "执行黑边淡入逻辑失败,已经不在进入状态", ["CurrentState", this.G2e]) : (await this.W1f.Fade(!0, e.BlendTime * CommonDefine_1.MILLIONSECOND_PER_SECOND), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "电影模式黑边动画完成")))
    }
    static async RemoveAspectView(e) {
        this.W1f && (0 !== e.BlendTime && (await this.W1f.Fade(!1, e.BlendTime * CommonDefine_1.MILLIONSECOND_PER_SECOND), Log_1.Log.CheckInfo()) && Log_1.Log.Info("MovieMode", 87, "电影模式黑边淡出完成"), this.W1f?.Destroy(), this.W1f = void 0)
    }
    static async CreateUiView(e) {
        this.Q1f ? Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "打开电影模式UI界面失败,界面已存在", ["CurrentState", this.G2e]) : (this.Q1f = new MovieModeUiView_1.MovieModeUiView, e.Parent?.AddChild(this.Q1f), this.Q1f.OpenParam = e, await this.Q1f.CreateThenShowByResourceIdAsync("UiView_MotorcycleMovieMode", UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Pop)))
    }
    static RemoveUiView() {
        this.Q1f?.Destroy(), this.Q1f = void 0
    }
    static GetAspectOffset() {
        return this.W1f?.GetAspectOffset()
    }
    static j1f() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "取消进入电影模式"), this.W1f?.FadeReverse(), this.G2e = 2
    }
    static N1f() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "重新进入电影模式"), this.W1f?.FadeReverse(), this.G2e = 1
    }
    static h0f(e) {
        if (e?.MovieCameraConfig) {
            if ("Common" === e.MovieCameraConfig.MovieCameraType.Type) {
                const i = e.MovieCameraConfig.MovieCameraType.RowName,
                    t = e.MovieCameraConfig.MovieCameraType.SpecElementIndex ?? -1;
                ModelManager_1.ModelManager.CameraModel?.PlayMovieCamera(i, t, e => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "[电影镜头]通过MovieModeController进入常规电影镜头结果", ["success", e], ["RowName", i], ["InitialIndex", t])
                })
            } else if ("Spec" === e.MovieCameraConfig.MovieCameraType.Type) {
                const o = e.MovieCameraConfig.MovieCameraType.RowName;
                ModelManager_1.ModelManager.CameraModel?.PlaySpecialMovieCamera(o, e => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "[电影镜头]通过MovieModeController进入特殊电影镜头结果", ["success", e], ["RowName", o])
                })
            }
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "进入电影模式没有配置对应电影镜头")
    }
    static async _0f() {
        const i = new CustomPromise_1.CustomPromise;
        ModelManager_1.ModelManager.CameraModel?.StopMovieCamera(e => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "[电影镜头]通过MovieModeController离开电影镜头结果", ["success", e]), i.SetResult()
        }, "电影模式,停止电影镜头"), await i.Promise
    }
    static ResumeMovieCamera() {
        ModelManager_1.ModelManager.CameraModel?.ResumeMovieCamera(), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "[电影镜头]通过MovieModeController恢复电影镜头播放")
    }
    static async PlaySpecialMovieCamera(i) {
        const t = new CustomPromise_1.CustomPromise;
        ModelManager_1.ModelManager.CameraModel?.PlaySpecialMovieCamera(i, e => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "[电影镜头]通过MovieModeController播放特殊电影镜头结果", ["success", e], ["specialRowName", i]), t.SetResult()
        }), await t.Promise
    }
    static IsPlayingSpecialMovieCamera(e) {
        return ModelManager_1.ModelManager.CameraModel?.IsPlayingSpecialMovieCamera(e) ?? !1
    }
    static ResetMovieModeHideUi(e) {
        ModelManager_1.ModelManager.MovieModeModel?.IsFreezingUi || (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MovieModeHideUiChange, e), this.Q1f?.ActivateTimer())
    }
    static ClearViews() {
        this.W1f && (this.W1f.Destroy(), this.W1f = void 0), this.Q1f && (this.Q1f.Destroy(), this.Q1f = void 0), this.G2e = 0
    }
    static OnClear() {
        return this.ClearViews(), this.PYi.clear(), !0
    }
}
exports.MovieModeController = MovieModeController, (_a = MovieModeController).IsTickEvenPausedInternal = !0, MovieModeController.W1f = void 0, MovieModeController.Q1f = void 0, MovieModeController.UYi = 0, MovieModeController.PYi = new Map, MovieModeController.G2e = 0, MovieModeController.Jdg = !1, MovieModeController.jug = () => {
    _a.W1f?.UpdateTransform()
}, MovieModeController.Vug = () => {
    _a.Q1f && (_a.Q1f.SetUiActive(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "电影模式UI显示状态", ["isActive", !1]), _a.Jdg) && (_a.ExitMovieMode({
        BlendTime: 0
    }), _a.Jdg = !1)
}, MovieModeController.Hug = () => {
    _a.Q1f && (_a.Q1f.SetUiActive(!0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("MovieMode", 87, "电影模式UI显示状态", ["isActive", !0])
};
//# sourceMappingURL=MovieModeController.js.map