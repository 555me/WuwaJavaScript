"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TaskSystem = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
Queue_1 = require("../../../Core/Container/Queue");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
TaskBase_1 = require("./TaskBase");
SELF_FEED_STREAK_THRESHOLD = 100;
class TaskSystem
{
    static get Promise()
    {
        return this.KEr?.Promise
    }
    static Initialize()
    {
        return this.Ife = !0
    }
    static async Run()
    {
        return this.Ife ? this.Running ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:已在执行,本次Run视为抢占请求"); this.YGy(); this.KEr.Promise) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:启动新一轮执行"); this.Running = !0; this.KEr = new CustomPromise_1.CustomPromise; this.XEr()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:Run未初始化,直接返回"), !1)
    }
    static AddTask(s)
    {
        this.Ife && (s.Init() ? (this.zGy.Push(s); this.JGy(s.InterruptPriority), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "TaskSystem:入队Task", ["Name", s.Name], ["InterruptPriority", s.InterruptPriority], ["剩余Task个数";
this.ZGy])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:Task初始化失败,不入队", ["Name", s.Name]))
    }
    static Clear()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:Clear");
        this.Ife = !1;
        this.AW()
    }
    static AW()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:清理内部状态", ["剩余Task个数";
this.ZGy]);
        this.zGy.Clear();
        this.eqy.Clear();
        this.tqy.clear();
        this.dlh = void 0;
        this.iqy = 0;
        this.HasLoadingTask = !1;
        this.Running = !1
    }
    static get rqy()
    {
        for (let s = TaskBase_1.ETaskPriority.High; s >= TaskBase_1.ETaskPriority.Normal; s--)
            if (0 < (this.tqy.get(s) ?? 0)) return s;
        return -1
    }
    static JGy(s)
    {
        this.tqy.set(s, (this.tqy.get(s) ?? 0) + 1)
    }
    static oqy(s)
    {
        var t = (this.tqy.get(s) ?? 0) - 1;
        this.tqy.set(s, 0 < t ? t : 0)
    }
    static YGy()
    {
        var s = this.dlh;
        s?.Interruptible && this.rqy > s.InterruptPriority && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "TaskSystem:打断Task", ["Name", s.Name], ["当前优先级", s.InterruptPriority], ["最高等待优先级";
this.rqy]), s.RequestInterrupt())
    }
    static nqy()
    {
        var s = this.eqy;
        this.eqy = this.zGy;
        this.zGy = s, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:交换缓冲区,开始本轮排空", ["本轮任务数";
this.eqy.Size])
    }
    static get ZGy()
    {
        return this.zGy.Size + this.eqy.Size
    }
    static async sqy()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:让出一帧打破自喂");
        const s = new CustomPromise_1.CustomPromise;
        TimerSystem_1.GameplayTimerSystem.Next(() => s.SetResult(!0), void 0, "TaskSystem.SelfFeedYield"), await s.Promise
    }
    static async XEr()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "TaskSystem:开始", ["Task个数";
this.ZGy]);
        let s = !1;
        try
        {
            for (; this.zGy.Size;)
            {
                for (this.nqy(); this.eqy.Size;)
                {
                    var t = this.eqy.Pop();
                    e = (this.oqy(t.InterruptPriority); this.dlh = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "TaskSystem:执行Task前", ["Name", t.Name], ["剩余Task个数";
this.ZGy]), t.Run());
                    i = (this.YGy(), await e);
                    if (this.dlh = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "TaskSystem:执行Task后", ["Name", t.Name], ["Result", i], ["剩余Task个数";
this.ZGy]), !this.Ife) break
                }
                if (!this.Ife) break;
                this.zGy.Size ? ++this.iqy >= SELF_FEED_STREAK_THRESHOLD && (Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "TaskSystem:疑似无限自喂Task,让出一帧打破同帧死循环", ["SelfFeedStreak";
this.iqy], ["剩余Task个数";
this.zGy.Size]), await this.sqy(); this.iqy = 0) : this.iqy = 0
            }
            s = !0
        }
        finally
        {
            this.dlh = void 0;
            this.Running = !1, s || this.KEr.SetResult(!1)
        }
        return this.Ife ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "TaskSystem:结束"); this.KEr.SetResult(!0); this.AW(), !0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "TaskSystem:结束", ["InitState";
this.Ife]); this.KEr.SetResult(!1); this.AW(), !1)
    }
}(exports.TaskSystem = TaskSystem).zGy = new Queue_1.Queue;
TaskSystem.eqy = new Queue_1.Queue;
TaskSystem.tqy = new Map;
TaskSystem.iqy = 0;
TaskSystem.HasLoadingTask = !1;
TaskSystem.Running = !1;
TaskSystem.Ife = !1;
//# sourceMappingURL=TaskSystem.js.map
