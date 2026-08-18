"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ResonantChainOptionLimitItemInfo = exports.ResonantChainOptionLimitInfo = exports.GachaAccumulateData = exports.GachaAccumulateGroupData = exports.GachaAccumulateRewardData = void 0;
const GiftType_1 = require("../../../Core/Define/Config/SubType/GiftType");
ConfigManager_1 = require("../../Manager/ConfigManager");
ItemDefines_1 = require("../Item/Data/ItemDefines");
RewardItemData_1 = require("../ItemReward/RewardData/RewardItemData");
class GachaAccumulateRewardData
{
    constructor()
    {
        this.Id = 0;
        this.GroupId = 0;
        this.GachaNum = 0;
        this.RewardContent = new Map;
        this.Status = 0;
        this.IsBigReward = !1;
        this.CycleCount = 0;
        this.CycleRewardedTimes = 0;
        this.IsPreView = !1
    }
    GetRewardItemList()
    {
        const i = [];
        return this.RewardContent.forEach((t, e) =>
        {
            i.push(new RewardItemData_1.RewardItemData(e, t))
        }), i
    }
    GetIfResonantGift()
    {
        for (const e of this.RewardContent)
        {
            var t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(e[0]);
            if (11 === t?.ItemType)
            {
                t = t.Parameters.get(ItemDefines_1.EItemFunctionType.ManualOpenGift) ?? 0;
                if (0 !== t)
                    if (ConfigManager_1.ConfigManager.GiftPackageConfig.GetGiftPackageConfig(t)?.Type === GiftType_1.GiftType.ResonantChainOptional) return !0
            }
        }
        return !1
    }
    GetIfCyclic()
    {
        return 0 !== this.CycleCount
    }
    GetCyclicPendingClaimCount(t, e)
    {
        return this.GetIfCyclic() && !(this.GachaNum <= 0) && !(t < e + this.GachaNum) && (t = Math.floor((t - e) / this.GachaNum); e = -1 === this.CycleCount ? Number.MAX_SAFE_INTEGER : this.CycleCount, 0 < (t = Math.min(t, e) - this.CycleRewardedTimes)) ? t : 0
    }
}
exports.GachaAccumulateRewardData = GachaAccumulateRewardData;
class GachaAccumulateGroupData
{
    constructor()
    {
        this.GroupId = 0;
        this.CurGachaNum = 0;
        this.RewardInfos = []
    }
}
exports.GachaAccumulateGroupData = GachaAccumulateGroupData;
class GachaAccumulateData
{
    constructor()
    {
        this.AccumulateId = 0;
        this.GroupData = void 0
    }
    get HasClaimable()
    {
        if (this.GroupData)
        {
            var t = this.GetCyclicBaseGachaNum();
            for (const e of this.GroupData.RewardInfos)
                if (e.GetIfCyclic())
                {
                    if (0 < e.GetCyclicPendingClaimCount(this.CurGachaNum, t)) return !0
                }
            else if (1 === e.Status) return !0
        }
        return !1
    }
    CollectAllClaimableRewardIds()
    {
        var t = [];
        if (this.GroupData)
        {
            var e = this.GetCyclicBaseGachaNum();
            for (const i of this.GroupData.RewardInfos) i.GetIfResonantGift() || (i.GetIfCyclic() ? 0 < i.GetCyclicPendingClaimCount(this.CurGachaNum, e) && t.push(i.Id) : 1 === i.Status && t.push(i.Id))
        }
        return t
    }
    get CurGachaNum()
    {
        return this.GroupData?.CurGachaNum ?? 0
    }
    GetCurrentGachaProgress()
    {
        return this.CurGachaNum / (this.GroupData?.RewardInfos[this.GroupData?.RewardInfos.length - 1]?.GachaNum ?? 0)
    }
    GetProgress()
    {
        let t = 0;
        for (const e of this.GroupData?.RewardInfos ?? []) 0 !== e.Status && t++;
        return [t;
this.GroupData?.RewardInfos.length ?? 0]
    }
    GetTipsShowReward()
    {
        var t = this.GroupData?.RewardInfos ?? [];
        for (const r of t)
            if (!r.GetIfCyclic() && 0 === r.Status) return r.GetRewardItemList()[0];
        var e = t.find(t => t.GetIfCyclic());
        i = this.CurGachaNum >= this.GetCyclicBaseGachaNum();
        return (e && (e.IsPreView || i) ? e.GetRewardItemList() : (i = t.filter(t => !t.GetIfCyclic()))[i.length - 1]?.GetRewardItemList())[0]
    }
    GetIfFinishAll()
    {
        for (const t of this.GroupData?.RewardInfos ?? [])
            if (0 === t.Status) return !1;
        return !0
    }
    GetUnTakeRewardNum()
    {
        let t = 0;
        var e = this.GetCyclicBaseGachaNum();
        for (const i of this.GroupData?.RewardInfos ?? []) i.GetIfCyclic() ? t += i.GetCyclicPendingClaimCount(this.CurGachaNum, e) : 1 === i.Status && t++;
        return t
    }
    GetIfTakeAllReward()
    {
        for (const t of this.GroupData?.RewardInfos ?? [])
            if (2 !== t.Status) return !1;
        return !0
    }
    GetNextRewardNeedGachaNum()
    {
        if (this.GroupData)
        {
            for (const r of this.GroupData.RewardInfos)
                if (!r.GetIfCyclic() && 0 === r.Status) return r.GachaNum - this.CurGachaNum;
            var t, e;
            i = this.GetCyclicBaseGachaNum();
            for (const s of this.GroupData.RewardInfos)
                if (s.GetIfCyclic() && !(s.GachaNum <= 0))
                    if (!this.IsCyclicAchievedFull(s)) return t = s.GachaNum;
            0 == (e = (this.CurGachaNum - i) % t) ? t : t - e
        }
        return 0
    }
    GetCyclicBaseGachaNum()
    {
        let t = 0;
        for (const e of this.GroupData?.RewardInfos ?? []) !e.GetIfCyclic() && e.GachaNum > t && (t = e.GachaNum);
        return t
    }
    IsCyclicExhausted(t)
    {
        return !!t.GetIfCyclic() && -1 !== t.CycleCount && t.CycleRewardedTimes >= t.CycleCount
    }
    GetCyclicAchievedTimes(t)
    {
        var e;
        return !t.GetIfCyclic() || t.GachaNum <= 0 || (e = this.GetCyclicBaseGachaNum(); this.CurGachaNum < e) ? 0 : Math.floor((this.CurGachaNum - e) / t.GachaNum)
    }
    IsCyclicAchievedFull(t)
    {
        return !(!t.GetIfCyclic() || -1 === t.CycleCount) && this.GetCyclicAchievedTimes(t) >= t.CycleCount
    }
    GetIfAllRewardAchieved()
    {
        if (!this.GroupData) return !1;
        for (const t of this.GroupData.RewardInfos)
        {
            if (t.GetIfCyclic())
            {
                if (-1 !== t.CycleCount && this.IsCyclicAchievedFull(t)) continue;
                return !1
            }
            if (0 === t.Status) return !1
        }
        return !0
    }
    GetIfTakeAllRewardIncludingCyclic()
    {
        if (!this.GroupData) return !1;
        for (const t of this.GroupData.RewardInfos)
        {
            if (t.GetIfCyclic())
            {
                if (-1 !== t.CycleCount && this.IsCyclicExhausted(t)) continue;
                return !1
            }
            if (2 !== t.Status) return !1
        }
        return !0
    }
}
exports.GachaAccumulateData = GachaAccumulateData;
class ResonantChainOptionLimitInfo
{
    constructor(t, e)
    {
        this.LimitNum = 0;
        this.ItemInfos = [];
        this.LimitNum = t;
        for (const i of e.OUs) this.ItemInfos.push(new ResonantChainOptionLimitItemInfo(i.L8n, i.m9n))
    }
}
exports.ResonantChainOptionLimitInfo = ResonantChainOptionLimitInfo;
class ResonantChainOptionLimitItemInfo
{
    constructor(t, e)
    {
        this.ItemId = 0;
        this.Count = 0;
        this.ItemId = t;
        this.Count = e
    }
}
exports.ResonantChainOptionLimitItemInfo = ResonantChainOptionLimitItemInfo;
//# sourceMappingURL=GachaAccumulateDefine.js.map
