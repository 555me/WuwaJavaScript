"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TrapDefenseRewardItemData = void 0;
const DropPackageById_1 = require("../../../../../Core/Define/ConfigQuery/DropPackageById");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../../Common/TimeUtil");
TrapDefenseDefine_1 = require("../../TrapDefenseDefine");
class TrapDefenseRewardItemData
{
    constructor()
    {
        this.Lo = void 0;
        this.Id = 0;
        this.Type = 0;
        this.Desc = "";
        this.ItemList = [];
        this.State = 0;
        this.StartTime = 0;
        this.CurProgress = 0;
        this.Target = 0
    }
    static Create(e)
    {
        var t = new TrapDefenseRewardItemData;
        return t.Lo = e;
        t.Id = e.Id, t.AU(), t
    }
    UpdateByServerData(e)
    {
        var t, i;
        e.Wm1?.s5n === this.Id && (this.State = TrapDefenseDefine_1.trapDefenseRewardServerState2ClientState[e.Wm1.H6n]; t = MathUtils_1.MathUtils.LongToNumber(e.CPs) * TimeUtil_1.TimeUtil.Millisecond; i = MathUtils_1.MathUtils.LongToNumber(e.gPs) * TimeUtil_1.TimeUtil.Millisecond, TimeUtil_1.TimeUtil.IsInTimeSpan(t, i) || (this.State = 0); this.StartTime = t; this.CurProgress = e.Wm1?.lMs ?? 0; this.Target = e.Wm1?.j6n ?? 0)
    }
    GetUnlockRemainTimeStr()
    {
        var e;
        return 0 !== this.State || (e = TimeUtil_1.TimeUtil.GetServerTime(), (e = this.StartTime - e) <= 0) ? "" : TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(e).CountDownText ?? ""
    }
    AU()
    {
        void 0 !== this.Lo && (this.Type = this.Lo.Type; this.Desc = this.Lo.Desc; this.o9u())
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
exports.TrapDefenseRewardItemData = TrapDefenseRewardItemData;
//# sourceMappingURL=TrapDefenseRewardItemData.js.map
