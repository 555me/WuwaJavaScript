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
        this.ao0 = [];
        this.ho0 = []
    }
    Clear()
    {
        for (const t of this.ao0) t.DestroyCompatible();
        this.ao0.length = 0;
        for (const e of this.ho0) e.DestroyCompatible();
        this.ho0.length = 0
    }
    GetBuffItem(t, e)
    {
        if (37 === e?.CueType)
        {
            e = this.lo0(t, e);
            if (e) return e
        }
        return this._o0(t)
    }
    RecycleBuffItem(t)
    {
        t instanceof BuffItem_1.BuffItem ? this.ao0.push(t) : t instanceof QuickHackBuffItem_1.QuickHackBuffItem && this.ho0.push(t)
    }
    _o0(t)
    {
        return 0 < this.ao0.length ? this.ao0.pop() : new BuffItem_1.BuffItem(t)
    }
    lo0(t, e)
    {
        e = e.Parameters;
        if (0 < e.length && 0 === Number(e[0])) return this.uo0(t)
    }
    uo0(t)
    {
        return 0 < this.ho0.length ? this.ho0.pop() : new QuickHackBuffItem_1.QuickHackBuffItem(t)
    }
}
exports.BuffItemPool = BuffItemPool;
//# sourceMappingURL=BuffItemPool.js.map
