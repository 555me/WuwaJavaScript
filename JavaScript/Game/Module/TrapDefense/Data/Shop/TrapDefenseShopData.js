"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseShopData = void 0;
const TrapDefenseShopItemData_1 = require("./TrapDefenseShopItemData");
class TrapDefenseShopData {
    constructor() {
        this.ItemGoodsMap = new Map, this.BuffGoodsMap = new Map, this.ServerDataCache = void 0, this
            .TotalRefreshCount = 0, this.RemainingRefreshCount = 0, this.RefreshCost = 0, this.SortGoods = (t,
            e) => {
                var s, a;
                return t.Disable !== e.Disable ? t.Disable ? 1 : -1 : (s = (t.CurrentPrice || 1) / (t
                        .OriginalPrice || 1)) != (a = (e.CurrentPrice || 1) / (e.OriginalPrice || 1)) ? s - a : t
                    .QualityId !== e.QualityId ? e.QualityId - t.QualityId : t.Id - e.Id
            }
    }
    get ItemGoodsList() {
        return Array.from(this.ItemGoodsMap.values())
    }
    get BuffGoodsList() {
        return Array.from(this.BuffGoodsMap.values())
    }
    static Create() {
        var t = new TrapDefenseShopData;
        return t.AU(), t
    }
    UpdateByServerData(t) {
        this.ServerDataCache = t, this.TryUpdateData()
    }
    TryUpdateData() {
        if (this.ServerDataCache) {
            var t, e, s, a = this.ServerDataCache,
                i = (this.TotalRefreshCount = a.B7u, this.RemainingRefreshCount = a.U7u, this.RefreshCost = a.fm1,
                    new Map),
                r = new Map;
            for (const h of a.Szc) h.Izc ? (this.ItemGoodsMap.has(h.Izc.bzc) ? this.ItemGoodsMap.get(h.Izc.bzc)
                .Update(h) : (t = TrapDefenseShopItemData_1.TrapDefenseShopItemData.Create(h), this.ItemGoodsMap
                    .set(t.Id, t)), i.set(h.Izc.bzc, !0)) : h.Tzc && (this.BuffGoodsMap.has(h.Tzc.wzc) ? this
                .BuffGoodsMap.get(h.Tzc.wzc)
                .Update(h) : (t = TrapDefenseShopItemData_1.TrapDefenseShopBuffData.Create(h), this.BuffGoodsMap
                    .set(t.Id, t)), r.set(h.Tzc.wzc, !0));
            for ([e] of this.ItemGoodsMap) i.has(e) || this.ItemGoodsMap.delete(e);
            for ([s] of this.BuffGoodsMap) r.has(s) || this.BuffGoodsMap.delete(s);
            this.ServerDataCache = void 0
        }
    }
    AU() {}
}
exports.TrapDefenseShopData = TrapDefenseShopData;
//# sourceMappingURL=TrapDefenseShopData.js.map
