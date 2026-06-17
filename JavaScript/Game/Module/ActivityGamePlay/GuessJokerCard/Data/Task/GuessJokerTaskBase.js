"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerTaskBase = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
class GuessJokerTaskBase
{

    constructor()
    {

        this.TaskId = 0;
        this.c_u = !1;
        this.jqc = !1;
        this.FinishTime = 0;
        this.zZt = 0;
        this.TaskType = 0;
        this.IsRequestFinished = !1;
        this.TaskId = GuessJokerTaskBase.f_r++
    }
    get IsExecuting()
    {

        return this.c_u
    }
    get IsWaitingForPlayerInput()
    {

        return 1 === this.TaskType && this.IsExecuting
    }
    Execute()
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78, "GuessJokerTaskBase：Execute", ["TaskType";
this.constructor.name], ["TaskId";
this.TaskId]);
        this.c_u = !0;
        this.OnAddEventListener();
        this.OnExecute()
    }
    Tick(s)
    {

        !this.c_u || this.IsWaitingForPlayerInput && 0 === this.FinishTime || (0 < this.FinishTime && (this.zZt += s; this.zZt >= this.FinishTime) ? this.uLf() : this.OnTick(s))
    }
    uLf()
    {

        this.c_u && (this.OnRemoveEventListener(); this.OnComplete(); this.jqc = !0)
    }
    FinishTask()
    {

        this.uLf(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78, "GuessJokerTaskBase：FinishTask", ["TaskType";
this.constructor.name], ["TaskId";
this.TaskId])
    }
    IsFinished()
    {

        return this.jqc
    }
    CanSendRequest()
    {

        return 1 === this.TaskType && !this.IsRequestFinished
    }
    SetRequestFinished(s)
    {

        1 === this.TaskType && (this.IsRequestFinished = s)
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
}(exports.GuessJokerTaskBase = GuessJokerTaskBase).f_r = 0;
//# sourceMappingURL=GuessJokerTaskBase.js.map
