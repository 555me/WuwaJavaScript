"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseRewardData = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
TrapDefenseRewardItemData_1 = require("./TrapDefenseRewardItemData");
TrapDefenseSpecialRewardData_1 = require("./TrapDefenseSpecialRewardData");
class TrapDefenseRewardData
{

    constructor()
    {

        this.LOe = 0;
        this.RewardTypeMap = new Map;
        this.SpecialRewardData = void 0;
        this.RewardDataMap = new Map;
        this.FixedRewardDataList = [];
        this.LimitBeginTime = 0;
        this.LimitEndTime = 0;
        this.r9u = (e, t) => e.State !== t.State ? e.State < t.State ? 1 : -1 : e.Id > t.Id ? 1 : -1
    }
    static Create(e)
    {

        var t = new TrapDefenseRewardData;
        return t.LOe = e, t.AU(), t
    }
    UpdateRewardsByServerData(e)
    {

        for (const t of e) this.RewardDataMap.get(t.Wm1?.s5n ?? 0)?.UpdateByServerData(t)
    }
    SetLimitTime(e, t)
    {

        this.LimitBeginTime = MathUtils_1.MathUtils.LongToNumber(e);
        this.LimitEndTime = MathUtils_1.MathUtils.LongToNumber(t)
    }
    GetRewardListByType(e)
    {

        e = this.RewardTypeMap.get(e);
        return e?.sort(this.r9u), e ?? []
    }
    GetRewardProgressByType(e)
    {

        e = this.GetRewardListByType(e);
        let t = 0;
        for (const r of e) 1 === r.State && ++t;
        return [t, e.length]
    }
    GetLimitRewardTotalProgress()
    {

        let [t, r] = [0, 0];
        for (let e = 1; e < 5;
            ++e)
        {

            var i = e,
                [i, a] = this.GetRewardProgressByType(i);
            t += i, r += a
        }
        return r += 1, [t += 1 === this.SpecialRewardData?.State ? 1 : 0, r]
    }
    GetLimitRewardRemainTimeStr()
    {

        var e = TimeUtil_1.TimeUtil.GetServerTime();
        return TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(this.LimitEndTime * TimeUtil_1.TimeUtil.Millisecond - e).CountDownText ?? ""
    }
    IsOpenLimitReward()
    {

        var e = this.LimitBeginTime * TimeUtil_1.TimeUtil.Millisecond;
        t = this.LimitEndTime * TimeUtil_1.TimeUtil.Millisecond;
        return TimeUtil_1.TimeUtil.IsInTimeSpan(e, t)
    }
    RequestClaimRewardByType(e)
    {

        var t = [];
        for (const r of this.GetRewardListByType(e)) 3 === r.State && t.push(r.Id);
        ControllerHolder_1.ControllerHolder.TrapDefenseController.RequestTrapDefenseRewardClaim(t)
    }
    RequestFixedReward()
    {

        var e = this.FixedRewardDataList.filter(e => 3 === e.State).map(e => e.Id);
        ControllerHolder_1.ControllerHolder.TrapDefenseController.RequestTrapDefenseRewardClaim(e)
    }
    AU()
    {

        for (const i of ConfigManager_1.ConfigManager.TrapDefenseConfig?.GetRewardListByActivityId(this.LOe) ?? [])
        {

            var e = i.Type;
            t = (this.RewardTypeMap.has(e) || this.RewardTypeMap.set(e, []), TrapDefenseRewardItemData_1.TrapDefenseRewardItemData.Create(i));
            i.IsPermanent || this.RewardTypeMap.get(e)?.push(t);
            this.RewardDataMap.set(t.Id, t), i.IsPermanent && this.FixedRewardDataList.push(t)
        }
        for (const a of this.RewardTypeMap.values()) a.sort(this.r9u);
        var r = ConfigManager_1.ConfigManager.TrapDefenseConfig?.GetSpecialRewardByActivityId(this.LOe);
        r && 0 < r.length && (this.SpecialRewardData = TrapDefenseSpecialRewardData_1.TrapDefenseSpecialRewardData.Create(r[0]))
    }
    SortFixedRewardList()
    {

        this.FixedRewardDataList.sort(this.r9u)
    }
    GetFixedRewardTotalProgress()
    {

        return [this.FixedRewardDataList.filter(e => 1 === e.State).length;
this.FixedRewardDataList.length]
    }
    IsCanClaimLimitReward()
    {

        for (const e of this.RewardTypeMap.values())
            for (const t of e)
                if (3 === t.State) return !0;
        return 3 === this.SpecialRewardData?.State
    }
    IsCanClaimLimitRewardByType(e)
    {

        return this.GetRewardListByType(e).some(e => 3 === e.State)
    }
    IsCanClaimFixedReward()
    {

        return this.FixedRewardDataList.some(e => 3 === e.State)
    }
    RedDotFixedReward()
    {

        return this.IsCanClaimFixedReward()
    }
    RedDotLimitReward()
    {

        return this.IsCanClaimLimitReward()
    }
    IsAllRewardClaimed()
    {

        if (1 !== this.SpecialRewardData?.State) return !1;
        if (this.FixedRewardDataList.some(e => 1 !== e.State)) return !1;
        for (const e of this.RewardTypeMap.values())
            if (e.some(e => 1 !== e.State)) return !1;
        return !0
    }
    IsFixedRewardAllClaimed()
    {

        return this.FixedRewardDataList.every(e => 1 === e.State)
    }
}
exports.TrapDefenseRewardData = TrapDefenseRewardData;
//# sourceMappingURL=TrapDefenseRewardData.js.map
