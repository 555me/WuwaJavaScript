"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SplashScreenController = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    SplashScreenQueue_1 = require("./SplashScreenQueue");
class SplashScreenController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.Ore(), !0
    }
    static OnClear() {
        return this.kre(), !0
    }
    static Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveBattleView, this.JDe), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.ResetModuleByResetToBattleView, this.OAo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.BeforeLoadMap, this.SYi)
    }
    static kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveBattleView, this.JDe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ResetModuleByResetToBattleView, this.OAo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BeforeLoadMap, this.SYi)
    }
    static PushSplashScreenTask(e, r = !1) {
        0 === e.Type && Info_1.Info.IsPlayInEditor && this.IsForbidAddTask ? Log_1.Log.CheckInfo() && Log_1.Log
            .Info("SplashScreenTask", 71, "添加开屏动画任务失败，当前处于禁止添加任务状态", ["TaskSourceModule", e.SourceModule]) : (
                this.SplashScreenQueue.EnQueue(e), r && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "SplashScreenTask", 71, "添加开屏动画任务且立即执行", ["TaskSourceModule", e.SourceModule]), this
                    .TryRunSplashScreenTask()))
    }
    static FinishCurTask(e = 0) {
        this.SplashScreenQueue.FinishTask(e) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71,
            "FinishCurTask 尝试运行开屏动画任务"), this.TryRunSplashScreenTask())
    }
    static TryRunSplashScreenTask() {
        var e;
        this.SplashScreenQueue.TaskQueue && 0 !== this.SplashScreenQueue.TaskQueue.length ? ModelManager_1
            .ModelManager.GameModeModel.WorldDoneAndLoadingClosed ? UiManager_1.UiManager.IsViewShow(
                "BattleView") ? UiManager_1.UiManager.IsNormalContainerEmpty() ? (e = ModelManager_1
                .ModelManager.SceneTeamModel.GetCurrentEntity?.Entity) ? (e = e.GetComponent(221))
            .HasTag(-1371021686) || e.HasTag(1996802261) ? Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "SplashScreenTask", 71, "处于战斗中，不运行开屏动画任务") : ControllerHolder_1.ControllerHolder
            .GameModeController.IsInInstance() ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71,
                "处于副本中，不运行开屏动画任务") : ControllerHolder_1.ControllerHolder.MovieModeController.IsInMovieMode() ?
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 87, "处于电影模式中，不运行开屏动画任务") : UiManager_1
            .UiManager.IsViewOpen("GuideFocusView") ? Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "SplashScreenTask", 71, "处于引导中，不运行开屏动画任务") : this.SplashScreenQueue.ProcessQueue() : Log_1.Log
            .CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71, "当前角色实体不存在，不运行开屏动画任务") : Log_1.Log
            .CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71, "待打开界面队列不为空，不运行开屏动画任务") : Log_1.Log
            .CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71, "未在战斗主界面，不运行开屏动画任务") : Log_1.Log
        .CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71, "世界未加载完成，且加载界面未关闭") : Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("SplashScreenTask", 71, "开屏任务队列为空")
    }
    static ClearAllTasks() {
        this.SplashScreenQueue.ClearAllTask()
    }
}
exports.SplashScreenController = SplashScreenController, (_a = SplashScreenController)
    .SplashScreenQueue = new SplashScreenQueue_1.SplashScreenQueue, SplashScreenController.IsForbidAddTask = !0,
    SplashScreenController.FWe = () => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71, "WorldDoneAndCloseLoading 尝试运行开屏动画任务"), _a
            .TryRunSplashScreenTask()
    }, SplashScreenController.JDe = () => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71, "ActiveBattleView 尝试运行开屏动画任务"), _a
            .TryRunSplashScreenTask()
    }, SplashScreenController.OAo = () => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71, "ResetModuleByResetToBattleView 尝试运行开屏动画任务"), _a
            .TryRunSplashScreenTask()
    }, SplashScreenController.SYi = () => {
        _a.ClearAllTasks()
    };
//# sourceMappingURL=SplashScreenController.js.map
