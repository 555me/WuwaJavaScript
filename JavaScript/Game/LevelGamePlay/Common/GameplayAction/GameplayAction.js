"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameplayAction = void 0;
class GameplayAction
{

    constructor()
    {

        this.IsLoopInner = !1;
        this.NeedTickInner = !1;
        this.k4f = !1;
        this.wj_ = void 0
    }
    ExecuteAction(t)
    {

        this.wj_ = t;
        this.OnExecuteAction()
    }
    IsFinish()
    {

        return this.k4f
    }
    IsLoop()
    {

        return this.IsLoopInner
    }
    NeedTick()
    {

        return this.NeedTickInner
    }
    TickAction(t)
    {}
    InterruptAction()
    {

        this.OnInterruptAction();
        this.k4f = !0
    }
    FinishExecute()
    {

        this.k4f = !0;
        this.wj_?.()
    }
}
exports.GameplayAction = GameplayAction;
//# sourceMappingURL=GameplayAction.js.map
