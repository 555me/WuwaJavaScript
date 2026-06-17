"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchDailyTaskBase = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
class FloroRanchDailyTaskBase
{

    constructor()
    {

        this.TaskId = 0;
        this.c_u = !1;
        this.at_ = !1;
        this.TSd = !1;
        this.d_u = void 0;
        this.TaskId = FloroRanchDailyTaskBase.f_r++
    }
    get IsExecuting()
    {

        return this.c_u
    }
    get IsPause()
    {

        return this.at_
    }
    BindCompleteCallBack(s)
    {

        this.d_u = s
    }
    Execute()
    {

        this.c_u = !0;
        this.OnAddEventListener();
        this.OnExecute()
    }
    Tick(s)
    {

        this.c_u && this.OnTick(s)
    }
    Complete(s)
    {

        this.c_u && (this.c_u = !1; this.OnRemoveEventListener(); this.OnComplete(); this.d_u(this.TaskId, s))
    }
    AsyncComplete(s)
    {

        this.TSd = !0;
        this.c_u && !this.at_ && this.Complete(s)
    }
    ForceFinish()
    {

        this.c_u && (this.c_u = !1; this.OnRemoveEventListener())
    }
    bSd()
    {

        return this.c_u && !this.at_ && this.TSd
    }
    Pause()
    {

        this.c_u ? (this.c_u = !1; this.at_ = !0) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78, "Pause 任务未执行 只能暂停正在执行的任务！", ["taskId";
this.TaskId])
    }
    Resume()
    {

        this.at_ ? (this.c_u = !0; this.at_ = !1; this.bSd() && this.Complete()) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78, "Resume 任务未暂停 不能恢复！", ["taskId";
this.TaskId])
    }
    OnExecute()
    {}
    OnAddEventListener()
    {}
    OnTick(s)
    {}
    OnRemoveEventListener()
    {}
    OnComplete()
    {}
}(exports.FloroRanchDailyTaskBase = FloroRanchDailyTaskBase).f_r = 0;
//# sourceMappingURL=FloroRanchDailyTaskBase.js.map
