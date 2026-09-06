"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckDangoBrawlLevelRound = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckDangoBrawlLevelRound extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, r)
    {
        var o, a;
        return 0 !== e.LimitParams.size && (a = e.LimitParams.get("ActivityId"); o = e.LimitParams.get("LevelId"); e = e.LimitParams.get("RoundNum"), void 0 !== a) && void 0 !== o && void 0 !== e && void 0 !== (a = ModelManager_1.ModelManager.ActivityModel.GetActivityById(Number.parseInt(a, 10))?.InstBase) && a.e8n === Number.parseInt(o, 10) && a.Zg1 === Number.parseInt(e, 10)
    }
}
exports.LevelConditionCheckDangoBrawlLevelRound = LevelConditionCheckDangoBrawlLevelRound;
//# sourceMappingURL=LevelConditionCheckDangoBrawlLevelRound.js.map
