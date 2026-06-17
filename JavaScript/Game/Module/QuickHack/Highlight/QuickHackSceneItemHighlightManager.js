"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackSceneItemHighlightManager = void 0;
const QuickHackHighlightManager_1 = require("./QuickHackHighlightManager");
class QuickHackSceneItemHighlightManager extends QuickHackHighlightManager_1.QuickHackHighlightManager
{

    constructor()
    {

        super(...arguments);
        this.fTp = new Set;
        this.CTp = new Set
    }
    RefreshTargetsHighlight(e, t)
    {

        for (const i of e) this.pTp(i);
        for (const s of t) this.pTp(s)
    }
    RemoveAllHighlight()
    {

        for (const e of this.CTp) e?.Entity?.GetComponent(366)?.StopGuideLine();
        this.CTp.clear();
        this.fTp.clear()
    }
    pTp(e)
    {

        var t = e.Id;
        this.fTp.has(t) || (this.fTp.add(t), (t = e?.Entity?.GetComponent(366)) && t.ShowGuideLine() && this.CTp.add(e))
    }
}
exports.QuickHackSceneItemHighlightManager = QuickHackSceneItemHighlightManager;
//# sourceMappingURL=QuickHackSceneItemHighlightManager.js.map
