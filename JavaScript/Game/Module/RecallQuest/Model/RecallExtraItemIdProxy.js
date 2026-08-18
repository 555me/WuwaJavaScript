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
    SetExtraItemId(t, r)
    {
        var e = this.Xji !== t;
        this.Xji = t, e && ControllerHolder_1.ControllerHolder.RecallQuestController.SendRecallExploreSkillRouletteSet(t, r)
    }
    ApplyServerSnapshot(t)
    {
        this.Xji = t
    }
}
exports.RecallExtraItemIdProxy = RecallExtraItemIdProxy;
//# sourceMappingURL=RecallExtraItemIdProxy.js.map
