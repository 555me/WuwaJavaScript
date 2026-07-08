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
        this.anv = new Map;
        this._jd = new Map
    }
    InitFromFullSnapshot(t)
    {
        this.anv.clear();
        this._jd.clear();
        for (const e of t) this.SetItem(e.ItemId, e.Count)
    }
    SetItem(t, e)
    {
        var s = new CommonItemData_1.CommonItemData(t, 0, e, 0);
        this.anv.set(t, s);
        this._jd.set(t, e)
    }
    RemoveItem(t)
    {
        this.anv.delete(t);
        this._jd.delete(t)
    }
    Clear()
    {
        this.anv.clear();
        this._jd.clear()
    }
    GetCount(t)
    {
        return this._jd.get(t) ?? 0
    }
    IsEmpty()
    {
        return 0 === this.anv.size
    }
    GetItemDataBaseSetByMainType(t)
    {
        var e = new Set;
        for (const s of this.anv.values()) s.GetMainType() === t && e.add(s);
        return e
    }
    GetAvailableMainTypes()
    {
        var t = new Set;
        for (const s of this.anv.values())
        {
            var e = s.GetMainType();
            void 0 !== e && t.add(e)
        }
        return t
    }
}
exports.RecallInventoryData = RecallInventoryData;
//# sourceMappingURL=RecallInventoryData.js.map
