"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallExtraItemIdProxy = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
class RecallExtraItemIdProxy
{
    constructor()
    {
        this.Xji = 0
    }
    GetExtraItemId()
    {
        return this.Xji
    }
    GetExtraItemIdReplaceOverride()
    {
        return this.Xji
    }
    SetExtraItemId(e, r)
    {
        var t = this.Xji !== e;
        this.Xji = e, t && ControllerHolder_1.ControllerHolder.RecallQuestController.SendRecallExploreSkillRouletteSet(e, r)
    }
    ApplyServerSnapshot(e)
    {
        this.Xji = e, ControllerHolder_1.ControllerHolder.RouletteController.TrySetExtraItemIdForReplace(e)
    }
}
exports.RecallExtraItemIdProxy = RecallExtraItemIdProxy;
//# sourceMappingURL=RecallExtraItemIdProxy.js.map
