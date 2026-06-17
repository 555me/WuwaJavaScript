"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FightPhotoTaskData = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
class FightPhotoTaskData
{

    constructor(t)
    {

        this.Lo = void 0;
        this.Status = 1;
        this.RewardList = [];
        this.Lo = t;
        this.RewardList = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t.RewardId)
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
    get TabType()
    {

        return this.Lo.TabId
    }
    get TaskName()
    {

        return this.Lo.Title
    }
}
exports.FightPhotoTaskData = FightPhotoTaskData;
//# sourceMappingURL=FightPhotoTaskData.js.map
