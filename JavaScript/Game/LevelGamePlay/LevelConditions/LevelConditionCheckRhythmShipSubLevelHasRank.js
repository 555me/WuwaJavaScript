"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckRhythmShipSubLevelHasRank = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckRhythmShipSubLevelHasRank extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, o) {
        var n;
        return 0 !== e.LimitParams.size && ((n = Number(e.LimitParams.get("Id"))) ? ModelManager_1.ModelManager
            .RhythmShipModel.GetSubLevelHasRank(n) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                "LevelCondition", 95, "LevelConditionCheckRhythmShipSubLevelHasRank]配置错误！条件的参数不应该为空", [
                    "inConditionInfo.Id", e.Id
                ]), !1))
    }
}
exports.LevelConditionCheckRhythmShipSubLevelHasRank = LevelConditionCheckRhythmShipSubLevelHasRank;
//# sourceMappingURL=LevelConditionCheckRhythmShipSubLevelHasRank.js.map
