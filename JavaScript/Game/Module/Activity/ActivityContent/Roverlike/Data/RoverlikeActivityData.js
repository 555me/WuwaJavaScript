"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeActivityData = void 0;
const EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
ActivityData_1 = require("../../../ActivityData");
RoverlikeLevelSelectData_1 = require("./RoverlikeLevelSelectData");
RoverlikeQuestData_1 = require("./RoverlikeQuestData");
RoverlikeTalentTreeData_1 = require("./RoverlikeTalentTreeData");
class RoverlikeActivityData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.wQv = new Set;
        this.uMy = new Set;
        this.LQv = new Set;
        this.cMy = 0;
        this.hay = new Set;
        this.lDy = new Set;
        this.S$v = void 0;
        this.lRv = void 0;
        this._Rv = void 0;
        this.x2y = !1;
        this.B2y = !1;
        this.k2y = new Set;
        this.G2y = !1;
        this.q2y = new Set;
        this.uay = void 0
    }
    PhraseEx(e)
    {
        var t;
        e = e.cmv;
        e && (this.S$v = e.cvv; this.wQv = new Set(e.IQv ?? []); this.LQv = new Set(e.sgv ?? []); this.uMy = new Set(e.igv ?? []); this.SetEquippedLoot(e.wSy ?? 0); this.hay = new Set(e.rgv ?? []); this.lDy = new Set(e.ngv ?? []); t = this.GetParamConfig(); this.lRv ??= new RoverlikeTalentTreeData_1.RoverlikeTalentTreeData; this.lRv.PhraseEx(this.Id, t.TalentPointItemId, e); this._Rv ??= new RoverlikeLevelSelectData_1.RoverlikeLevelSelectData; this._Rv.PhraseEx(this.Id, e); this.dMy(); this.uay ??= new RoverlikeQuestData_1.RoverlikeQuestData; this.uay.PhraseEx(this.Id, e), 0 < t.TalentPointItemId && ModelManager_1.ModelManager.RoverlikeModel?.UpdateCurrencyByItemId(t.TalentPointItemId, e.eHv), 0 < t.TokenItemId && ModelManager_1.ModelManager.RoverlikeModel?.UpdateCurrencyByItemId(t.TokenItemId, e.Z9v); this.RefreshNewLevelUnlockRedDot(); this.RefreshNewBlessUnlockRedDot(); this.RefreshNewLootUnlockRedDot())
    }
    dMy()
    {
        var e = this._Rv;
        e && (e.SelectedLootId = this.cMy)
    }
    GetExDataFinishShowState()
    {
        return this.QuestData.IsAllTaken() && this.IsAllShopGoodsBought()
    }
    IsAllShopGoodsBought()
    {
        var e = this.GetParamConfig();
        t = e.ShopId;
        s = e.TokenItemId;
        if (!t || !s) return !1;
        e = ModelManager_1.ModelManager.PayShopModel;
        if (!e) return !1;
        let i = !1;
        for (const o of e.GetPayShopGoodsByTabType(t))
        {
            var r = o.GetGoodsData();
            if (r && (r.Price.Id === s && !(r.BuyLimit <= 0 || (i = !0, o.IsSoldOut())))) return !1
        }
        return i
    }
    GetExDataRedPointShowState()
    {
        return this.QuestData.HasRedDot() || this.HasShopRedDot() || this.HasNewLevelUnlockRedDot()
    }
    HasShopRedDot()
    {
        var e = this.GetParamConfig();
        t = e.ShopId;
        s = e.TokenItemId;
        if (t && s)
        {
            var i = ModelManager_1.ModelManager.PayShopModel;
            if (i)
            {
                var r = e.ShopRedDotPrice;
                for (const n of i.GetPayShopGoodsByTabType(t))
                {
                    var o = n.GetGoodsData();
                    if (o && (o.Price.Id === s && !n.IsSoldOut() && !n.IsLocked() && n.IfCanBuy() && o.GetNowPrice() > r && n.GetPriceData().Enough)) return !0
                }
            }
        }
        return !1
    }
    GetParamConfig()
    {
        return ConfigManager_1.ConfigManager.RoverlikeConfig.GetActivityParamConfig(this.Id)
    }
    IsRoleTypeUnlocked(e)
    {
        return this.wQv.has(e)
    }
    AddUnlockRoleType(e)
    {
        this.wQv.add(e)
    }
    IsBlessRoleUnlocked(e)
    {
        return this.uMy.has(e)
    }
    AddUnlockBlessRole(e)
    {
        this.uMy.add(e)
    }
    IsLootUnlocked(e)
    {
        return this.LQv.has(e)
    }
    AddUnlockLoot(e)
    {
        this.LQv.add(e)
    }
    IsLootFeatureUnlocked()
    {
        return 0 < this.cMy
    }
    GetEquippedLootId()
    {
        return this.cMy
    }
    SetEquippedLoot(e)
    {
        var e = 0 < e ? e : 0;
        t = this.cMy !== e;
        this.cMy = e;
        this.dMy(), t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeEquippedLootChange, e)
    }
    IsBlessUnlocked(e)
    {
        return this.hay.has(e)
    }
    IsItemUnlocked(e)
    {
        return this.lDy.has(e)
    }
    GetItemUnlockProgress()
    {
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfigList().filter(e => 2 === e.Classify);
        t = e.length;
        return {
            Unlocked: e.reduce((e, t) => e + (this.lDy.has(t.Id) ? 1 : 0), 0),
            Total: t
        }
    }
    get HistoryInsInfo()
    {
        return this.S$v
    }
    HasSaveProgress()
    {
        return 0 < (this.S$v?.Zmv ?? 0)
    }
    get TalentTreeData()
    {
        return this.lRv
    }
    get LevelSelectData()
    {
        return this._Rv
    }
    HasNewLevelUnlockRedDot()
    {
        return this.x2y
    }
    RefreshNewLevelUnlockRedDot()
    {
        var e = this._Rv;
        if (e)
        {
            var t;
            e = e.GetUnlockedInsIdList();
            const s = this.O2y();
            s ? (t = e.some(e => !s.has(e)); this.F2y(t)) : (this.N2y(new Set(e)); this.F2y(!1))
        }
    }
    MarkLevelUnlockRedDotRead()
    {
        var e = this._Rv;
        e && (this.N2y(new Set(e.GetUnlockedInsIdList())); this.F2y(!1))
    }
    F2y(e)
    {
        this.x2y !== e && (this.x2y = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    O2y()
    {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedInsIds)
    }
    N2y(e)
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedInsIds, e)
    }
    HasNewBlessUnlockRedDot()
    {
        return this.B2y
    }
    GetNewUnlockedBlessIds()
    {
        return this.k2y
    }
    IsBlessNewUnlocked(e)
    {
        return this.k2y.has(e)
    }
    RefreshNewBlessUnlockRedDot()
    {
        var e = [...this.hay];
        t = this.V2y();
        if (t)
        {
            this.k2y.clear();
            for (const s of e) t.has(s) || this.k2y.add(s);
            this.H2y(0 < this.k2y.size)
        }
        else this.j2y(new Set(e));
        this.k2y.clear();
        this.H2y(!1)
    }
    MarkBlessUnlockRedDotRead()
    {
        this.j2y(new Set(this.hay));
        this.H2y(!1)
    }
    ClearNewUnlockedBlessIds()
    {
        this.k2y.clear()
    }
    MarkBlessNewUnlockedRead(e)
    {
        this.k2y.delete(e)
    }
    H2y(e)
    {
        this.B2y !== e && (this.B2y = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    V2y()
    {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedBlessIds)
    }
    j2y(e)
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedBlessIds, e)
    }
    HasNewLootUnlockRedDot()
    {
        return this.IsLootFeatureUnlocked() && this.G2y
    }
    GetNewUnlockedLootIds()
    {
        return this.q2y
    }
    IsLootNewUnlocked(e)
    {
        return this.q2y.has(e)
    }
    RefreshNewLootUnlockRedDot()
    {
        var e = [...this.LQv];
        t = this.$2y();
        if (t)
        {
            this.q2y.clear();
            for (const s of e) t.has(s) || this.q2y.add(s);
            this.W2y(0 < this.q2y.size)
        }
        else this.K2y(new Set(e));
        this.q2y.clear();
        this.W2y(!1)
    }
    MarkLootUnlockRedDotRead()
    {
        this.K2y(new Set(this.LQv));
        this.W2y(!1)
    }
    ClearNewUnlockedLootIds()
    {
        this.q2y.clear()
    }
    MarkLootNewUnlockedRead(e)
    {
        this.q2y.delete(e)
    }
    W2y(e)
    {
        this.G2y !== e && (this.G2y = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    $2y()
    {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedLootIds)
    }
    K2y(e)
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedLootIds, e)
    }
    get QuestData()
    {
        return this.uay ??= new RoverlikeQuestData_1.RoverlikeQuestData
    }
    GetQuestProgress()
    {
        var e = this.QuestData;
        return {
            Finished: e.GetTakenCount(),
            Total: e.GetTotalCount()
        }
    }
    GetShopProgress()
    {
        var e = this.GetParamConfig();
        t = e.ShopId;
        s = e.TokenItemId;
        if (!t || !s) return {
            Spent: 0,
            Total: 0
        };
        e = ModelManager_1.ModelManager.PayShopModel;
        if (!e) return {
            Spent: 0,
            Total: 0
        };
        let i = 0;
        r = 0;
        for (const h of e.GetPayShopGoodsByTabType(t))
        {
            var o, n;
            a = h.GetGoodsData();
            !a || a.Price.Id !== s || (o = a.BuyLimit) <= 0 || (n = a.GetNowPrice(), i += n * a.BoughtCount, r += n * o)
        }
        return {
            Spent: i,
            Total: r
        }
    }
}
exports.RoverlikeActivityData = RoverlikeActivityData;
//# sourceMappingURL=RoverlikeActivityData.js.map
