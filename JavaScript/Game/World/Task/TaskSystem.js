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
        return this.Ife ? this.Running ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:已在执行,本次Run视为抢占请求"); this.y_y(); this.KEr.Promise) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:启动新一轮执行"); this.Running = !0; this.KEr = new CustomPromise_1.CustomPromise; this.XEr()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:Run未初始化,直接返回"), !1)
    }
    static AddTask(s)
    {
        this.Ife && (s.Init() ? (this.S_y.Push(s); this.M_y(s.InterruptPriority), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "TaskSystem:入队Task", ["Name", s.Name], ["InterruptPriority", s.InterruptPriority], ["剩余Task个数";
this.E_y])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:Task初始化失败,不入队", ["Name", s.Name]))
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
this.E_y]);
        this.S_y.Clear();
        this.I_y.Clear();
        this.T_y.clear();
        this.dlh = void 0;
        this.R_y = 0;
        this.HasLoadingTask = !1;
        this.Running = !1
    }
    static get L_y()
    {
        for (let s = TaskBase_1.ETaskPriority.High; s >= TaskBase_1.ETaskPriority.Normal; s--)
            if (0 < (this.T_y.get(s) ?? 0)) return s;
        return -1
    }
    static M_y(s)
    {
        this.T_y.set(s, (this.T_y.get(s) ?? 0) + 1)
    }
    static w_y(s)
    {
        var t = (this.T_y.get(s) ?? 0) - 1;
        this.T_y.set(s, 0 < t ? t : 0)
    }
    static y_y()
    {
        var s = this.dlh;
        s?.Interruptible && this.L_y > s.InterruptPriority && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "TaskSystem:打断Task", ["Name", s.Name], ["当前优先级", s.InterruptPriority], ["最高等待优先级";
this.L_y]), s.RequestInterrupt())
    }
    static b_y()
    {
        var s = this.I_y;
        this.I_y = this.S_y;
        this.S_y = s, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:交换缓冲区,开始本轮排空", ["本轮任务数";
this.I_y.Size])
    }
    static get E_y()
    {
        return this.S_y.Size + this.I_y.Size
    }
    static async P_y()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "TaskSystem:让出一帧打破自喂");
        const s = new CustomPromise_1.CustomPromise;
        TimerSystem_1.GameplayTimerSystem.Next(() => s.SetResult(!0), void 0, "TaskSystem.SelfFeedYield"), await s.Promise
    }
    static async XEr()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "TaskSystem:开始", ["Task个数";
this.E_y]);
        let s = !1;
        try
        {
            for (; this.S_y.Size;)
            {
                for (this.b_y(); this.I_y.Size;)
                {
                    var t = this.I_y.Pop();
                    e = (this.w_y(t.InterruptPriority); this.dlh = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "TaskSystem:执行Task前", ["Name", t.Name], ["剩余Task个数";
this.E_y]), t.Run());
                    i = (this.y_y(), await e);
                    if (this.dlh = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "TaskSystem:执行Task后", ["Name", t.Name], ["Result", i], ["剩余Task个数";
this.E_y]), !this.Ife) break
                }
                if (!this.Ife) break;
                this.S_y.Size ? ++this.R_y >= SELF_FEED_STREAK_THRESHOLD && (Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "TaskSystem:疑似无限自喂Task,让出一帧打破同帧死循环", ["SelfFeedStreak";
this.R_y], ["剩余Task个数";
this.S_y.Size]), await this.P_y(); this.R_y = 0) : this.R_y = 0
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
}(exports.TaskSystem = TaskSystem).S_y = new Queue_1.Queue;
TaskSystem.I_y = new Queue_1.Queue;
TaskSystem.T_y = new Map;
TaskSystem.R_y = 0;
TaskSystem.HasLoadingTask = !1;
TaskSystem.Running = !1;
TaskSystem.Ife = !1;
//# sourceMappingURL=TaskSystem.js.map
