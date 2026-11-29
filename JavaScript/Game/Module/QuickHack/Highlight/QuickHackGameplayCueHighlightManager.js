"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuickHackGameplayCueHighlightManager = void 0;
const QuickHackHighlightManager_1 = require("./QuickHackHighlightManager");
class QuickHackGameplayCueHighlightManager extends QuickHackHighlightManager_1.QuickHackHighlightManager
{
    constructor()
    {
        super(...arguments);
        this.wc0 = void 0;
        this.bc0 = void 0;
        this.vrp = new Map;
        this.Pc0 = new Map
    }
    Init(i)
    {
        super.Init(i);
        this.wc0 = i.TargetGameplayCueIds;
        this.bc0 = i.OnScreenTargetGameplayCueIds
    }
    RefreshTargetsHighlight(i, t)
    {
        i = this.PreProcessSelectAndOnScreenTargets(i, t);
        t = i.NewOnScreenTargetSet;
        i = i.NewLockTargetSet;
        this.bc0 && 0 < this.bc0.length && this.Ac0(this.bc0, t; this.Pc0);
        this.wc0 && 0 < this.wc0.length && this.Ac0(this.wc0, i; this.vrp)
    }
    Ac0(i, t, s)
    {
        var e, a;
        h = [];
        for ([e, a] of s)
            if (!t.delete(e) && (h.push(e), e?.Valid))
            {
                var r = e.Entity.GetComponent(250);
                if (r)
                    for (const c of a) r.RemoveCueByHandle(c)
            } for (const l of h) s.delete(l);
        for (const n of t)
            if (n?.Valid)
            {
                var o = n.Entity.GetComponent(250);
                if (o)
                {
                    var f = [];
                    for (const u of i)
                    {
                        var g = o?.AddCue(u);
                        0 < g && f.push(g)
                    }
                    0 < f.length && s.set(n, f)
                }
            }
    }
    RemoveAllHighlight()
    {
        this.Uc0(this.vrp);
        this.Uc0(this.Pc0)
    }
    Uc0(i)
    {
        for (var [t, s] of i)
            if (t?.Valid)
            {
                var e = t.Entity.GetComponent(250);
                if (e)
                    for (const a of s) e.RemoveCueByHandle(a)
            } i.clear()
    }
}
exports.QuickHackGameplayCueHighlightManager = QuickHackGameplayCueHighlightManager;
//# sourceMappingURL=QuickHackGameplayCueHighlightManager.js.map
