"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NormalInventoryDataProxy = exports.InventoryDataProxy = void 0;
class InventoryDataProxy
{}
class NormalInventoryDataProxy extends(exports.InventoryDataProxy = InventoryDataProxy)
{
    constructor(t)
    {
        super();
        this.jio = t
    }
    GetOpenIdMainTypeConfig()
    {
        return this.jio.GetOpenIdMainTypeConfigBase()
    }
    GetItemDataBaseByMainType(t)
    {
        return this.jio.GetItemDataBaseByMainTypeBase(t)
    }
    GetInventoryItemGridCountByMainType(t)
    {
        return this.jio.GetInventoryItemGridCountByMainTypeBase(t)
    }
    IsNewCommonItem(t; e = 0)
    {
        return this.jio.IsNewCommonItemBase(t, e)
    }
    IsCommonItemHasRedDot(t; e = 0)
    {
        return this.jio.IsCommonItemHasRedDotBase(t, e)
    }
    GetItemCountByConfigId(t; e = 0)
    {
        return this.jio.GetItemCountByConfigIdBase(t, e)
    }
}
exports.NormalInventoryDataProxy = NormalInventoryDataProxy;
//# sourceMappingURL=InventoryDataProxy.js.map
