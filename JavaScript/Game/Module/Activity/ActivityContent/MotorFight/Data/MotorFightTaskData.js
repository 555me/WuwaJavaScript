"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightTaskData = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
class MotorFightTaskData
{

    constructor(t)
    {

        this.Lo = void 0;
        this.Current = 0;
        this.Target = 0;
        this.Status = 1;
        this.RewardList = [];
        this.Lo = t;
        this.RewardList = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t.DropId)
    }
    get IsFinished()
    {

        return 2 === this.Status
    }
    get IsUnclaimed()
    {

        return 0 === this.Status
    }
    get IsDoing()
    {

        return 1 === this.Status
    }
    get Id()
    {

        return this.Lo.Id
    }
    get TaskName()
    {

        return this.Lo.TaskName
    }
}
exports.MotorFightTaskData = MotorFightTaskData;
//# sourceMappingURL=MotorFightTaskData.js.map
