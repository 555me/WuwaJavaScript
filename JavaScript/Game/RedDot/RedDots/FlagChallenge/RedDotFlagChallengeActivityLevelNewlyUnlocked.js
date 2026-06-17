"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotFlagChallengeActivityLevelNewlyUnlocked = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotFlagChallengeActivityLevelNewlyUnlocked extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnFlagChallengeLevelNewlyUnlock]
    }
    OnCheck(e) {
        var n, e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(e);
        return !!e && !!(n = ModelManager_1.ModelManager.FlagChallengeModel?.GetFlagChallengeData(e
            .ActivityId)) && n.IsLevelNewlyUnlocked(e.Id)
    }
}
exports.RedDotFlagChallengeActivityLevelNewlyUnlocked = RedDotFlagChallengeActivityLevelNewlyUnlocked;
//# sourceMappingURL=RedDotFlagChallengeActivityLevelNewlyUnlocked.js.map
