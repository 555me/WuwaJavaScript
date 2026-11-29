"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SplashScreenQueue = void 0;
const Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
SplashScreenById_1 = require("../../../Core/Define/ConfigQuery/SplashScreenById");
Macro_1 = require("../../../Core/Preprocessor/Macro");
ModelManager_1 = require("../../Manager/ModelManager");
class SplashScreenQueue
{
    constructor()
    {
        this.TaskQueue = [];
        this.Pk_ = void 0;
        this.XI1 = !1;
        this.pjC = void 0;
        this.vjC = 0
    }
    EnQueue(s)
    {
        this.Pk_ && this.Pk_.SourceModule === s.SourceModule || this.IsTaskInQueue(s) ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 72, "[SplashScreenTask] 任务重复添加", ["TaskSourceModule", s.SourceModule], ["Status", s.Status]) : (this.TaskQueue.push(s), Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 72, "[SplashScreenTask] 添加任务", ["TaskSourceModule", s.SourceModule], ["Status", s.Status]))
    }
    ProcessQueueSingle()
    {
        if (this.IsSplashScreenTaskRunning()) Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 72, "有其他开屏任务正在进行中");
        else if (this.TaskQueue && 0 !== this.TaskQueue.length)
        {
            if (Macro_1.NOT_SHIPPING_ENVIRONMENT && ModelManager_1.ModelManager.SundryModel.IsBlockTips)
            {
                var s = this.TaskQueue[0];
                if (0 === s.Type) return void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("SplashScreenTask", 72, "配置开屏任务被屏蔽", ["SourceModule", s.SourceModule]))
            }
            if (this.pjC || (this.pjC = CommonParamById_1.configCommonParamById.GetIntConfig("LongTaskMaxNum") ?? 1); this.Pk_ = this.TaskQueue.shift(); 1 === this.Pk_?.SplashScreenTimeType)
            {
                s = this.Pk_.NeedInLongQueue;
                if (s && this.vjC >= this.pjC || !s && this.XI1) return Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 72, "[SplashScreenTask] 长任务已达上限，跳过执行", ["TaskSourceModule";
this.Pk_.SourceModule], ["Status";
this.Pk_.Status]);
                this.Pk_ = void 0, void this.ProcessQueueSingle();
                s && this.vjC++;
                this.XI1 = !0
            }
            this.Pk_ && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 72, "[SplashScreenTask] 任务开始执行", ["TaskSourceModule";
this.Pk_.SourceModule], ["Status";
this.Pk_.Status]); this.Pk_.Run())
        }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 72, "开屏任务队列为空")
    }
    FinishTask(s = 0)
    {
        return this.Pk_ ? 0 !== s && s !== this.Pk_.SourceModule ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SplashScreenTask", 72, "[SplashScreenTask] 当前执行任务名称与参数名称不一致，结束任务失败", ["finishTaskSourceModule", s], ["curTaskSourceModule";
this.Pk_?.SourceModule]), !1) : (this.Pk_ && (this.Pk_.FinishTask(); this.Pk_ = void 0), !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SplashScreenTask", 72, "[SplashScreenTask] 当前没有正在执行的任务", ["finishTaskSourceModule", s]), !1)
    }
    ProcessQueue()
    {
        this.TaskQueue.sort((s, e) =>
        {
            return 1 === s.Type || 1 === e.Type || (s = SplashScreenById_1.configSplashScreenById.GetConfig(s.SourceModule); e = SplashScreenById_1.configSplashScreenById.GetConfig(e.SourceModule), s.Type !== e.Type) ? 1 === s.Type ? 1 : -1 : s.InLongTaskQueue !== e.InLongTaskQueue ? e.InLongTaskQueue ? 1 : -1 : e.Priority - s.Priority
        });
        this.ProcessQueueSingle()
    }
    IsSplashScreenTaskRunning()
    {
        return !!this.Pk_
    }
    IsTaskInQueue(s)
    {
        for (const e of this.TaskQueue)
            if (e.SourceModule === s.SourceModule) return !0;
        return !1
    }
    ClearAllTask()
    {
        this.Pk_ && (this.Pk_.FailTask(); this.Pk_ = void 0);
        for (const s of this.TaskQueue) s.CancelTask();
        this.TaskQueue = []
    }
}
exports.SplashScreenQueue = SplashScreenQueue;
//# sourceMappingURL=SplashScreenQueue.js.map
