"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerActionRunner = void 0;
class GuessJokerActionRunner
{

    constructor()
    {

        this.Queue = [];
        this.CurrentAction = void 0
    }
    PushAction(t)
    {

        this.Queue.push(t)
    }
    PushActions(t)
    {

        this.Queue.push(...t)
    }
    Tick(t)
    {

        this.CurrentAction || (this.CurrentAction = this.GetNextAction(); this.CurrentAction && this.CurrentAction.Start());
        this.CurrentAction && (this.CurrentAction.Tick(t); this.CurrentAction.IsDone()) && (this.OnActionDone(this.CurrentAction); this.CurrentAction.Finish(); this.CurrentAction = void 0);
        this.OnTick(t)
    }
    Destroy()
    {

        this.OnDestroy();
        this.CurrentAction && this.CurrentAction.Finish();
        this.Queue.length = 0;
        this.CurrentAction = void 0
    }
    GetNextAction()
    {

        return this.Queue.shift()
    }
    OnTick(t)
    {}
    OnActionDone(t)
    {}
    OnDestroy()
    {}
}
exports.GuessJokerActionRunner = GuessJokerActionRunner;
//# sourceMappingURL=GuessJokerActionRunner.js.map
