"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SplashScreenTask = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    SplashScreenById_1 = require("../../../Core/Define/ConfigQuery/SplashScreenById"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine");
class SplashScreenTask {
    constructor(e, s, r) {
        this.SourceModule = e, this.Type = s, this.jEr = r, this.h0i = 0, this.SplashScreenTimeType = 0, this
            .NeedInLongQueue = !1, 0 === s && (r = SplashScreenById_1.configSplashScreenById.GetConfig(e), this
                .SplashScreenTimeType = r.Type, this.NeedInLongQueue = 1 === this.SplashScreenTimeType && r
                .InLongTaskQueue)
    }
    get Status() {
        return this.h0i
    }
    Run() {
        if (0 !== this.h0i) Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71,
            "[SplashScreenTask] 任务被重复执行", ["TaskSourceModule", this.SourceModule], ["Status", this.Status]);
        else try {
            this.h0i = 1, Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71,
                "[SplashScreenTask] 任务开始执行", ["TaskSourceModule", this.SourceModule]);
            var e = new LogReportDefine_1.SplashScreenLogEvent;
            e.i_id = this.SourceModule, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e),
                this.jEr()
        } catch (e) {
            this.h0i = 4, e instanceof Error ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71,
                    "[SplashScreenTask] 任务执行异常", ["TaskSourceModule", this.SourceModule], ["error", e.message]
                    ) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71,
                    "[SplashScreenTask] 任务执行异常", ["TaskSourceModule", this.SourceModule], ["error", String(e)])
        }
    }
    FinishTask() {
        this.h0i = 2, Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71, "[SplashScreenTask] 任务完成", [
            "TaskSourceModule", this.SourceModule
        ])
    }
    CancelTask() {
        this.h0i = 3, Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71, "[SplashScreenTask] 任务取消", [
            "TaskSourceModule", this.SourceModule
        ])
    }
    FailTask() {
        this.h0i = 4, Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 71, "[SplashScreenTask] 任务失败", [
            "TaskSourceModule", this.SourceModule
        ])
    }
}
exports.SplashScreenTask = SplashScreenTask;
//# sourceMappingURL=SplashScreenTask.js.map
