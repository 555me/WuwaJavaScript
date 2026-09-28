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
        this.jQv = new Set;
        this.A0y = new Set;
        this.$Qv = new Set;
        this.D0y = 0;
        this.cny = new Set;
        this.bTy = new Set;
        this.S$v = void 0;
        this.lRv = void 0;
        this._Rv = void 0;
        this.LPy = !1;
        this.bPy = !1;
        this.PPy = new Set;
        this.DPy = !1;
        this.APy = new Set;
        this.gny = void 0
    }
    PhraseEx(e)
    {
        var t;
        e = e.cmv;
        e && (this.S$v = e.cvv; this.jQv = new Set(e.rQv ?? []); this.$Qv = new Set(e.sgv ?? []); this.A0y = new Set(e.igv ?? []); this.SetEquippedLoot(e.n0y ?? 0); this.cny = new Set(e.rgv ?? []); this.bTy = new Set(e.ngv ?? []); t = this.GetParamConfig(); this.lRv ??= new RoverlikeTalentTreeData_1.RoverlikeTalentTreeData; this.lRv.PhraseEx(this.Id, t.TalentPointItemId, e); this._Rv ??= new RoverlikeLevelSelectData_1.RoverlikeLevelSelectData; this._Rv.PhraseEx(this.Id, e); this.U0y(); this.gny ??= new RoverlikeQuestData_1.RoverlikeQuestData; this.gny.PhraseEx(this.Id, e), 0 < t.TalentPointItemId && ModelManager_1.ModelManager.RoverlikeModel?.UpdateCurrencyByItemId(t.TalentPointItemId, e.eHv), 0 < t.TokenItemId && ModelManager_1.ModelManager.RoverlikeModel?.UpdateCurrencyByItemId(t.TokenItemId, e.Z9v); this.RefreshNewLevelUnlockRedDot(); this.RefreshNewBlessUnlockRedDot(); this.RefreshNewLootUnlockRedDot())
    }
    U0y()
    {
        var e = this._Rv;
        e && (e.SelectedLootId = this.D0y)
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
        return this.jQv.has(e)
    }
    AddUnlockRoleType(e)
    {
        this.jQv.add(e)
    }
    IsBlessRoleUnlocked(e)
    {
        return this.A0y.has(e)
    }
    AddUnlockBlessRole(e)
    {
        this.A0y.add(e)
    }
    IsLootUnlocked(e)
    {
        return this.$Qv.has(e)
    }
    AddUnlockLoot(e)
    {
        this.$Qv.add(e)
    }
    IsLootFeatureUnlocked()
    {
        return 0 < this.D0y
    }
    GetEquippedLootId()
    {
        return this.D0y
    }
    SetEquippedLoot(e)
    {
        var e = 0 < e ? e : 0;
        t = this.D0y !== e;
        this.D0y = e;
        this.U0y(), t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeEquippedLootChange, e)
    }
    IsBlessUnlocked(e)
    {
        return this.cny.has(e)
    }
    IsItemUnlocked(e)
    {
        return this.bTy.has(e)
    }
    GetItemUnlockProgress()
    {
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfigList().filter(e => 2 === e.Classify);
        t = e.length;
        return {
            Unlocked: e.reduce((e, t) => e + (this.bTy.has(t.Id) ? 1 : 0), 0),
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
        return this.LPy
    }
    RefreshNewLevelUnlockRedDot()
    {
        var e = this._Rv;
        if (e)
        {
            var t;
            e = e.GetUnlockedInsIdList();
            const s = this.UPy();
            s ? (t = e.some(e => !s.has(e)); this.xPy(t)) : (this.BPy(new Set(e)); this.xPy(!1))
        }
    }
    MarkLevelUnlockRedDotRead()
    {
        var e = this._Rv;
        e && (this.BPy(new Set(e.GetUnlockedInsIdList())); this.xPy(!1))
    }
    xPy(e)
    {
        this.LPy !== e && (this.LPy = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    UPy()
    {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedInsIds)
    }
    BPy(e)
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedInsIds, e)
    }
    HasNewBlessUnlockRedDot()
    {
        return this.bPy
    }
    GetNewUnlockedBlessIds()
    {
        return this.PPy
    }
    IsBlessNewUnlocked(e)
    {
        return this.PPy.has(e)
    }
    RefreshNewBlessUnlockRedDot()
    {
        var e = [...this.cny];
        t = this.kPy();
        if (t)
        {
            this.PPy.clear();
            for (const s of e) t.has(s) || this.PPy.add(s);
            this.GPy(0 < this.PPy.size)
        }
        else this.qPy(new Set(e));
        this.PPy.clear();
        this.GPy(!1)
    }
    MarkBlessUnlockRedDotRead()
    {
        this.qPy(new Set(this.cny));
        this.GPy(!1)
    }
    ClearNewUnlockedBlessIds()
    {
        this.PPy.clear()
    }
    MarkBlessNewUnlockedRead(e)
    {
        this.PPy.delete(e)
    }
    GPy(e)
    {
        this.bPy !== e && (this.bPy = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    kPy()
    {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedBlessIds)
    }
    qPy(e)
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedBlessIds, e)
    }
    HasNewLootUnlockRedDot()
    {
        return this.IsLootFeatureUnlocked() && this.DPy
    }
    GetNewUnlockedLootIds()
    {
        return this.APy
    }
    IsLootNewUnlocked(e)
    {
        return this.APy.has(e)
    }
    RefreshNewLootUnlockRedDot()
    {
        var e = [...this.$Qv];
        t = this.OPy();
        if (t)
        {
            this.APy.clear();
            for (const s of e) t.has(s) || this.APy.add(s);
            this.FPy(0 < this.APy.size)
        }
        else this.NPy(new Set(e));
        this.APy.clear();
        this.FPy(!1)
    }
    MarkLootUnlockRedDotRead()
    {
        this.NPy(new Set(this.$Qv));
        this.FPy(!1)
    }
    ClearNewUnlockedLootIds()
    {
        this.APy.clear()
    }
    MarkLootNewUnlockedRead(e)
    {
        this.APy.delete(e)
    }
    FPy(e)
    {
        this.DPy !== e && (this.DPy = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    OPy()
    {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedLootIds)
    }
    NPy(e)
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedLootIds, e)
    }
    get QuestData()
    {
        return this.gny ??= new RoverlikeQuestData_1.RoverlikeQuestData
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
