"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackGameplayCueHighlightManager = void 0;
const QuickHackHighlightManager_1 = require("./QuickHackHighlightManager");
class QuickHackGameplayCueHighlightManager extends QuickHackHighlightManager_1.QuickHackHighlightManager {
    constructor() {
        super(...arguments), this.rYp = void 0, this.oYp = void 0, this.vrp = new Map, this.nYp = new Map
    }
    Init(i) {
        super.Init(i), this.rYp = i.TargetGameplayCueIds, this.oYp = i.OnScreenTargetGameplayCueIds
    }
    RefreshTargetsHighlight(i, t) {
        i = this.PreProcessSelectAndOnScreenTargets(i, t), t = i.NewOnScreenTargetSet, i = i.NewLockTargetSet;
        this.oYp && 0 < this.oYp.length && this.sYp(this.oYp, t, this.nYp), this.rYp && 0 < this.rYp.length && this.sYp(this.rYp, i, this.vrp)
    }
    sYp(i, t, s) {
        var e, a, h = [];
        for ([e, a] of s)
            if (!t.delete(e) && (h.push(e), e?.Valid)) {
                var r = e.Entity.GetComponent(241);
                if (r)
                    for (const c of a) r.RemoveCueByHandle(c)
            } for (const l of h) s.delete(l);
        for (const n of t)
            if (n?.Valid) {
                var o = n.Entity.GetComponent(241);
                if (o) {
                    var f = [];
                    for (const u of i) {
                        var g = o?.AddCue(u);
                        0 < g && f.push(g)
                    }
                    0 < f.length && s.set(n, f)
                }
            }
    }
    RemoveAllHighlight() {
        this.aYp(this.vrp), this.aYp(this.nYp)
    }
    aYp(i) {
        for (var [t, s] of i)
            if (t?.Valid) {
                var e = t.Entity.GetComponent(241);
                if (e)
                    for (const a of s) e.RemoveCueByHandle(a)
            } i.clear()
    }
}
exports.QuickHackGameplayCueHighlightManager = QuickHackGameplayCueHighlightManager;
//# sourceMappingURL=QuickHackGameplayCueHighlightManager.js.map