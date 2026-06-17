"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotFlagChallengeBattleBuffNewlyUnlocked = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    FlagChallengeUtils_1 = require("../../../Module/FlagChallenge/FlagChallengeUtils"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotFlagChallengeBattleBuffNewlyUnlocked extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnFlagChallengeBattleBuffNewlyUnlock]
    }
    OnCheck(e) {
        var l;
        return !!FlagChallengeUtils_1.FlagChallengeUtils.IsInFlagChallengeDungeon() && !!(l = ModelManager_1
            .ModelManager.FlagChallengeBattleModel?.ActivityId) && !!(l = ModelManager_1.ModelManager
            .FlagChallengeModel?.GetFlagChallengeData(l)) && l.HasBuffNewlyUnlocked()
    }
}
exports.RedDotFlagChallengeBattleBuffNewlyUnlocked = RedDotFlagChallengeBattleBuffNewlyUnlocked;
//# sourceMappingURL=RedDotFlagChallengeBattleBuffNewlyUnlocked.js.map
