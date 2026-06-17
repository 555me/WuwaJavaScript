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
        this.Sc0 = void 0;
        this.Mc0 = void 0;
        this.vrp = new Map;
        this.Ec0 = new Map
    }
    Init(i)
    {
        super.Init(i);
        this.Sc0 = i.TargetGameplayCueIds;
        this.Mc0 = i.OnScreenTargetGameplayCueIds
    }
    RefreshTargetsHighlight(i, t)
    {
        i = this.PreProcessSelectAndOnScreenTargets(i, t);
        t = i.NewOnScreenTargetSet;
        i = i.NewLockTargetSet;
        this.Mc0 && 0 < this.Mc0.length && this.Ic0(this.Mc0, t; this.Ec0);
        this.Sc0 && 0 < this.Sc0.length && this.Ic0(this.Sc0, i; this.vrp)
    }
    Ic0(i, t, s)
    {
        var e, a;
        h = [];
        for ([e, a] of s)
            if (!t.delete(e) && (h.push(e), e?.Valid))
            {
                var r = e.Entity.GetComponent(242);
                if (r)
                    for (const c of a) r.RemoveCueByHandle(c)
            } for (const l of h) s.delete(l);
        for (const n of t)
            if (n?.Valid)
            {
                var o = n.Entity.GetComponent(242);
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
        this.Tc0(this.vrp);
        this.Tc0(this.Ec0)
    }
    Tc0(i)
    {
        for (var [t, s] of i)
            if (t?.Valid)
            {
                var e = t.Entity.GetComponent(242);
                if (e)
                    for (const a of s) e.RemoveCueByHandle(a)
            } i.clear()
    }
}
exports.QuickHackGameplayCueHighlightManager = QuickHackGameplayCueHighlightManager;
//# sourceMappingURL=QuickHackGameplayCueHighlightManager.js.map
