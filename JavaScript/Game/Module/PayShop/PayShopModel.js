"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PayShopModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
HonamiStoryUtil_1 = require("../HonamiStory/HonamiStoryUtil");
ItemRewardDefine_1 = require("../ItemReward/ItemRewardDefine");
RewardItemData_1 = require("../ItemReward/RewardData/RewardItemData");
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
        this.Rnv = new Map([[7, () => 0 < this.GetPayShopTabIdList(7, !1).length]]);
        this.L4a = (e, t) => e.GetGoodsData().GetSortValue() !== t.GetGoodsData().GetSortValue() ? e.GetGoodsData().GetSortValue() - t.GetGoodsData().GetSortValue() : e.GetGoodsId() - t.GetGoodsId();
        this.A4a = (e, t) => e.GetItemData().Quality !== t.GetItemData().Quality ? t.GetItemData().Quality - e.GetItemData().Quality : e.GetGoodsData().GetSortValue() !== t.GetGoodsData().GetSortValue() ? e.GetGoodsData().GetSortValue() - t.GetGoodsData().GetSortValue() : e.GetGoodsId() - t.GetGoodsId();
        this.Qjs = (e, t) =>
        {
            var r, a;
            return e.IsSoldOut() !== t.IsSoldOut() ? e.IsSoldOut() ? 1 : -1 : e.IfCanBuy() !== t.IfCanBuy() ? e.IfCanBuy() ? -1 : 1 : (r = e.GetItemData(); a = t.GetItemData(), r.Quality !== a.Quality ? a.Quality - r.Quality : e.GetGoodsData().GetSortValue() !== t.GetGoodsData().GetSortValue() ? e.GetGoodsData().GetSortValue() - t.GetGoodsData().GetSortValue() : e.GetGoodsId() - t.GetGoodsId())
        };
        this.wFi = (e, t) =>
        {
            var r, a;
            return e.IsSoldOut() !== t.IsSoldOut() ? e.IsSoldOut() ? 1 : -1 : e.IsLocked() !== t.IsLocked() ? e.IsLocked() ? 1 : -1 : e.IfCanBuy() !== t.IfCanBuy() ? e.IfCanBuy() ? -1 : 1 : e.GetGoodsData().GetSortValue() !== t.GetGoodsData().GetSortValue() ? e.GetGoodsData().GetSortValue() - t.GetGoodsData().GetSortValue() : (r = e.GetItemData(); a = t.GetItemData(), r.Quality !== a.Quality ? a.Quality - r.Quality : e.GetGoodsId() - t.GetGoodsId())
        };
        this.ConsoleExtraPerformancePayGiftId = 0;
        this.vDv = new Map
    }
    IsPayShopVisible(e)
    {
        e = this.Rnv.get(e);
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
        for (const r of this.GetPayShopIdList())
            if (r === e) return t = this.GetPayShopInfoDynamicTabId(r), ConfigManager_1.ConfigManager.DynamicTabConfig.GetTabViewConfById(t)
    }
    SetPayShopInfoList(e)
    {
        for (const t of e) this.BFi(t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshAllPayShop, Array.from(this.DFi.keys()))
    }
    SetPayShopRecommendData(e)
    {
        for (const a of e)
        {
            var t = a.s5n;
            r = this.g2d.get(t);
            r ? r.Phrase(a) : ((r = new PayShopRecommendData_1.PayShopRecommendData).Phrase(a); this.g2d.set(t, r))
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
            for (const r of e)
            {
                var t = new PayShopTabData_1.PayShopTabData;
                t.Phrase(r);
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
        var t, r;
        a = new Set;
        for (const o of e)
        {
            let e = this.uFi.get(o.s5n);
            e ? this.RefreshPayShopGoods(o) : (t = o.tjn, (r = this.DFi.get(t) ?? new Set).add(o.s5n); this.DFi.set(t, r); e = this.qFi(o, t)), a.add(e.GetTabId())
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshGoodsList, a)
    }
    GetPayShopInfoById(e)
    {
        if (this.m2d.get(e)) return this.m2d.get(e)
    }
    BFi(e)
    {
        var t = e.s5n;
        r = e.bMs;
        a = new Set;
        for (const o of r) a.add(o.s5n);
        this.qFi(o, t);
        this.DFi.set(t, a);
        r = this.m2d.get(t) ?? new PayShopInfoData_1.PayShopInfoData;
        r.Phrase(e);
        this.m2d.set(t, r);
        this.PFi = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:Root 刷新商城数据", ["ShopId", t], ["goodsLength", a.size])
    }
    RefreshPayShopGoods(e)
    {
        var t = new PayShopGoodsData_1.PayShopGoodsData;
        t.Phrase(e);
        this.uFi.get(e.s5n).SetGoodsData(t)
    }
    qFi(e, t)
    {
        var r = new PayShopGoodsData_1.PayShopGoodsData;
        e = (r.Phrase(e), new PayShopGoods_1.PayShopGoods(t));
        return e.SetGoodsData(r);
        this.uFi.set(r.Id, e), e
    }
    UnLockPayShopGoods(e)
    {
        var t = new Map;
        for (const a of e)
        {
            var r = this.uFi.get(a);
            r.SetUnLock();
            let e = t.get(r.PayShopId);
            (e = e || new Set).add(r.GetTabId()), t.set(r.PayShopId, e)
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
            var r = this.GetPayShopInfoSort(e);
            a = this.GetPayShopInfoSort(t);
            return r !== a ? r - a : e - t
        })) : this.xFi
    }
    GetPayShopTabIdList(o; e = !0)
    {
        var t = new Set;
        if (1 === o)
            for (const a of this.GetNeedShowRecommendData()) t.has(a.Id) || t.add(a.Id);
        else
            for (const i of this.p9v(o)) this.v9v(o, i) && t.add(i.GetTabId());
        if (6 === o)
            for (const n of ModelManager_1.ModelManager.PayGiftModel.GetSkinTabList()) t.add(n);
        7 === o && ModelManager_1.ModelManager.WeekCardModel.GetViewModel(1).IsKindOpen() && t.add(PayShopDefine_1.NEW_PLAYER_SHOP_WEEK_CARD_TAB_ID);
        var r = Array.from(t);
        return e && r.sort((e, t) =>
        {
            var r = this.GetPayShopTabDataByPayShopIdAndTabId(o, e);
            a = this.GetPayShopTabDataByPayShopIdAndTabId(o, t);
            r = r ? r.Sort : 0;
            a = a ? a.Sort : 0;
            return r !== a ? r - a : e - t
        }), r
    }
    p9v(e)
    {
        var t;
        r = [];
        a = this.DFi.get(e);
        if (a)
            for (const o of a) r.push(this.uFi.get(o));
        if (this.n80(e))
            for (const i of ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsList()) i.PayShopId === e && ((t = i.GetGetPayGiftData()) && t.ShowInShop() && t.CanShowInShopTab()) && r.push(i);
        return r
    }
    v9v(e, t)
    {
        var r = t.GetTabId();
        if ((7 === e || 3 === e && PayShopDefine_1.giftBagShopSpecialTabList.includes(r)) && !t.CheckGoodIfShow()) return !1;
        t = this.GetPayShopTabDataByPayShopIdAndTabId(e, r);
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
        let r = 0;
        a = 0;
        for (const s of t)
        {
            var o, i;
            n = this.uFi.get(s).GetTabId();
            0 === r && 0 === a ? (r = n; o = this.GetPayShopTabDataByPayShopIdAndTabId(e, r); a = o ? o.Sort : 0) : (i = (o = this.GetPayShopTabDataByPayShopIdAndTabId(e, r)) ? o.Sort : 0, (a > i || a === i && r > n) && (r = n; a = i))
        }
        return r
    }
    n80(e)
    {
        return PayShopDefine_1.payGiftRoutedShopSet.has(e)
    }
    aUl(e)
    {
        return 6 === e
    }
    GetPayShopGoodsByTabType(e; t = 1)
    {
        var r = [];
        if (this.n80(e))
            for (const i of ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsList()) i.PayShopId === e && i.GetGetPayGiftData().ShowInShop() && i.GetGetPayGiftData().CanShowInShopTab() && r.push(i);
        else if (this.aUl(e))
            for (const n of ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsList()) n.GetTabId() === t && n.GetGetPayGiftData().ShowInSkinTab() && n.GetGetPayGiftData().CanShowInShopTab() && r.push(n);
        var a = this.DFi.get(e);
        if (a)
            for (const s of a)
            {
                var o = this.uFi.get(s);
                r.push(o)
            }
        return r
    }
    GetGoodsInTab(e, t)
    {
        var r = [];
        for (const o of this.DFi.get(e))
        {
            var a = this.uFi.get(o);
            r.push(a)
        }
        for (const i of r)
            if (i.GetItemData().ItemId === t)
                if (i.CheckGoodIfShow()) return i
    }
    GetPayShopTabData(e; t = 1; r = !0)
    {
        if (-1 === e || 0 === e) return [];
        var a = [];
        for (const o of this.GetPayShopGoodsByTabType(e, t)) o.GetTabId() === t && o.CheckGoodIfShow() && a.push(o);
        return r ? this.R4a(e, a) : a
    }
    R4a(e, t)
    {
        if (1 === this.GetPayShopInfoSortRule(e))
        {
            var r = [];
            a = [];
            o = [];
            for (const i of t)(i.IsSoldOut() ? o : i.IfCanBuy() ? r : a).push(i);
            return r.sort(this.A4a), a.sort(this.L4a), o.sort(this.A4a), r.concat(a).concat(o)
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
        var r = this.uFi.get(e);
        r.IsLimitGoods() && (r.AddBoughtCount(t), r.IsSoldOut()) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GoodsSoldOut, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshGoods, e, r.PayShopId; r.GetTabId())
    }
    UpdateActivityPayShopGoodsCount(e, t)
    {
        e = this.uFi.get(e);
        e.IsLimitGoods() && e.AddBoughtCount(t)
    }
    GetNeedCheckGoods(e)
    {
        var t = [];
        for (const r of this.GetPayShopGoodsByTabType(e)) r.IsShowInShop() && (r.InUpdateTime() || r.InUnPermanentSellTime() || r.WillSell()) && t.push(r);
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
            for (const r of this.GetPayShopTabIdList(e, !1))
                if (this.CheckPayShopTabHasRedDot(e, r)) return !0;
        return !1
    }
    CheckPayShopTabHasRedDot(e; t = 1)
    {
        if (1 === e) return this.Hzl(e, t);
        if (7 === e && t === PayShopDefine_1.NEW_PLAYER_SHOP_WEEK_CARD_TAB_ID) return ModelManager_1.ModelManager.WeekCardModel.GetViewModel(1).GetRedDotState();
        if (6 === e && 1 !== t)
            for (const a of ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsList())
                if (a.GetTabId() === t)
                {
                    var r = a.GetGetPayGiftData();
                    if (r.ShowInSkinTab() && r.CanShowInShopTab() && a.GetIfNeedRemind()) return !0
                } for (const o of this.GetPayShopTabData(e, t, !1))
            if (o.GetIfNeedRemind()) return !0;
        return !1
    }
    Hzl(e; t = 1)
    {
        return !!this.GetPayShopTabIdList(e, !1).includes(t) && (1 === (e = this.GetRecommendDataById(t)).RecommendType ? ModelManager_1.ModelManager.MonthCardModel.GetPayButtonRedDotState() : 3 === e.RecommendType && ModelManager_1.ModelManager.WeekCardModel.GetViewModel(0).GetRedDotState())
    }
    ReadShopItemCheckFlag(t; e = 1)
    {
        let r = [];
        a = !1;
        for (const o of r = this.n80(t) ? ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsList().filter(e => e.PayShopId === t) : this.GetPayShopTabData(t, e, !1)) o.IsSoldOut() || o.IsLocked() || !o.IfCanBuy() || ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked; o.GetGoodsId()) || (ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked; o.GetGoodsId()); a = !0);
        return a && ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked), a
    }
    CheckShopItemCheckFlag(t; e = 1)
    {
        let r = [];
        for (const a of r = this.n80(t) ? ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsList().filter(e => e.PayShopId === t) : this.GetPayShopTabData(t, e, !1))
            if (!a.IsSoldOut() && !a.IsLocked() && a.IfCanBuy())
                if (!ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked; a.GetGoodsId())) return !0;
        return !1
    }
    GetPayShopItemQualitySpriteByItemIdAndQuality(e, t)
    {
        var r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e);
        return (13 === r ? ConfigManager_1.ConfigManager.DangoAbyssConfig.GetAbyssQualityById(t) : 17 === r || HonamiStoryUtil_1.HonamiStoryUtil.CheckIsPluginBoxItem(e) ? ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryQuality(t) : ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(t)).PayShopQualitySprite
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
        for (const a of this.f2d) a.ShopId === e && t.push(a);
        var r = [];
        t.sort((e, t) => e.Sort - t.Sort);
        for (const o of t) o.Enable && r.push(o.TabId);
        return r
    }
    GetPayShopTabDataByPayShopIdAndTabId(e, t)
    {
        for (const r of this.f2d)
            if (r.ShopId === e && r.TabId === t) return r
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
    AddPreviewPayGiftEntry(e, t)
    {
        e <= 0 || this.vDv.set(e, t)
    }
    TryGetPreviewPayGiftEntry(e)
    {
        return this.vDv.get(e)
    }
    ClearPreviewPayGiftEntries()
    {
        0 !== this.vDv.size && this.vDv.clear()
    }
    TryBuildConsoleExtraPayGiftPreview(e)
    {
        if (e === ItemRewardDefine_1.PAY_REASON)
        {
            e = this.ConsoleExtraPerformancePayGiftId;
            if (!(e <= 0))
            {
                this.ConsoleExtraPerformancePayGiftId = 0;
                var t = ModelManager_1.ModelManager.PayGiftModel?.GetPayGiftDataById(e);
                if (t)
                {
                    var r;
                    a = this.yDv(t);
                    if (0 !== a.length) return r = a[0].ConfigId;
                    t = {
                        EndStampSec: Math.floor(Date.now() / 1e3) + ItemRewardDefine_1.CONSOLE_EXTRA_PAY_GIFT_PREVIEW_DURATION_SEC,
                        Title: this.SDv(t),
                        RewardListDesc: this.MDv(t)
                    };
                    this.AddPreviewPayGiftEntry(r, t),
                    {
                        PreviewItems: a
                    };
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("Shop", 28, "[ConsoleExtraPayGift] preview items empty, fallback", ["payGiftId", e])
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("Shop", 28, "[ConsoleExtraPayGift] payGiftData missing, fallback to normal flow", ["payGiftId", e])
            }
        }
    }
    yDv(e)
    {
        var t;
        return !(e.ItemId <= 0 || e.ItemCount <= 0) && (t = 0 < (t = (t = ConfigManager_1.ConfigManager.PayShopConfig) ? t.GetPreviewPayGiftItemTemplateId() : 0) ? t : e.ItemId, (t = new RewardItemData_1.RewardItemData(t, e.ItemCount)).SetShowTimeFlag(!0), t) ? [t] : []
    }
    SDv(e)
    {
        var e = e.ItemId;
        return !(e <= 0) && (e = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(e)?.Name) && !StringUtils_1.StringUtils.IsEmpty(e) ? e : ""
    }
    MDv(e)
    {
        var e = e.ItemId;
        return e <= 0 ? "" : (e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e).Name, StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Common_Get_PayGift"), MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e)))
    }
    ClearData()
    {
        this.DFi.clear();
        this.uFi.clear();
        this.vDv.clear();
        this.ConsoleExtraPerformancePayGiftId = 0
    }
}
exports.PayShopModel = PayShopModel;
//# sourceMappingURL=PayShopModel.js.map
