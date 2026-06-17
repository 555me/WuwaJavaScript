"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameplayActionGroup = void 0;
class GameplayActionGroup
{

    constructor()
    {

        this.OwnerId = 0;
        this.y5o = new Array;
        this.ac = 0;
        this.q4f = void 0;
        this.cMg = () =>
        {

            for (const t of this.y5o)
                if (!t.IsLoop() && !t.IsFinish()) return;
            for (const s of this.y5o) s.IsFinish() || s.InterruptAction();
            this.ac = 2;
            this.q4f?.(this.OwnerId)
        }
    }
    PushAction(t)
    {

        this.y5o.push(t)
    }
    ExecuteActionGroup(t, s)
    {

        this.ac = 1;
        for (const o of this.y5o) o.ExecuteAction(this.cMg), o.NeedTick() && t?.PushAction(o);
        this.q4f = s;
        this.cMg()
    }
    InterruptActionGroup()
    {

        for (const t of this.y5o) t.InterruptAction();
        this.ac = 2
    }
    GetState()
    {

        return this.ac
    }
}
exports.GameplayActionGroup = GameplayActionGroup;
//# sourceMappingURL=GameplayActionGroup.js.map
