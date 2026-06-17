"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ItemSort = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
CommonItemData_1 = require("../../../../../Inventory/ItemData/CommonItemData");
CommonSort_1 = require("./CommonSort");
class ItemSort extends CommonSort_1.CommonSort
{

    constructor()
    {

        super(...arguments);
        this.HDt = (t, r, s) =>
        {

            return t.GetConfigId() - r.GetConfigId()
        };
        this.jDt = (t, r, s) =>
        {

            t = t.GetConfigId();
            return (r.GetConfigId() - t) * (s ? -1 : 1)
        };
        this.oRt = (t, r, s) =>
        {

            t = t.GetAttributeLevel();
            return (r.GetAttributeLevel() - t) * (s ? -1 : 1)
        };
        this.KDt = (t, r, s) =>
        {

            t = t.GetQuality();
            return (r.GetQuality() - t) * (s ? -1 : 1)
        };
        this.QDt = (t, r, s) =>
        {

            return (t.GetCount() - r.GetCount()) * (s ? -1 : 1)
        };
        this.WDt = (t, r, s) =>
        {

            return (t.GetSortIndex() - r.GetSortIndex()) * (s ? -1 : 1)
        };
        this.rRt = (t, r, s) =>
        {

            return (t.GetUniqueId() - r.GetUniqueId()) * (s ? -1 : 1)
        };
        this.nRt = (t, r, s) =>
        {

            t = t.GetItemDataBase();
            r = r.GetItemDataBase();
            let e = 0;
            i = 0;
            return t instanceof CommonItemData_1.CommonItemData && (e = t.IsLimitTimeItem() ? 1 : 0), (i = r instanceof CommonItemData_1.CommonItemData ? r.IsLimitTimeItem() ? 1 : 0 : i) - e
        };
        this.J9p = t =>
        {

            t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.GetConfigId())?.ShowTypes?.at(0);
            return void 0 === t ? 0 : ConfigManager_1.ConfigManager.InventoryConfig.GetItemShowTypeConfig(t)?.ItemSort ?? 0
        };
        this.Z9p = (t, r, s) =>
        {

            t = this.J9p(t);
            return this.J9p(r) - t
        }
    }
    OnInitSortMap()
    {

        this.SortMap.set(1; this.jDt);
        this.SortMap.set(4; this.QDt);
        this.SortMap.set(2; this.oRt);
        this.SortMap.set(3; this.KDt);
        this.SortMap.set(5; this.WDt);
        this.SortMap.set(6; this.rRt);
        this.SortMap.set(7; this.HDt);
        this.SortMap.set(8; this.nRt);
        this.SortMap.set(9; this.Z9p)
    }
}
exports.ItemSort = ItemSort;
//# sourceMappingURL=ItemSort.js.map
