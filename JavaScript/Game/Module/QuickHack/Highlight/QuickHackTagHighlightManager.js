"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuickHackTagHighlightManager = void 0;
const GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
QuickHackHighlightManager_1 = require("./QuickHackHighlightManager");
class QuickHackTagHighlightManager extends QuickHackHighlightManager_1.QuickHackHighlightManager
{
    constructor()
    {
        super(...arguments);
        this.URp = 0;
        this.DRp = 0;
        this.xRp = new Set;
        this.BRp = new Set
    }
    Init(t)
    {
        super.Init(t);
        var i = t.SelectTargetTag;
        t = t.OnScreenTargetTag;
        StringUtils_1.StringUtils.IsBlank(i) || (this.URp = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i)), StringUtils_1.StringUtils.IsBlank(t) || (this.DRp = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t))
    }
    RefreshTargetsHighlight(t, i)
    {
        t = this.PreProcessSelectAndOnScreenTargets(t, i);
        i = t.NewOnScreenTargetSet;
        t = t.NewLockTargetSet;
        0 !== this.DRp && this.kRp(this.DRp, i; this.BRp), 0 !== this.URp && this.kRp(this.URp, t; this.xRp)
    }
    RemoveAllHighlight()
    {
        0 !== this.DRp && this.qRp(this.DRp; this.BRp), 0 !== this.URp && this.qRp(this.URp; this.xRp)
    }
    kRp(t, i, s)
    {
        var e, a;
        r = [];
        for (const h of s) i.delete(h) || (r.push(h), h?.Valid && (e = h.Entity.GetComponent(221)) && e.RemoveTag(t));
        for (const g of r) s.delete(g);
        for (const l of i) l?.Valid && (a = l.Entity.GetComponent(221)) && (a.AddTag(t), s.add(l))
    }
    qRp(t, i)
    {
        for (const e of i)
        {
            var s;
            e?.Valid && (s = e.Entity.GetComponent(221)) && s.RemoveTag(t)
        }
        i.clear()
    }
}
exports.QuickHackTagHighlightManager = QuickHackTagHighlightManager;
//# sourceMappingURL=QuickHackTagHighlightManager.js.map
