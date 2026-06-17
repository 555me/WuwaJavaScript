"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackHighlightManager = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
class QuickHackHighlightManager
{

    constructor()
    {

        this.bJp = !1
    }
    Init(e)
    {

        this.bJp = e.UseTargetHighlightCondition
    }
    Clear()
    {

        this.RemoveAllHighlight()
    }
    PreProcessSelectAndOnScreenTargets(e, r)
    {

        var t = new Set(r);
        a = new Set(e);
        n = ModelManager_1.ModelManager.QuickHackModel.CurrentSelectSkill;
        for (const s of a) this.bJp && n && !n.CheckTargetExtraConditions(s) ? (a.delete(s), t.add(s)) : t.delete(s);
        return {

            NewOnScreenTargetSet: t,
            NewLockTargetSet: a
        }
    }
}
exports.QuickHackHighlightManager = QuickHackHighlightManager;
//# sourceMappingURL=QuickHackHighlightManager.js.map
