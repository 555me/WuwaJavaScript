"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotFlagChallengeActivityReward = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotFlagChallengeActivityReward extends RedDotBase_1.RedDotBase
{

    OnGetEvents()
    {

        return [EventDefine_1.EEventName.OnFlagChallengeTaskUpdate]
    }
    OnCheck(e)
    {

        e = ModelManager_1.ModelManager.FlagChallengeModel?.GetFlagChallengeData(e);
        return !!e && e.HasCanReceiveTask()
    }
}
exports.RedDotFlagChallengeActivityReward = RedDotFlagChallengeActivityReward;
//# sourceMappingURL=RedDotFlagChallengeActivityReward.js.map
