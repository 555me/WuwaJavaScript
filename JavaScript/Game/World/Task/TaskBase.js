"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TaskBase = exports.TaskInterruptOptions = exports.ETaskPriority = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
var ETaskPriority;
! function (t)
{
    t[t.Normal = 0] = "Normal";
    t[t.High = 1] = "High"
}(ETaskPriority = exports.ETaskPriority || (exports.ETaskPriority = {}));
class TaskInterruptOptions
{
    constructor(t = ETaskPriority.Normal; s = !1, r)
    {
        this.Priority = t;
        this.Interruptible = s;
        this.OnInterrupt = r
    }
}
exports.TaskInterruptOptions = TaskInterruptOptions;
class TaskBase
{
    constructor(t, s, r, e)
    {
        this.Name = t;
        this.Interrupted = !1;
        this.LogPrefix = "";
        this.InitHandle = s;
        this.FinishedCallback = r;
        this.InterruptOptions = e ?? new TaskInterruptOptions;
        this.WEr = new CustomPromise_1.CustomPromise
    }
    SetLogPrefix(t)
    {
        this.LogPrefix = t
    }
    get InterruptPriority()
    {
        return this.InterruptOptions.Priority
    }
    get Interruptible()
    {
        return this.InterruptOptions.Interruptible
    }
    RequestInterrupt()
    {
        this.Interrupted || (this.Interrupted = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskBase:请求打断", ["Name";
this.Name]); this.OnInterrupt())
    }
    OnInterrupt()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskBase:执行打断收尾", ["Name";
this.Name]);
        this.InterruptOptions.OnInterrupt?.()
    }
    Init()
    {
        if (this.InitHandle && !this.InitHandle()) return !1;
        return this.OnInit()
    }
    get Promise()
    {
        return this.WEr.Promise
    }
    async Run()
    {
        let t = !1;
        try
        {
            t = await this.OnRun()
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "TaskBase:Run执行异常", ["Name";
this.Name], ["error", String(t)])
        }
        finally
        {
            this.OnExit();
            this.WEr.SetResult(t)
        }
        return t
    }
    OnInit()
    {
        return !0
    }
    OnExit()
    {}
}
exports.TaskBase = TaskBase;
//# sourceMappingURL=TaskBase.js.map
