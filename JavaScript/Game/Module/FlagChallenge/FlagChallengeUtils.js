"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeUtils = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FlagChallengeDefine_1 = require("./FlagChallengeDefine");
class FlagChallengeUtils {
    static GetDynamicRes(e, a, n) {
        a = "" + a + n, n = FlagChallengeDefine_1.flagChallengeStyleRes[e][a];
        return n || (Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "未定义的资源", ["style", e], ["key",
            a
        ]), "")
    }
    static IsInFlagChallengeDungeon() {
        return ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon
    }
    static GetStrongholdActivityId(e) {
        e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetStrongholdConfig(e);
        return ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(e.ChallengeLevelId)
            .ActivityId
    }
    static GetAreaActivityId(e) {
        e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetAreaConfig(e);
        return ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(e.LevelId)
            .ActivityId
    }
    static GetLevelActivityId(e) {
        return ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(e)
            .ActivityId
    }
    static GetBuffActivityId(e) {
        return ConfigManager_1.ConfigManager.FlagChallengeConfig.GetRoleBuffConfig(e)
            .ActivityId
    }
}
exports.FlagChallengeUtils = FlagChallengeUtils;
//# sourceMappingURL=FlagChallengeUtils.js.map
