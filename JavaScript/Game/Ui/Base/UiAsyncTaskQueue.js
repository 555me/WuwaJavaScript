"use strict";
var __decorate = this && this.__decorate || function (s, t, e, i)
{
    var o;
    h = arguments.length;
    n = h < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, e) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(s, t, e, i);
    else
        for (var r = s.length - 1; 0 <= r; r--)(o = s[r]) && (n = (h < 3 ? o(n) : 3 < h ? o(t, e, n) : o(t, e)) || n);
    return 3 < h && n && Object.defineProperty(t, e, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiAsyncTaskQueue = void 0;
const Log_1 = require("../../../Core/Common/Log");
Queue_1 = require("../../../Core/Container/Queue");
Macro_1 = require("../../../Core/Preprocessor/Macro");
class UiAsyncTaskQueue
{
    constructor()
    {
        this.TaskQueue = void 0;
        this.Ak_ = !1;
        this.wk_ = !1;
        this.CurrentRunningTask = void 0;
        this.RunAfterCallback = void 0
    }
    EnQueue(s)
    {
        this.TaskQueue || (this.TaskQueue = new Queue_1.Queue);
        this.TaskQueue.Push(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiAsyncTask", 44, "[UiAsyncTask] 添加任务", ["TaskName", s.Name], ["Status", s.Status])
    }
    async ProcessQueue()
    {
        if (!this.wk_ && !this.Ak_ && this.TaskQueue && 0 !== this.TaskQueue.Size)
        {
            for (this.Ak_ = !0; 0 < this.TaskQueue.Size;) this.CurrentRunningTask = this.TaskQueue.Pop();
            this.CurrentRunningTask && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiAsyncTask", 44, "[UiAsyncTask] 任务开始执行", ["TaskName";
this.CurrentRunningTask.Name], ["Status";
this.CurrentRunningTask.Status]), await this.CurrentRunningTask.Run(); this.CurrentRunningTask = void 0; this.RunAfterCallback?.());
            this.Ak_ = !1
        }
    }
    Cancel()
    {
        if (this.wk_ = !0; this.CurrentRunningTask?.Cancel(); this.TaskQueue)
        {
            for (let s = 0; s < this.TaskQueue.Size; s++) this.TaskQueue.Get(s)?.Cancel();
            this.TaskQueue.Clear()
        }
    }
    CancelPending()
    {
        if (this.TaskQueue)
        {
            for (let s = 0; s < this.TaskQueue.Size; s++) this.TaskQueue.Get(s)?.Cancel();
            this.TaskQueue.Clear()
        }
    }
    LogInfo()
    {
        if (this.TaskQueue && !this.TaskQueue.Empty)
        {
            var t = ["[UiAsyncTaskQueue] 任务队列信息:", "IsProcessing: " + this.Ak_, "Canceled: " + this.wk_, "CurrentRunningTask: " + this.CurrentRunningTask?.Name, "TaskQueue: " + this.TaskQueue?.Size];
            for (let s = 0; s < this.TaskQueue.Size; s++)
            {
                var e = this.TaskQueue.Get(s);
                t.push(`index: [${s}] name: ${e.Name} status: ${e.Status}, logInfo: ` + e.LogInfo?.())
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiAsyncTask", 70, t.join("\n"))
        }
    }
}
__decorate([Macro_1.MethodPruner], UiAsyncTaskQueue.prototype, "LogInfo", null);
exports.UiAsyncTaskQueue = UiAsyncTaskQueue;
//# sourceMappingURL=UiAsyncTaskQueue.js.map
