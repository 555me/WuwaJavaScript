"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallExtraItemIdProxy = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
class RecallExtraItemIdProxy
{
    constructor(t)
    {
        this.Xji = 0;
        this.Xji = t
    }
    GetExtraItemId()
    {
        return this.Xji
    }
    SetExtraItemId(t, e)
    {
        this.Xji = t, ControllerHolder_1.ControllerHolder.RecallQuestController.SendRecallExploreSkillRouletteSet(t, e)
    }
    ApplyServerSnapshot(t)
    {
        this.Xji = t
    }
}
exports.RecallExtraItemIdProxy = RecallExtraItemIdProxy;
//# sourceMappingURL=RecallExtraItemIdProxy.js.map
