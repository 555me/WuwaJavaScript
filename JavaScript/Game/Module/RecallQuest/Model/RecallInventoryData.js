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
        this.isv = new Map;
        this._jd = new Map;
        this.AEv = new Set
    }
    InitFromFullSnapshot(t)
    {
        this.isv.clear();
        this._jd.clear();
        for (const e of t) this.SetItem(e.ItemId, e.Count)
    }
    SetItem(t, e)
    {
        var s = new CommonItemData_1.CommonItemData(t, 0, e, 0);
        this.isv.set(t, s);
        this._jd.set(t, e)
    }
    RemoveItem(t)
    {
        this.isv.delete(t);
        this._jd.delete(t)
    }
    Clear()
    {
        this.isv.clear();
        this._jd.clear()
    }
    GetCount(t)
    {
        return this._jd.get(t) ?? 0
    }
    IsEmpty()
    {
        return 0 === this.isv.size
    }
    GetItemDataBaseSetByMainType(t)
    {
        var e = new Set;
        for (const s of this.isv.values()) s.GetMainType() === t && e.add(s);
        return e
    }
    GetAvailableMainTypes()
    {
        return 0 < this.AEv.size || (this.AEv.add(1); this.AEv.add(5); this.AEv.add(6); this.AEv.add(7));
        this.AEv
    }
}
exports.RecallInventoryData = RecallInventoryData;
//# sourceMappingURL=RecallInventoryData.js.map
