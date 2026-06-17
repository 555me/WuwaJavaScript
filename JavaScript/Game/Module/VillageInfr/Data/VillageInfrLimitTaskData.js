"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.VillageInfrLimitTaskData = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../Manager/ConfigManager");
class VillageInfrLimitTaskData
{

    constructor(t)
    {

        this.ConfigId = 0;
        this.Current = 0;
        this.Target = 1;
        this.Index = 0;
        this.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning;
        this.ConfigId = t
    }
    get Lo()
    {

        return ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrActivityTaskConfig(this.ConfigId)
    }
    get TaskReward()
    {

        return this.Lo.DropId
    }
    UpdateData(t)
    {

        this.Current = t.lMs;
        this.Target = t.j6n;
        this.Status = t.H6n
    }
    CanReceive()
    {

        return this.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish
    }
}
exports.VillageInfrLimitTaskData = VillageInfrLimitTaskData;
//# sourceMappingURL=VillageInfrLimitTaskData.js.map
