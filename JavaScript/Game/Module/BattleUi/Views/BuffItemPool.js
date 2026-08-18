"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BuffItemPool = void 0;
const BuffItem_1 = require("./BuffItem");
QuickHackBuffItem_1 = require("./QuickHackBuffItem");
class BuffItemPool
{
    constructor()
    {
        this.uo0 = [];
        this.co0 = []
    }
    Clear()
    {
        for (const t of this.uo0) t.DestroyCompatible();
        this.uo0.length = 0;
        for (const e of this.co0) e.DestroyCompatible();
        this.co0.length = 0
    }
    GetBuffItem(t, e)
    {
        if (37 === e?.CueType)
        {
            e = this.do0(t, e);
            if (e) return e
        }
        return this.mo0(t)
    }
    RecycleBuffItem(t)
    {
        t instanceof BuffItem_1.BuffItem ? this.uo0.push(t) : t instanceof QuickHackBuffItem_1.QuickHackBuffItem && this.co0.push(t)
    }
    mo0(t)
    {
        return 0 < this.uo0.length ? this.uo0.pop() : new BuffItem_1.BuffItem(t)
    }
    do0(t, e)
    {
        e = e.Parameters;
        if (0 < e.length && 0 === Number(e[0])) return this.go0(t)
    }
    go0(t)
    {
        return 0 < this.co0.length ? this.co0.pop() : new QuickHackBuffItem_1.QuickHackBuffItem(t)
    }
}
exports.BuffItemPool = BuffItemPool;
//# sourceMappingURL=BuffItemPool.js.map
