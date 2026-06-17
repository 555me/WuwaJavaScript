"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckGolemHackingId = void 0;
const ActivityControllerHolder_1 = require("../../Module/Activity/ActivityControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckGolemHackingId extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, r)
    {
        var l = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.GetActivityData();
        return !!l && Number(e.LimitParams.get("ID")) === l.GetCurrentId()
    }
}
exports.LevelConditionCheckGolemHackingId = LevelConditionCheckGolemHackingId;
//# sourceMappingURL=LevelConditionCheckGolemHacking.js.map
