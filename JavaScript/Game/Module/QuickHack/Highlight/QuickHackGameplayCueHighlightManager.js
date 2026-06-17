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
        this.IJp = void 0;
        this.TJp = void 0;
        this.vrp = new Map;
        this.RJp = new Map
    }
    Init(i)
    {

        super.Init(i);
        this.IJp = i.TargetGameplayCueIds;
        this.TJp = i.OnScreenTargetGameplayCueIds
    }
    RefreshTargetsHighlight(i, t)
    {

        i = this.PreProcessSelectAndOnScreenTargets(i, t);
        t = i.NewOnScreenTargetSet;
        i = i.NewLockTargetSet;
        this.TJp && 0 < this.TJp.length && this.LJp(this.TJp, t; this.RJp);
        this.IJp && 0 < this.IJp.length && this.LJp(this.IJp, i; this.vrp)
    }
    LJp(i, t, s)
    {

        var e, a;
        h = [];
        for ([e, a] of s)
            if (!t.delete(e) && (h.push(e), e?.Valid))
            {

                var r = e.Entity.GetComponent(241);
                if (r)
                    for (const c of a) r.RemoveCueByHandle(c)
            } for (const l of h) s.delete(l);
        for (const n of t)
            if (n?.Valid)
            {

                var o = n.Entity.GetComponent(241);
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

        this.wJp(this.vrp);
        this.wJp(this.RJp)
    }
    wJp(i)
    {

        for (var [t, s] of i)
            if (t?.Valid)
            {

                var e = t.Entity.GetComponent(241);
                if (e)
                    for (const a of s) e.RemoveCueByHandle(a)
            } i.clear()
    }
}
exports.QuickHackGameplayCueHighlightManager = QuickHackGameplayCueHighlightManager;
//# sourceMappingURL=QuickHackGameplayCueHighlightManager.js.map
