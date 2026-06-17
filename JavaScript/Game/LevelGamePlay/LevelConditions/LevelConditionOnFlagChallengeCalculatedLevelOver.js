"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionOnFlagChallengeCalculatedLevelOver = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionOnFlagChallengeCalculatedLevelOver extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, l) {
        var a;
        return 0 !== e.LimitParams.size && ((a = Number(e.LimitParams.get("Level"))) ? a <= ModelManager_1
            .ModelManager.FlagChallengeBattleModel.GetCalculatedLevel() : (Log_1.Log.CheckError() && Log_1
                .Log.Error("LevelCondition", 95,
                    "LevelConditionOnFlagChallengeCalculatedLevelOver配置错误！条件的参数不应该为空", [
                        "inConditionInfo.Id", e.Id
                    ]), !1))
    }
}
exports.LevelConditionOnFlagChallengeCalculatedLevelOver = LevelConditionOnFlagChallengeCalculatedLevelOver;
//# sourceMappingURL=LevelConditionOnFlagChallengeCalculatedLevelOver.js.map
