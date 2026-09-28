"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallInventoryDataProxy = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
InventoryDataProxy_1 = require("../../Inventory/InventoryDataProxy");
class RecallInventoryDataProxy extends InventoryDataProxy_1.InventoryDataProxy
{
    constructor(e)
    {
        super();
        this.Pe = e
    }
    GetOpenIdMainTypeConfig()
    {
        const t = this.Pe.GetAvailableMainTypes();
        return (ConfigManager_1.ConfigManager.InventoryConfig.GetAllMainTypeConfig() ?? []).filter(e => e.bShowInInventoryView && t.has(e.Id)).sort((e, t) => e.SequenceId - t.SequenceId)
    }
    GetItemDataBaseByMainType(e)
    {
        return this.Pe.GetItemDataBaseSetByMainType(e)
    }
    GetInventoryItemGridCountByMainType(e)
    {
        return 0
    }
    SupportShowCurrency()
    {
        return !1
    }
    GetItemCountByConfigId(e, t)
    {
        return this.Pe.GetCount(e)
    }
    GetCommonItemCount(e, t)
    {
        return this.Pe.GetCount(e)
    }
}
exports.RecallInventoryDataProxy = RecallInventoryDataProxy;
//# sourceMappingURL=RecallInventoryDataProxy.js.map
