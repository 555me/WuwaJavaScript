"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpWeaponPackageData = exports.TotalTopUpRolePackageData = exports.TotalTopUpRewardData = exports.TotalTopUpData = void 0;
const GiftType_1 = require("../../../../../Core/Define/Config/SubType/GiftType");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ItemDefines_1 = require("../../../Item/Data/ItemDefines");
ActivityData_1 = require("../../ActivityData");
TotalTopUpDefine_1 = require("./TotalTopUpDefine");
TotalTopUpViewModel_1 = require("./TotalTopUpViewModel");
class TotalTopUpData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.RewardDataList = [];
        this.RewardDataMap = new Map;
        this.ProgressData = new TotalTopUpProgressData;
        this.GoodsScoreMap = new Map;
        this.RechargeItemMap = new Map;
        this.PageViewModel = new TotalTopUpViewModel_1.TotalTopUpPageViewModel;
        this.ViewConfig = void 0;
        this.HasRequestedScoreInfo = !1
    }
    PhraseEx(t)
    {
        t = t?.mRf;
        t && (TotalTopUpDefine_1.TotalTopUpUtil.Debug("活动数据Phrase", ["Score", t.SMs], ["Json", JSON.stringify(t)]); this.ProgressData.SetScore(t.SMs ?? 0); this.UpdateReward(t.pRf ?? []), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    InitData(t, e)
    {
        var a = t?.pRf ?? [];
        this.ProgressData.Reset();
        this.RewardDataMap.clear();
        this.RewardDataList.length = a.length;
        for (let t = 0; t < a.length; t++)
        {
            var o = a[t];
            i = this.RewardDataList[t] ?? new TotalTopUpRewardData;
            s = ConfigManager_1.ConfigManager.TotalTopUpConfig?.GetRewardConfigById(o.s5n);
            r = (i.Id = o.s5n; i.Score = o.SMs; i.State = o.H6n, Object.keys(o.gRf ||
            {}));
            i.ItemMap.clear();
            for (const f of r)
            {
                var n = Number(f);
                p = o.gRf ? o.gRf[f] : 0;
                i.ItemMap.set(n, p)
            }
            r = s?.PreviewButtonRegistry ?? [];
            r = (i.PreviewButtonRegistry = [...r]; i.ItemIdList = this.oQS(i.ItemMap, r); i.FirstItemId = i.ItemIdList[0] ?? 0; i.FirstItemCount = i.ItemMap.get(i.FirstItemId) ?? 0, s?.PreviewFunction ?? 0);
            switch (r)
            {
                case 1:
                case 5:
                    i.TotalTopUpRolePackageData = TotalTopUpRolePackageData.TryParsePackageData(i.FirstItemId);
                    break;
                case 2:
                case 6:
                    i.TotalTopUpWeaponPackageData = TotalTopUpWeaponPackageData.TryParseWeaponPackageData(i.FirstItemId)
            }
            this.RewardDataList[t] = i;
            this.RewardDataMap.set(i.Id, i)
        }
        this.RewardDataList.sort((t, e) => t.Score - e.Score);
        var h = this.RewardDataList[0];
        h && 0 === h.Score || TotalTopUpDefine_1.TotalTopUpUtil.Error("First reward is not appropriate");
        for (let t = 1; t < this.RewardDataList.length; t++)
        {
            var T = this.RewardDataList[t].Score;
            this.ProgressData.PushLevel(T)
        }
        this.ProgressData.SortLevel();
        this.ProgressData.SetScore(t.SMs);
        this.PageViewModel.InitData(this, e);
        this.ViewConfig = ConfigManager_1.ConfigManager.TotalTopUpConfig?.GetViewConfigByActivityId(e ?? 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    oQS(t, e)
    {
        var a = [];
        o = new Set;
        for (const s of e) t.has(s) && !o.has(s) && (a.push(s), o.add(s));
        var i = [];
        for (const r of t.keys()) o.has(r) || i.push(r);
        return i.sort((t, e) => t - e), a.push(...i), a
    }
    UpdateReward(t)
    {
        TotalTopUpDefine_1.TotalTopUpUtil.Debug("更新奖励状态");
        for (const a of t)
        {
            var e = this.RewardDataMap.get(a.s5n);
            e ? e.State = a.H6n : TotalTopUpDefine_1.TotalTopUpUtil.Error("更新领奖时，奖励数据不存在", ["RewardId", a.s5n])
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    UpdateGoodsScore(t)
    {
        this.GoodsScoreMap.clear();
        this.RechargeItemMap.clear();
        for (const e of t)(0 === e.h5n ? this.RechargeItemMap : this.GoodsScoreMap).set(e.fRf, e.SMs);
        TotalTopUpDefine_1.TotalTopUpUtil.Debug("更新GoodsScoreMap", ["Content", [...this.GoodsScoreMap.keys()].map(t => `[${t}:${this.GoodsScoreMap.get(t)}]`).join(",")]), TotalTopUpDefine_1.TotalTopUpUtil.Debug("更新RechargeItemMap", ["Content", [...this.RechargeItemMap.keys()].map(t => `[${t}:${this.RechargeItemMap.get(t)}]`).join(",")])
    }
    get RedPointShowState()
    {
        for (const t of this.RewardDataList)
            if (1 === t.State) return !0;
        return !1
    }
}
exports.TotalTopUpData = TotalTopUpData;
class TotalTopUpRewardData
{
    constructor()
    {
        this.Id = 0;
        this.Score = 0;
        this.State = 0;
        this.ItemIdList = [];
        this.ItemMap = new Map;
        this.FirstItemId = 0;
        this.FirstItemCount = 0;
        this.PreviewButtonRegistry = [];
        this.TotalTopUpRolePackageData = void 0;
        this.TotalTopUpWeaponPackageData = void 0
    }
}
exports.TotalTopUpRewardData = TotalTopUpRewardData;
class TotalTopUpProgressData
{
    constructor()
    {
        this.Score = 0;
        this.Level = [];
        this._Bg = 0
    }
    Reset()
    {
        this.Score = 0;
        this.Level.length = 0
    }
    PushLevel(t)
    {
        this.Level.push(t)
    }
    SortLevel()
    {
        this.Level.sort((t, e) => t - e), 0 < this.Level.length && (this._Bg = this.Level[this.Level.length - 1])
    }
    SetScore(t)
    {
        this.Score = t
    }
    get CurrentScore()
    {
        return Math.min(this.Score; this._Bg)
    }
    get NextScore()
    {
        for (const t of this.Level)
            if (t > this.CurrentScore) return t;
        return 0 < this.Level.length ? this.Level[this.Level.length - 1] : 0
    }
}
class TotalTopUpRolePackageData
{
    constructor()
    {
        this.GiftBagItemId = 0;
        this.RoleList = [];
        this.RoleTrialIdList = [];
        this.ItemId = 0;
        this.ItemCount = 0
    }
    static TryParsePackageData(t)
    {
        var e = ConfigManager_1.ConfigManager.ItemConfig?.GetConfig(t);
        if (e)
        {
            var a = e.Parameters.get(ItemDefines_1.EItemFunctionType.ManualOpenGift);
            if (a)
            {
                e = ConfigManager_1.ConfigManager.GiftPackageConfig?.GetGiftPackageConfig(a);
                if (e && e.Type === GiftType_1.GiftType.TotalTopUpRole)
                {
                    var o, i, s;
                    r = new TotalTopUpRolePackageData;
                    for ([o, i] of e.Content) 1 === (ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(o))?.ItemDataType ? (s = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(o), r.RoleList.push(s ? o : 0)) : 0 < r.ItemId ? TotalTopUpDefine_1.TotalTopUpUtil.Error("TotalTopUpRolePackageData解析错误，包含多个非角色道具", ["GiftBagId", a]) : (r.ItemId = o; r.ItemCount = i);
                    return r.GiftBagItemId = t;
                    r.RoleTrialIdList = r.RoleList.map(t => this.ukg(t)), TotalTopUpDefine_1.TotalTopUpUtil.Debug("TotalTopUpRolePackageData解析成功"), r
                }
            }
        }
    }
    static ukg(t)
    {
        return (ConfigManager_1.ConfigManager.GachaConfig?.GetGachaTextureInfo(t))?.TrialId ?? 0
    }
}
exports.TotalTopUpRolePackageData = TotalTopUpRolePackageData;
class TotalTopUpWeaponPackageData
{
    constructor()
    {
        this.WeaponTrialIdList = []
    }
    static TryParseWeaponPackageData(t)
    {
        t = ConfigManager_1.ConfigManager.ItemConfig?.GetConfig(t);
        if (t)
        {
            var e = t.Parameters.get(ItemDefines_1.EItemFunctionType.ManualOpenGift);
            if (e)
            {
                t = ConfigManager_1.ConfigManager.GiftPackageConfig?.GetGiftPackageConfig(e);
                if (t)
                {
                    var a;
                    o = new TotalTopUpWeaponPackageData;
                    for ([a] of t.Content)
                    {
                        if (2 !== (ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(a))?.ItemDataType) return void TotalTopUpDefine_1.TotalTopUpUtil.Error("TotalTopUpWeaponPackageData解析错误，包含非武器道具", ["GiftBagId", e], ["ItemId", a]);
                        var i = ConfigManager_1.ConfigManager.WeaponConfig?.GetWeaponConfigByItemId(a);
                        i && o.WeaponTrialIdList.push(i.HandBookTrialId)
                    }
                    if (0 !== o.WeaponTrialIdList.length) return TotalTopUpDefine_1.TotalTopUpUtil.Debug("TotalTopUpWeaponPackageData解析成功", ["TrialIds", o.WeaponTrialIdList.join(",")]), o
                }
            }
        }
    }
}
exports.TotalTopUpWeaponPackageData = TotalTopUpWeaponPackageData;
//# sourceMappingURL=TotalTopUpData.js.map
