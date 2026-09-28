"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NormalInventoryDataProxy = exports.InventoryDataProxy = void 0;
class InventoryDataProxy
{
    constructor()
    {
        this.SelectedTypeIndex = 0
    }
    GetSelectedTypeIndex()
    {
        return this.SelectedTypeIndex
    }
    SetSelectedTypeIndex(t)
    {
        this.SelectedTypeIndex = t
    }
}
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
    SupportShowCurrency()
    {
        return !0
    }
    GetItemCountByConfigId(t, e)
    {
        return this.jio.GetItemCountByConfigIdBase(t, e)
    }
    GetCommonItemCount(t, e)
    {
        return this.jio.GetCommonItemCountBase(t, e)
    }
}
exports.NormalInventoryDataProxy = NormalInventoryDataProxy;
//# sourceMappingURL=InventoryDataProxy.js.map
