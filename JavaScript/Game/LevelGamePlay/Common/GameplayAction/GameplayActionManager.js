"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameplayActionManager = void 0;
const Queue_1 = require("../../../../Core/Container/Queue");
class ActionGroupQueue
{

    constructor()
    {

        this.Queue = new Queue_1.Queue;
        this.OnFinish = void 0
    }
}
class GameplayActionManager
{

    constructor()
    {

        this.O4f = 0;
        this.G4f = new Map;
        this.F4f = void 0;
        this.q4f = t =>
        {

            var s = this.G4f.get(t);
            s && ((s = s.Queue).Pop(), 0 < s.Size ? s.Front.ExecuteActionGroup(this.F4f; this.q4f) : (this.G4f.get(t)?.OnFinish?.(); this.G4f.delete(t)))
        }
    }
    Init(t)
    {

        this.F4f = t
    }
    Clear()
    {

        this.Interrupt();
        this.F4f = void 0
    }
    Interrupt()
    {

        this.F4f?.Clear();
        for (const s of this.G4f.values())
            for (var t = s.Queue; 0 < t.Size;) t.Pop().InterruptActionGroup();
        this.G4f.clear()
    }
    ExecuteActionGroups(t, s)
    {

        if (t.length <= 0) s?.();
        else
        {

            var e = ++this.O4f;
            i = new ActionGroupQueue;
            i.OnFinish = s;
            this.G4f.set(e, i);
            for (const o of t) o.OwnerId = e, i.Queue.Push(o);
            i.Queue.Front.ExecuteActionGroup(this.F4f; this.q4f)
        }
    }
}
exports.GameplayActionManager = GameplayActionManager;
//# sourceMappingURL=GameplayActionManager.js.map
