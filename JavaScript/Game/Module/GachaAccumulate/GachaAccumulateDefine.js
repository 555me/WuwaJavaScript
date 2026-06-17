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
        this.Status = 0
    }
    GetRewardItemList()
    {

        const r = [];
        return this.RewardContent.forEach((t, e) =>
        {

            r.push(new RewardItemData_1.RewardItemData(e, t))
        }), r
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
    GetNextRewardNeedGachaNum()
    {

        for (const t of this.RewardInfos)
            if (0 === t.Status) return t.GachaNum - this.CurGachaNum;
        return 0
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

        return !!this.GroupData && this.GroupData.RewardInfos.some(t => 1 === t.Status)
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

        for (const t of this.GroupData?.RewardInfos ?? [])
            if (0 === t.Status) return t.GetRewardItemList()[0];
        return this.GroupData?.RewardInfos[this.GroupData?.RewardInfos.length - 1]?.GetRewardItemList()[0]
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
        for (const e of this.GroupData?.RewardInfos ?? []) 1 === e.Status && t++;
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

        return this.GroupData?.GetNextRewardNeedGachaNum() ?? 0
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
        for (const r of e.OUs) this.ItemInfos.push(new ResonantChainOptionLimitItemInfo(r.L8n, r.m9n))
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
