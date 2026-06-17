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
        this.xIp = 0;
        this.BIp = 0;
        this.kIp = new Set;
        this.qIp = new Set
    }
    Init(t)
    {

        super.Init(t);
        var i = t.SelectTargetTag;
        t = t.OnScreenTargetTag;
        StringUtils_1.StringUtils.IsBlank(i) || (this.xIp = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i)), StringUtils_1.StringUtils.IsBlank(t) || (this.BIp = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t))
    }
    RefreshTargetsHighlight(t, i)
    {

        t = this.PreProcessSelectAndOnScreenTargets(t, i);
        i = t.NewOnScreenTargetSet;
        t = t.NewLockTargetSet;
        0 !== this.BIp && this.GIp(this.BIp, i; this.qIp), 0 !== this.xIp && this.GIp(this.xIp, t; this.kIp)
    }
    RemoveAllHighlight()
    {

        0 !== this.BIp && this.OIp(this.BIp; this.qIp), 0 !== this.xIp && this.OIp(this.xIp; this.kIp)
    }
    GIp(t, i, s)
    {

        var e, a;
        r = [];
        for (const h of s) i.delete(h) || (r.push(h), h?.Valid && (e = h.Entity.GetComponent(220)) && e.RemoveTag(t));
        for (const g of r) s.delete(g);
        for (const l of i) l?.Valid && (a = l.Entity.GetComponent(220)) && (a.AddTag(t), s.add(l))
    }
    OIp(t, i)
    {

        for (const e of i)
        {

            var s;
            e?.Valid && (s = e.Entity.GetComponent(220)) && s.RemoveTag(t)
        }
        i.clear()
    }
}
exports.QuickHackTagHighlightManager = QuickHackTagHighlightManager;
//# sourceMappingURL=QuickHackTagHighlightManager.js.map
