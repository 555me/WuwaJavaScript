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
        this.wNv = new Set;
        this.yYv = new Set;
        this.bNv = new Set;
        this.SYv = 0;
        this.l9v = new Set;
        this.Ity = new Set;
        this.Aqv = void 0;
        this.fyv = void 0;
        this.Cyv = void 0;
        this.Hty = !1;
        this.jty = !1;
        this.$ty = new Set;
        this.Wty = !1;
        this.Kty = new Set;
        this.c9v = void 0
    }
    PhraseEx(e)
    {
        var t;
        e = e.G1v;
        e && (this.Aqv = e.igv; this.wNv = new Set(e.sNv ?? []); this.bNv = new Set(e.U_v ?? []); this.yYv = new Set(e.w_v ?? []); this.SetEquippedLoot(e.nYv ?? 0); this.l9v = new Set(e.b_v ?? []); this.Ity = new Set(e.A_v ?? []); t = this.GetParamConfig(); this.fyv ??= new RoverlikeTalentTreeData_1.RoverlikeTalentTreeData; this.fyv.PhraseEx(this.Id, t.TalentPointItemId, e); this.Cyv ??= new RoverlikeLevelSelectData_1.RoverlikeLevelSelectData; this.Cyv.PhraseEx(this.Id, e); this.MYv(); this.c9v ??= new RoverlikeQuestData_1.RoverlikeQuestData; this.c9v.PhraseEx(this.Id, e), 0 < t.TalentPointItemId && ModelManager_1.ModelManager.RoverlikeModel?.UpdateCurrencyByItemId(t.TalentPointItemId, e.$2v), 0 < t.TokenItemId && ModelManager_1.ModelManager.RoverlikeModel?.UpdateCurrencyByItemId(t.TokenItemId, e.j2v); this.RefreshNewLevelUnlockRedDot(); this.RefreshNewBlessUnlockRedDot(); this.RefreshNewLootUnlockRedDot())
    }
    MYv()
    {
        var e = this.Cyv;
        e && (e.SelectedLootId = this.SYv)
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
        return this.TalentTreeData.IsTalentTreeHasRedDot() || this.QuestData.HasRedDot() || this.HasShopRedDot() || this.HasNewLevelUnlockRedDot() || this.HasNewBlessUnlockRedDot() || this.HasNewLootUnlockRedDot()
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
        return this.wNv.has(e)
    }
    AddUnlockRoleType(e)
    {
        this.wNv.add(e)
    }
    IsBlessRoleUnlocked(e)
    {
        return this.yYv.has(e)
    }
    AddUnlockBlessRole(e)
    {
        this.yYv.add(e)
    }
    IsLootUnlocked(e)
    {
        return this.bNv.has(e)
    }
    AddUnlockLoot(e)
    {
        this.bNv.add(e)
    }
    IsLootFeatureUnlocked()
    {
        return 0 < this.SYv
    }
    GetEquippedLootId()
    {
        return this.SYv
    }
    SetEquippedLoot(e)
    {
        var e = 0 < e ? e : 0;
        t = this.SYv !== e;
        this.SYv = e;
        this.MYv(), t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeEquippedLootChange, e)
    }
    IsBlessUnlocked(e)
    {
        return this.l9v.has(e)
    }
    IsItemUnlocked(e)
    {
        return this.Ity.has(e)
    }
    GetItemUnlockProgress()
    {
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfigList().filter(e => 2 === e.Classify);
        t = e.length;
        return {
            Unlocked: e.reduce((e, t) => e + (this.Ity.has(t.Id) ? 1 : 0), 0),
            Total: t
        }
    }
    get HistoryInsInfo()
    {
        return this.Aqv
    }
    HasSaveProgress()
    {
        return 0 < (this.Aqv?.T_v ?? 0)
    }
    get TalentTreeData()
    {
        return this.fyv
    }
    get LevelSelectData()
    {
        return this.Cyv
    }
    HasNewLevelUnlockRedDot()
    {
        return this.Hty
    }
    RefreshNewLevelUnlockRedDot()
    {
        var e = this.Cyv;
        if (e)
        {
            var t;
            e = e.GetUnlockedInsIdList();
            const s = this.Qty();
            s ? (t = e.some(e => !s.has(e)); this.Xty(t)) : (this.Yty(new Set(e)); this.Xty(!1))
        }
    }
    MarkLevelUnlockRedDotRead()
    {
        var e = this.Cyv;
        e && (this.Yty(new Set(e.GetUnlockedInsIdList())); this.Xty(!1))
    }
    Xty(e)
    {
        this.Hty !== e && (this.Hty = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    Qty()
    {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedInsIds)
    }
    Yty(e)
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedInsIds, e)
    }
    HasNewBlessUnlockRedDot()
    {
        return this.jty
    }
    GetNewUnlockedBlessIds()
    {
        return this.$ty
    }
    IsBlessNewUnlocked(e)
    {
        return this.$ty.has(e)
    }
    RefreshNewBlessUnlockRedDot()
    {
        var e = [...this.l9v];
        t = this.zty();
        if (t)
        {
            this.$ty.clear();
            for (const s of e) t.has(s) || this.$ty.add(s);
            this.Jty(0 < this.$ty.size)
        }
        else this.Zty(new Set(e));
        this.$ty.clear();
        this.Jty(!1)
    }
    MarkBlessUnlockRedDotRead()
    {
        this.Zty(new Set(this.l9v));
        this.Jty(!1)
    }
    ClearNewUnlockedBlessIds()
    {
        this.$ty.clear()
    }
    MarkBlessNewUnlockedRead(e)
    {
        this.$ty.delete(e)
    }
    Jty(e)
    {
        this.jty !== e && (this.jty = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    zty()
    {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedBlessIds)
    }
    Zty(e)
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedBlessIds, e)
    }
    HasNewLootUnlockRedDot()
    {
        return this.Wty
    }
    GetNewUnlockedLootIds()
    {
        return this.Kty
    }
    IsLootNewUnlocked(e)
    {
        return this.Kty.has(e)
    }
    RefreshNewLootUnlockRedDot()
    {
        var e = [...this.bNv];
        t = this.eiy();
        if (t)
        {
            this.Kty.clear();
            for (const s of e) t.has(s) || this.Kty.add(s);
            this.tiy(0 < this.Kty.size)
        }
        else this.iiy(new Set(e));
        this.Kty.clear();
        this.tiy(!1)
    }
    MarkLootUnlockRedDotRead()
    {
        this.iiy(new Set(this.bNv));
        this.tiy(!1)
    }
    ClearNewUnlockedLootIds()
    {
        this.Kty.clear()
    }
    MarkLootNewUnlockedRead(e)
    {
        this.Kty.delete(e)
    }
    tiy(e)
    {
        this.Wty !== e && (this.Wty = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    eiy()
    {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedLootIds)
    }
    iiy(e)
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueSeenUnlockedLootIds, e)
    }
    get QuestData()
    {
        return this.c9v ??= new RoverlikeQuestData_1.RoverlikeQuestData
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
