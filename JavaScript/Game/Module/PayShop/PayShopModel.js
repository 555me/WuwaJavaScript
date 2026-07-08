"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PayShopModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
HonamiStoryUtil_1 = require("../HonamiStory/HonamiStoryUtil");
PayShopGoods_1 = require("./PayShopData/PayShopGoods");
PayShopGoodsData_1 = require("./PayShopData/PayShopGoodsData");
PayShopInfoData_1 = require("./PayShopData/PayShopInfoData");
PayShopRecommendData_1 = require("./PayShopData/PayShopRecommendData");
PayShopTabData_1 = require("./PayShopData/PayShopTabData");
PayShopDefine_1 = require("./PayShopDefine");
class PayShopModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.m2d = new Map;
        this.DFi = new Map;
        this.uFi = new Map;
        this.f2d = new Array;
        this.g2d = new Map;
        this.UFi = "";
        this.AFi = 0;
        this.PFi = !1;
        this.xFi = new Array;
        this.BusinessCompliance = !1;
        this.Bov = new Map([[7, () => 0 < this.GetPayShopTabIdList(7, !1).length]]);
        this.L4a = (e, t) => e.GetGoodsData().GetSortValue() !== t.GetGoodsData().GetSortValue() ? e.GetGoodsData().GetSortValue() - t.GetGoodsData().GetSortValue() : e.GetGoodsId() - t.GetGoodsId();
        this.A4a = (e, t) => e.GetItemData().Quality !== t.GetItemData().Quality ? t.GetItemData().Quality - e.GetItemData().Quality : e.GetGoodsData().GetSortValue() !== t.GetGoodsData().GetSortValue() ? e.GetGoodsData().GetSortValue() - t.GetGoodsData().GetSortValue() : e.GetGoodsId() - t.GetGoodsId();
        this.Qjs = (e, t) =>
        {
            var o, r;
            return e.IsSoldOut() !== t.IsSoldOut() ? e.IsSoldOut() ? 1 : -1 : e.IfCanBuy() !== t.IfCanBuy() ? e.IfCanBuy() ? -1 : 1 : (o = e.GetItemData(); r = t.GetItemData(), o.Quality !== r.Quality ? r.Quality - o.Quality : e.GetGoodsData().GetSortValue() !== t.GetGoodsData().GetSortValue() ? e.GetGoodsData().GetSortValue() - t.GetGoodsData().GetSortValue() : e.GetGoodsId() - t.GetGoodsId())
        };
        this.wFi = (e, t) =>
        {
            var o, r;
            return e.IsSoldOut() !== t.IsSoldOut() ? e.IsSoldOut() ? 1 : -1 : e.IsLocked() !== t.IsLocked() ? e.IsLocked() ? 1 : -1 : e.IfCanBuy() !== t.IfCanBuy() ? e.IfCanBuy() ? -1 : 1 : e.GetGoodsData().GetSortValue() !== t.GetGoodsData().GetSortValue() ? e.GetGoodsData().GetSortValue() - t.GetGoodsData().GetSortValue() : (o = e.GetItemData(); r = t.GetItemData(), o.Quality !== r.Quality ? r.Quality - o.Quality : e.GetGoodsId() - t.GetGoodsId())
        }
    }
    IsPayShopVisible(e)
    {
        e = this.Bov.get(e);
        return !e || e()
    }
    set Version(e)
    {
        this.UFi = e
    }
    get Version()
    {
        return this.UFi
    }
    GetCurrentPayShopId()
    {
        return this.AFi
    }
    GetTabInfoByPayShopIdId(e)
    {
        var t;
        for (const o of this.GetPayShopIdList())
            if (o === e) return t = this.GetPayShopInfoDynamicTabId(o), ConfigManager_1.ConfigManager.DynamicTabConfig.GetTabViewConfById(t)
    }
    SetPayShopInfoList(e)
    {
        for (const t of e) this.BFi(t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshAllPayShop, Array.from(this.DFi.keys()))
    }
    SetPayShopRecommendData(e)
    {
        for (const r of e)
        {
            var t = r.s5n;
            o = this.g2d.get(t);
            o ? o.Phrase(r) : ((o = new PayShopRecommendData_1.PayShopRecommendData).Phrase(r); this.g2d.set(t, o))
        }
    }
    CheckRecommendHasBought(e, t)
    {
        if (1 !== e)
        {
            if (2 === e) return !!t && (ModelManager_1.ModelManager.PayShopModel.GetPayShopGoods(t)?.IsSoldOut() ?? !1);
            if (4 === e) return !!t && (ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsById(t)?.IsSoldOut() ?? !1)
        }
        return !1
    }
    SetPayShopTabData(e)
    {
        if (0 !== e.length)
        {
            this.f2d = [];
            for (const o of e)
            {
                var t = new PayShopTabData_1.PayShopTabData;
                t.Phrase(o);
                this.f2d.push(t)
            }
        }
    }
    SetPayShopInfo(e)
    {
        this.BFi(e);
        this.AFi = e.s5n
    }
    SetPayShopGoodsList(e)
    {
        var t, o;
        r = new Set;
        for (const a of e)
        {
            let e = this.uFi.get(a.s5n);
            e ? this.RefreshPayShopGoods(a) : (t = a.tjn, (o = this.DFi.get(t) ?? new Set).add(a.s5n); this.DFi.set(t, o); e = this.qFi(a, t)), r.add(e.GetTabId())
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshGoodsList, r)
    }
    GetPayShopInfoById(e)
    {
        if (this.m2d.get(e)) return this.m2d.get(e)
    }
    BFi(e)
    {
        var t = e.s5n;
        o = e.bMs;
        r = new Set;
        for (const a of o) r.add(a.s5n);
        this.qFi(a, t);
        this.DFi.set(t, r);
        o = this.m2d.get(t) ?? new PayShopInfoData_1.PayShopInfoData;
        o.Phrase(e);
        this.m2d.set(t, o);
        this.PFi = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:Root 刷新商城数据", ["ShopId", t], ["goodsLength", r.size])
    }
    RefreshPayShopGoods(e)
    {
        var t = new PayShopGoodsData_1.PayShopGoodsData;
        t.Phrase(e);
        this.uFi.get(e.s5n).SetGoodsData(t)
    }
    qFi(e, t)
    {
        var o = new PayShopGoodsData_1.PayShopGoodsData;
        e = (o.Phrase(e), new PayShopGoods_1.PayShopGoods(t));
        return e.SetGoodsData(o);
        this.uFi.set(o.Id, e), e
    }
    UnLockPayShopGoods(e)
    {
        var t = new Map;
        for (const r of e)
        {
            var o = this.uFi.get(r);
            o.SetUnLock();
            let e = t.get(o.PayShopId);
            (e = e || new Set).add(o.GetTabId()), t.set(o.PayShopId, e)
        }
        this.PFi = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UnLockGoods, t)
    }
    GetPayShopIdList()
    {
        return this.PFi ? (this.PFi = !1; this.xFi = []; this.DFi.forEach((e, t) =>
        {
            this.xFi.push(t)
        }); this.xFi.sort((e, t) =>
        {
            var o = this.GetPayShopInfoSort(e);
            r = this.GetPayShopInfoSort(t);
            return o !== r ? o - r : e - t
        })) : this.xFi
    }
    GetPayShopTabIdList(a; e = !0)
    {
        var t = new Set;
        if (1 === a)
            for (const r of this.GetNeedShowRecommendData()) t.has(r.Id) || t.add(r.Id);
        else
            for (const i of this.cAv(a)) this.dAv(a, i) && t.add(i.GetTabId());
        if (6 === a)
            for (const n of ModelManager_1.ModelManager.PayGiftModel.GetSkinTabList()) t.add(n);
        7 === a && ModelManager_1.ModelManager.WeekCardModel.GetViewModel(1).IsKindOpen() && t.add(PayShopDefine_1.NEW_PLAYER_SHOP_WEEK_CARD_TAB_ID);
        var o = Array.from(t);
        return e && o.sort((e, t) =>
        {
            var o = this.GetPayShopTabDataByPayShopIdAndTabId(a, e);
            r = this.GetPayShopTabDataByPayShopIdAndTabId(a, t);
            o = o ? o.Sort : 0;
            r = r ? r.Sort : 0;
            return o !== r ? o - r : e - t
        }), o
    }
    cAv(e)
    {
        var t;
        o = [];
        r = this.DFi.get(e);
        if (r)
            for (const a of r) o.push(this.uFi.get(a));
        if (this.E60(e))
            for (const i of ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsList()) i.PayShopId === e && ((t = i.GetGetPayGiftData()) && t.ShowInShop() && t.CanShowInShopTab()) && o.push(i);
        return o
    }
    dAv(e, t)
    {
        var o = t.GetTabId();
        if ((7 === e || 3 === e && PayShopDefine_1.giftBagShopSpecialTabList.includes(o)) && !t.CheckGoodIfShow()) return !1;
        t = this.GetPayShopTabDataByPayShopIdAndTabId(e, o);
        if (t && 0 < t.BeginTime && 0 < t.EndTime)
        {
            e = TimeUtil_1.TimeUtil.GetServerTime();
            if (e < t.BeginTime || e > t.EndTime) return !1
        }
        return !0
    }
    GetPayShopFirstTabId(e)
    {
        var t = this.DFi.get(e);
        if (!t) return 0;
        let o = 0;
        r = 0;
        for (const s of t)
        {
            var a, i;
            n = this.uFi.get(s).GetTabId();
            0 === o && 0 === r ? (o = n; a = this.GetPayShopTabDataByPayShopIdAndTabId(e, o); r = a ? a.Sort : 0) : (i = (a = this.GetPayShopTabDataByPayShopIdAndTabId(e, o)) ? a.Sort : 0, (r > i || r === i && o > n) && (o = n; r = i))
        }
        return o
    }
    E60(e)
    {
        return PayShopDefine_1.payGiftRoutedShopSet.has(e)
    }
    aUl(e)
    {
        return 6 === e
    }
    GetPayShopGoodsByTabType(e; t = 1)
    {
        var o = [];
        if (this.E60(e))
            for (const i of ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsList()) i.PayShopId === e && i.GetGetPayGiftData().ShowInShop() && i.GetGetPayGiftData().CanShowInShopTab() && o.push(i);
        else if (this.aUl(e))
            for (const n of ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsList()) n.GetTabId() === t && n.GetGetPayGiftData().ShowInSkinTab() && n.GetGetPayGiftData().CanShowInShopTab() && o.push(n);
        var r = this.DFi.get(e);
        if (r)
            for (const s of r)
            {
                var a = this.uFi.get(s);
                o.push(a)
            }
        return o
    }
    GetGoodsInTab(e, t)
    {
        var o = [];
        for (const a of this.DFi.get(e))
        {
            var r = this.uFi.get(a);
            o.push(r)
        }
        for (const i of o)
            if (i.GetItemData().ItemId === t)
                if (i.CheckGoodIfShow()) return i
    }
    GetPayShopTabData(e; t = 1; o = !0)
    {
        if (-1 === e || 0 === e) return [];
        var r = [];
        for (const a of this.GetPayShopGoodsByTabType(e, t)) a.GetTabId() === t && a.CheckGoodIfShow() && r.push(a);
        return o ? this.R4a(e, r) : r
    }
    R4a(e, t)
    {
        if (1 === this.GetPayShopInfoSortRule(e))
        {
            var o = [];
            r = [];
            a = [];
            for (const i of t)(i.IsSoldOut() ? a : i.IfCanBuy() ? o : r).push(i);
            return o.sort(this.A4a), r.sort(this.L4a), a.sort(this.A4a), o.concat(r).concat(a)
        }
        e = this.$js(e);
        return t.sort(e)
    }
    $js(e)
    {
        return 1 !== this.GetPayShopInfoSortRule(e) ? this.wFi : this.Qjs
    }
    GetPayShopGoods(e)
    {
        return this.uFi.get(e)
    }
    GetPayShopCountDownData(e)
    {
        var t;
        e = this.GetPayShopUpdateTime(e);
        if (!(void 0 === e || e <= 0)) return e = Number(e);
        t = PayShopGoods_1.PayShopGoods.GetTimeTypeData(e);
        e = e - Math.ceil(TimeUtil_1.TimeUtil.GetServerTime());
        0 === t[0] ?
        {
            CountDownText: ConfigManager_1.ConfigManager.TextConfig.GetTextById("NotEnoughOneHour"),
            RemainingTime: e
        } : TimeUtil_1.TimeUtil.GetCountDownData(e)
    }
    GetPayShopUpdateTime(e)
    {
        e = this.GetPayShopInfoById(e);
        return e ? Number(e.UpdateTime) : 0
    }
    UpdatePayShopGoodsCount(e, t)
    {
        var o = this.uFi.get(e);
        o.IsLimitGoods() && (o.AddBoughtCount(t), o.IsSoldOut()) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GoodsSoldOut, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshGoods, e, o.PayShopId; o.GetTabId())
    }
    UpdateActivityPayShopGoodsCount(e, t)
    {
        e = this.uFi.get(e);
        e.IsLimitGoods() && e.AddBoughtCount(t)
    }
    GetNeedCheckGoods(e)
    {
        var t = [];
        for (const o of this.GetPayShopGoodsByTabType(e)) o.IsShowInShop() && (o.InUpdateTime() || o.InUnPermanentSellTime() || o.WillSell()) && t.push(o);
        return t
    }
    CheckPayShopEntranceHasRedDot()
    {
        if (ModelManager_1.ModelManager.FunctionModel.IsOpen(10010))
            for (const e of this.GetPayShopIdList())
                if (this.CheckPayShopHasRedDot(e)) return !0;
        return !1
    }
    CheckPayShopHasRedDot(e)
    {
        if (1 === e) return ModelManager_1.ModelManager.MonthCardModel.GetPayButtonRedDotState() || ModelManager_1.ModelManager.WeekCardModel.GetViewModel(0).GetRedDotState();
        if (100 === e) return !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopRechargeRedDot, !1) && ModelManager_1.ModelManager.PayItemModel.HasBonusData();
        var t = this.GetPayShopInfoTabViewType(e);
        if (PayShopDefine_1.payShopViewTabType.includes(t))
            for (const o of this.GetPayShopTabIdList(e, !1))
                if (this.CheckPayShopTabHasRedDot(e, o)) return !0;
        return !1
    }
    CheckPayShopTabHasRedDot(e; t = 1)
    {
        if (1 === e) return this.Hzl(e, t);
        if (7 === e && t === PayShopDefine_1.NEW_PLAYER_SHOP_WEEK_CARD_TAB_ID) return ModelManager_1.ModelManager.WeekCardModel.GetViewModel(1).GetRedDotState();
        if (6 === e && 1 !== t)
            for (const r of ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsList())
                if (r.GetTabId() === t)
                {
                    var o = r.GetGetPayGiftData();
                    if (o.ShowInSkinTab() && o.CanShowInShopTab() && r.GetIfNeedRemind()) return !0
                } for (const a of this.GetPayShopTabData(e, t, !1))
            if (a.GetIfNeedRemind()) return !0;
        return !1
    }
    Hzl(e; t = 1)
    {
        return !!this.GetPayShopTabIdList(e, !1).includes(t) && (1 === (e = this.GetRecommendDataById(t)).RecommendType ? ModelManager_1.ModelManager.MonthCardModel.GetPayButtonRedDotState() : 3 === e.RecommendType && ModelManager_1.ModelManager.WeekCardModel.GetViewModel(0).GetRedDotState())
    }
    ReadShopItemCheckFlag(t; e = 1)
    {
        let o = [];
        r = !1;
        for (const a of o = this.E60(t) ? ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsList().filter(e => e.PayShopId === t) : this.GetPayShopTabData(t, e, !1)) a.IsSoldOut() || a.IsLocked() || !a.IfCanBuy() || ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked; a.GetGoodsId()) || (ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked; a.GetGoodsId()); r = !0);
        return r && ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked), r
    }
    CheckShopItemCheckFlag(t; e = 1)
    {
        let o = [];
        for (const r of o = this.E60(t) ? ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsList().filter(e => e.PayShopId === t) : this.GetPayShopTabData(t, e, !1))
            if (!r.IsSoldOut() && !r.IsLocked() && r.IfCanBuy())
                if (!ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked; r.GetGoodsId())) return !0;
        return !1
    }
    GetPayShopItemQualitySpriteByItemIdAndQuality(e, t)
    {
        var o = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e);
        return (13 === o ? ConfigManager_1.ConfigManager.DangoAbyssConfig.GetAbyssQualityById(t) : 17 === o || HonamiStoryUtil_1.HonamiStoryUtil.CheckIsPluginBoxItem(e) ? ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryQuality(t) : ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(t)).PayShopQualitySprite
    }
    GetPayShopInfoTabViewType(e)
    {
        e = this.GetPayShopInfoById(e);
        return e ? e.ShopTabViewType : 0
    }
    GetPayShopInfoDynamicTabId(e)
    {
        e = this.GetPayShopInfoById(e);
        return e ? e.DynamicTabId : 0
    }
    GetPayShopInfoSortRule(e)
    {
        e = this.GetPayShopInfoById(e);
        return e ? e.SortRule : 0
    }
    GetPayShopInfoSort(e)
    {
        e = this.GetPayShopInfoById(e);
        return e ? e.Sort : 0
    }
    GetPayShopInfoMoney(e)
    {
        e = this.GetPayShopInfoById(e);
        return e ? e.Money : []
    }
    GetPayShopTableList(e)
    {
        var t = new Array;
        for (const r of this.f2d) r.ShopId === e && t.push(r);
        var o = [];
        t.sort((e, t) => e.Sort - t.Sort);
        for (const a of t) a.Enable && o.push(a.TabId);
        return o
    }
    GetPayShopTabDataByPayShopIdAndTabId(e, t)
    {
        for (const o of this.f2d)
            if (o.ShopId === e && o.TabId === t) return o
    }
    GetRecommendData()
    {
        var e;
        t = new Array;
        for ([, e] of this.g2d) t.push(e);
        return t
    }
    GetNeedShowRecommendData()
    {
        var e;
        t = new Array;
        for ([, e] of this.g2d) e.Show && t.push(e);
        return t
    }
    GetRecommendDataById(e)
    {
        return this.g2d.get(e)
    }
    ClearData()
    {
        this.DFi.clear();
        this.uFi.clear()
    }
}
exports.PayShopModel = PayShopModel;
//# sourceMappingURL=PayShopModel.js.map
