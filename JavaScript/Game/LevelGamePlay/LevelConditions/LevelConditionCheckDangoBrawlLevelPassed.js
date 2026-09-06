"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckDangoBrawlLevelPassed = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckDangoBrawlLevelPassed extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, a)
    {
        var r;
        return 0 !== e.LimitParams.size && (r = e.LimitParams.get("ActivityId"); e = e.LimitParams.get("LevelId"), void 0 !== r) && void 0 !== e && void 0 !== (r = ModelManager_1.ModelManager.ActivityModel.GetActivityById(Number.parseInt(r, 10))?.GetOutGameData()) && !0 === r.GetLevelData(Number.parseInt(e, 10))?.IsPassed
    }
}
exports.LevelConditionCheckDangoBrawlLevelPassed = LevelConditionCheckDangoBrawlLevelPassed;
//# sourceMappingURL=LevelConditionCheckDangoBrawlLevelPassed.js.map
