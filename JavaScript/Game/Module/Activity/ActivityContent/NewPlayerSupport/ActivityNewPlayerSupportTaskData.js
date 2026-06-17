"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityNewPlayerSupportTaskData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
class ActivityNewPlayerSupportTaskData
{

    constructor(t)
    {

        this.Id = void 0;
        this.TaskConfig = void 0;
        this.hTc = void 0;
        this.Zqf = 0;
        this._Tc = 0;
        this.Id = t;
        this.TaskConfig = ConfigManager_1.ConfigManager.ActivityNewPlayerSupportConfig.GetTaskConfig(t)
    }
    Refresh(t)
    {

        this.hTc = t.H6n;
        this.Zqf = t.lMs;
        this._Tc = t.j6n
    }
    GetRewardList()
    {

        var t = this.TaskConfig.NormalDropId;
        return t <= 0 ? [] : ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t)
    }
    GetRewardName()
    {

        return this.TaskConfig.RewardName
    }
    GetProgressText()
    {

        return this.hTc === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning ? this.Zqf + "/" + this._Tc : this._Tc + "/" + this._Tc
    }
    SetTaskStatus(t)
    {

        this.hTc = t
    }
    GetTaskStatus()
    {

        return this.hTc
    }
    GetTaskTarget()
    {

        return this._Tc
    }
    CanReceiveReward()
    {

        return this.hTc === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish
    }
    IsTaskReceived()
    {

        return this.hTc === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken
    }
    IsTaskRunning()
    {

        return this.hTc === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning
    }
}
exports.ActivityNewPlayerSupportTaskData = ActivityNewPlayerSupportTaskData;
//# sourceMappingURL=ActivityNewPlayerSupportTaskData.js.map
