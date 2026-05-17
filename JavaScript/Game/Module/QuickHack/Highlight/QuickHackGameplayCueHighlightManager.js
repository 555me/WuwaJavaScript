"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackGameplayCueHighlightManager = void 0;
const QuickHackHighlightManager_1 = require("./QuickHackHighlightManager");
class QuickHackGameplayCueHighlightManager extends QuickHackHighlightManager_1.QuickHackHighlightManager {
    constructor() {
        super(...arguments), this.Vre = void 0, this.vrp = new Map
    }
    Init(i) {
        this.Vre = i.TargetGameplayCueIds
    }
    RefreshTargetsHighlight(i, t) {
        if (this.Vre && !(this.Vre.length <= 0)) {
            var e, s, a = new Set(i),
                r = [];
            for ([e, s] of this.vrp)
                if (a.has(e)) a.delete(e);
                else if (r.push(e), e?.Valid) {
                var o = e.Entity.GetComponent(241);
                if (o)
                    for (const g of s) o.RemoveCueByHandle(g)
            }
            for (const n of r) this.vrp.delete(n);
            for (const l of a)
                if (l?.Valid) {
                    var h = l.Entity.GetComponent(241);
                    if (h) {
                        var f = [];
                        for (const u of this.Vre) {
                            var c = h?.AddCue(u);
                            0 < c && f.push(c)
                        }
                        0 < f.length && this.vrp.set(l, f)
                    }
                }
        }
    }
    RemoveAllHighlight() {
        for (var [i, t] of this.vrp)
            if (i?.Valid) {
                var e = i.Entity.GetComponent(241);
                if (e)
                    for (const s of t) e.RemoveCueByHandle(s)
            } this.vrp.clear()
    }
}
exports.QuickHackGameplayCueHighlightManager = QuickHackGameplayCueHighlightManager;
//# sourceMappingURL=QuickHackGameplayCueHighlightManager.js.map