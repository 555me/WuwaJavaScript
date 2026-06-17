"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckEncircleCurrentChallengeId = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EncirclePlayLevelController_1 = require(
        "../../Module/Activity/ActivityContent/Encircle/EncirclePlayLevelController"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckEncircleCurrentChallengeId extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, l) {
        return 0 === e.LimitParams.size ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 95,
                "LevelConditionCheckEncircleCurrentChallengeId配置错误！条件的参数不应该为空", ["inConditionInfo.Id", e.Id]
                ), !1) : !!(e = Number(e.LimitParams.get("ChallengeId"))) && EncirclePlayLevelController_1
            .EncirclePlayLevelController.GetInstance()
            .GetCurrentChallengeId() === e
    }
}
exports.LevelConditionCheckEncircleCurrentChallengeId = LevelConditionCheckEncircleCurrentChallengeId;
//# sourceMappingURL=LevelConditionCheckEncircleCurrentChallengeId.js.map
