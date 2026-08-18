"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckRoverlikeInstPassed = void 0;
const ActivityControllerHolder_1 = require("../../Module/Activity/ActivityControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckRoverlikeInstPassed extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, r)
    {
        var t;
        s = e.LimitParams?.get("InstId");
        return !!s && !!(e = e.LimitParams?.get("Passed")) && !!(t = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.LevelSelectData) && (e = 1 === parseInt(e), t.IsPassed(parseInt(s)) === e)
    }
}
exports.LevelConditionCheckRoverlikeInstPassed = LevelConditionCheckRoverlikeInstPassed;
//# sourceMappingURL=LevelConditionCheckRoverlikeInstPassed.js.map
