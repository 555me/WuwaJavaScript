"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallInventoryData = void 0;
const CommonItemData_1 = require("../../Inventory/ItemData/CommonItemData");
class RecallInventoryData
{
    constructor()
    {
        this.ulv = new Map;
        this._jd = new Map;
        this.hPv = new Set
    }
    InitFromFullSnapshot(t)
    {
        this.ulv.clear();
        this._jd.clear();
        for (const e of t) this.SetItem(e.ItemId, e.Count)
    }
    SetItem(t, e)
    {
        var s = new CommonItemData_1.CommonItemData(t, 0, e, 0);
        this.ulv.set(t, s);
        this._jd.set(t, e)
    }
    RemoveItem(t)
    {
        this.ulv.delete(t);
        this._jd.delete(t)
    }
    Clear()
    {
        this.ulv.clear();
        this._jd.clear()
    }
    GetCount(t)
    {
        return this._jd.get(t) ?? 0
    }
    IsEmpty()
    {
        return 0 === this.ulv.size
    }
    GetItemDataBaseSetByMainType(t)
    {
        var e = new Set;
        for (const s of this.ulv.values()) s.GetMainType() === t && e.add(s);
        return e
    }
    GetAvailableMainTypes()
    {
        return 0 < this.hPv.size || (this.hPv.add(1); this.hPv.add(5); this.hPv.add(6); this.hPv.add(7));
        this.hPv
    }
}
exports.RecallInventoryData = RecallInventoryData;
//# sourceMappingURL=RecallInventoryData.js.map
