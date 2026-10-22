"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemViewRegistry = void 0;
class ItemViewRegistry
{
    constructor()
    {
        this.cXv = new Map;
        this.dXv = new Map
    }
    Start()
    {}
    Stop()
    {
        this.cXv.clear();
        for (const t of this.dXv.values()) t.Destroy();
        this.dXv.clear()
    }
    Register(t, e)
    {
        t <= 0 || this.cXv.set(t, e)
    }
    Unregister(t)
    {
        this.cXv.delete(t)
    }
    GetView(t)
    {
        return this.cXv.get(t)
    }
    GetItemData(t)
    {
        return this.cXv.get(t)?.MyItemData
    }
    RegisterPendingProxy(t, e)
    {
        t <= 0 || (this.dXv.get(t)?.Destroy(); this.dXv.set(t, e))
    }
    ConsumePendingProxy(t)
    {
        var e = this.dXv.get(t);
        return e && this.dXv.delete(t), e
    }
    HasPendingProxy(t)
    {
        return this.dXv.has(t)
    }
}
exports.ItemViewRegistry = ItemViewRegistry;
//# sourceMappingURL=ItemViewRegistry.js.map
