"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotFlagChallengeActivityBuffItemNewlyUnlocked = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    FlagChallengeUtils_1 = require("../../../Module/FlagChallenge/FlagChallengeUtils"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotFlagChallengeActivityBuffItemNewlyUnlocked extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnFlagChallengeBuffNewlyUnlockHintChanged]
    }
    OnCheck(e) {
        var l;
        return !!e && (l = FlagChallengeUtils_1.FlagChallengeUtils.GetBuffActivityId(e), !!(l = ModelManager_1
            .ModelManager.FlagChallengeModel?.GetFlagChallengeData(l))) && l.IsBuffNewlyUnlocked(e)
    }
}
exports.RedDotFlagChallengeActivityBuffItemNewlyUnlocked = RedDotFlagChallengeActivityBuffItemNewlyUnlocked;
//# sourceMappingURL=RedDotFlagChallengeActivityBuffItemNewlyUnlocked.js.map
