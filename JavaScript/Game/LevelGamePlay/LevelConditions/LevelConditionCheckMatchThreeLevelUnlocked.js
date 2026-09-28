"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckMatchThreeLevelUnlocked = void 0;
const ActivityControllerHolder_1 = require("../../Module/Activity/ActivityControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckMatchThreeLevelUnlocked extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, l)
    {
        var r;
        return 0 !== e.LimitParams.size && void 0 !== (e = e.LimitParams.get("LevelId")) && void 0 !== (r = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData()) && (e = Number.parseInt(e, 10), r.CheckPreChallengeComplete(e)) && r.CheckChallengeIsOpen(e)
    }
}
exports.LevelConditionCheckMatchThreeLevelUnlocked = LevelConditionCheckMatchThreeLevelUnlocked;
//# sourceMappingURL=LevelConditionCheckMatchThreeLevelUnlocked.js.map
