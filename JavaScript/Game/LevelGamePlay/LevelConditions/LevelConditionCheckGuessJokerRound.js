"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckGuessJokerRound = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckGuessJokerRound extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, o) {
        var n, r, l, i;
        return 0 === e.LimitParams.size ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 95,
            "LevelConditionCheckExploreSkillFlag配置错误！条件的参数不应该为空", ["inConditionInfo.Id", e.Id]), !1) : (n =
            Number(e.LimitParams.get("Round")), r = ModelManager_1.ModelManager.GuessJokerGamePlayModel
            .RoundNumber, e = 1 === Number(e.LimitParams.get("Tutorial")), l = ModelManager_1.ModelManager
            .GuessJokerGamePlayModel.IsInFirstTutorial(), i = r === n && e === l, Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("LevelCondition", 95, "[testlevelcondition]猜鬼牌", ["roundNumber", n], [
                "currentRound", r
            ], ["isNeedTutorial", e], ["isInTutorial", l], ["result", i]), i)
    }
}
exports.LevelConditionCheckGuessJokerRound = LevelConditionCheckGuessJokerRound;
//# sourceMappingURL=LevelConditionCheckGuessJokerRound.js.map
