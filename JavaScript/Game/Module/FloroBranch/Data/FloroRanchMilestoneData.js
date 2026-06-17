"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchMilestoneData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
class FloroRanchMilestoneData
{

    constructor(e)
    {

        this.Lo = void 0;
        this.VEu = !1;
        this.VAu = !1;
        this.RewardList = [];
        this.Lo = e;
        this.RewardList = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.DropId)
    }
    set IsReceive(e)
    {

        this.VEu = e
    }
    get IsReceive()
    {

        return this.VEu
    }
    set IsFinished(e)
    {

        this.VAu = e
    }
    get IsFinished()
    {

        return this.VAu
    }
    get IsReceivable()
    {

        return this.VAu && !this.VEu
    }
    get Id()
    {

        return this.Lo.Id
    }
    get Goal()
    {

        return this.Lo.NeedNum
    }
}
exports.FloroRanchMilestoneData = FloroRanchMilestoneData;
//# sourceMappingURL=FloroRanchMilestoneData.js.map
