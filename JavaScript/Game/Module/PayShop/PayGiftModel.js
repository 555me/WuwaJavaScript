"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PayGiftModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
PayPackageData_1 = require("./PayShopData/PayPackageData");
class PayGiftModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Version = "";
        this.lFi = [];
        this._Fi = [];
        this.uFi = new Map;
        this.cFi = new Map;
        this.mFi = new Array
    }
    InitDataByServer(a; s = !1)
    {
        if (0 !== a.length)
        {
            this._Fi = [];
            this.lFi = [];
            this.mFi = [];
            this.uFi.clear();
            this.cFi.clear();
            var i = new Array;
            let t = 0;
            e = 0;
            r = 0;
            for (const h of a)
            {
                var o = new PayPackageData_1.PayPackageData;
                o.Phrase(h), i.push(h.uBs);
                this.lFi.push(o);
                this._Fi.push(o.GetPayShopGoods());
                this.uFi.set(o.Id; o.GetPayShopGoods());
                this.cFi.set(o.Id, o), !this.mFi.includes(o.TabId) && o.ShowInShop() && this.mFi.push(o.TabId);
                3 === o.ShopId ? t++ : 7 === o.ShopId ? e++ : r++
            }
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Shop", 95, "[礼包商店区分] PayGiftModel.InitDataByServer bucket dist", ["Total", a.length], ["GiftBag", t], ["NewPlayerShop", e], ["Other", r]), s)
            {
                var n = new Set;
                for (const y of this.mFi) n.add(y);
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshGoodsList, n)
            }
        }
    }
    IfHaveFreeGift()
    {
        for (const t of this.lFi)
            if ("0" === t.Amount) return !0;
        return !1
    }
    GetTabList()
    {
        var t = new Set;
        for (const e of this.GetPayShopGoodsList()) e.GetGetPayGiftData().ShowInShop() && e.GetGetPayGiftData().CanShowInShopTab() && e.CheckGoodIfShow() && t.add(e.GetTabId());
        return Array.from(t)
    }
    GetSkinTabList()
    {
        var t = new Set;
        for (const e of this.GetDataList()) e.ShowInSkinTab() && e.CanShowInShopTab() && t.add(e.TabId);
        return Array.from(t)
    }
    GetPayShopGoodsById(t)
    {
        var e = this.uFi.get(t);
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("Pay", 27, "找不到对应的商品，检查配置或者协议顺序", ["id", t]), e
    }
    GetPayGiftDataList()
    {
        return this.lFi
    }
    GetPayGiftDataById(t)
    {
        return this.cFi.get(t)
    }
    GetPayGiftDataByType(e)
    {
        return this.lFi.filter(t => t.Type === e)
    }
    GetPayShopGoodsList()
    {
        return this._Fi
    }
    GetTabIdsByPayShopId(t)
    {
        var e;
        r = new Set;
        for (const a of this._Fi) a.PayShopId === t && ((e = a.GetGetPayGiftData()) && e.ShowInShop() && e.CanShowInShopTab()) && (7 === t && !a.CheckGoodIfShow() || r.add(a.GetTabId()));
        return r
    }
    GetDataList()
    {
        return this.lFi
    }
}
exports.PayGiftModel = PayGiftModel;
//# sourceMappingURL=PayGiftModel.js.map
