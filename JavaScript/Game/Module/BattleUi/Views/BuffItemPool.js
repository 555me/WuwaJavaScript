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

        this.sQp = [];
        this.aQp = []
    }
    Clear()
    {

        for (const t of this.sQp) t.DestroyCompatible();
        this.sQp.length = 0;
        for (const e of this.aQp) e.DestroyCompatible();
        this.aQp.length = 0
    }
    GetBuffItem(t, e)
    {

        if (37 === e?.CueType)
        {

            e = this.hQp(t, e);
            if (e) return e
        }
        return this.lQp(t)
    }
    RecycleBuffItem(t)
    {

        t instanceof BuffItem_1.BuffItem ? this.sQp.push(t) : t instanceof QuickHackBuffItem_1.QuickHackBuffItem && this.aQp.push(t)
    }
    lQp(t)
    {

        return 0 < this.sQp.length ? this.sQp.pop() : new BuffItem_1.BuffItem(t)
    }
    hQp(t, e)
    {

        e = e.Parameters;
        if (0 < e.length && 0 === Number(e[0])) return this._Qp(t)
    }
    _Qp(t)
    {

        return 0 < this.aQp.length ? this.aQp.pop() : new QuickHackBuffItem_1.QuickHackBuffItem(t)
    }
}
exports.BuffItemPool = BuffItemPool;
//# sourceMappingURL=BuffItemPool.js.map
