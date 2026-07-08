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
        this.RLp = new Set;
        this.LLp = new Set
    }
    RefreshTargetsHighlight(e, t)
    {
        for (const i of e) this.bLp(i);
        for (const s of t) this.bLp(s)
    }
    RemoveAllHighlight()
    {
        for (const e of this.LLp) e?.Entity?.GetComponent(372)?.StopGuideLine();
        this.LLp.clear();
        this.RLp.clear()
    }
    bLp(e)
    {
        var t = e.Id;
        this.RLp.has(t) || (this.RLp.add(t), (t = e?.Entity?.GetComponent(372)) && t.ShowGuideLine() && this.LLp.add(e))
    }
}
exports.QuickHackSceneItemHighlightManager = QuickHackSceneItemHighlightManager;
//# sourceMappingURL=QuickHackSceneItemHighlightManager.js.map
