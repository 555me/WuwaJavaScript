"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TrapDefenseSpecialRewardData = void 0;
const DropPackageById_1 = require("../../../../../Core/Define/ConfigQuery/DropPackageById");
TrapDefenseDefine_1 = require("../../TrapDefenseDefine");
class TrapDefenseSpecialRewardData
{
    constructor()
    {
        this.Lo = void 0;
        this.Id = 0;
        this.Desc = "";
        this.ItemList = [];
        this.CurrentProgress = 0;
        this.TotalProgress = 0;
        this.State = 2
    }
    static Create(e)
    {
        var t = new TrapDefenseSpecialRewardData;
        return t.Lo = e, t.AU(), t
    }
    UpdateByServerData(e)
    {
        this.State = TrapDefenseDefine_1.trapDefenseRewardServerState2ClientState[e.Wm1.H6n];
        this.CurrentProgress = e.Wm1.lMs;
        this.TotalProgress = e.Wm1.j6n
    }
    AU()
    {
        this.Id = this.Lo.Id;
        this.Desc = this.Lo.Desc;
        this.o9u()
    }
    o9u()
    {
        this.ItemList = [];
        var e, t;
        i = DropPackageById_1.configDropPackageById.GetConfig(this.Lo.RewardId);
        if (i)
            for ([e, t] of i.DropPreview) this.ItemList.push([
            {
                ItemId: e,
                IncId: 0
            }, t])
    }
}
exports.TrapDefenseSpecialRewardData = TrapDefenseSpecialRewardData;
//# sourceMappingURL=TrapDefenseSpecialRewardData.js.map
