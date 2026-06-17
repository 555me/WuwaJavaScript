"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityRoleSkinRewardData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ActivityData_1 = require("../../ActivityData");
ActivityRoleSkinRewardController_1 = require("./ActivityRoleSkinRewardController");
class ActivityRoleSkinRewardData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.b1g = new Map
    }
    PhraseEx(t)
    {

        for (const e of t.Qag?.W0c) this.b1g.set(e.v9n, e.Y4n)
    }
    UpdateSkinRewardState(t, e)
    {

        this.b1g.set(t, e)
    }
    GetSkinRewardState(t)
    {

        return this.b1g.get(t)
    }
    CheckTransitionCondition(t)
    {

        return this.b1g.get(t) === Protocol_1.Aki.Protocol.Xag.Proto_InitState
    }
    CheckRewarded(t)
    {

        return this.b1g.get(t) === Protocol_1.Aki.Protocol.Xag.Proto_TaskRewarded
    }
    GetExDataFinishShowState()
    {

        var t = ActivityRoleSkinRewardController_1.ActivityRoleSkinRewardController.ActivityId;
        t = ConfigManager_1.ConfigManager.ActivityRoleSkinRewardConfig.GetActivityConfig(t);
        return this.b1g.get(t.Id) === Protocol_1.Aki.Protocol.Xag.Proto_TaskRewarded
    }
    GetExDataRedPointShowState()
    {

        var t = ActivityRoleSkinRewardController_1.ActivityRoleSkinRewardController.ActivityId;
        t = ConfigManager_1.ConfigManager.ActivityRoleSkinRewardConfig.GetActivityConfig(t);
        return this.b1g.get(t.Id) === Protocol_1.Aki.Protocol.Xag.Proto_TaskComplete
    }
}
exports.ActivityRoleSkinRewardData = ActivityRoleSkinRewardData;
//# sourceMappingURL=ActivityRoleSkinRewardData.js.map
