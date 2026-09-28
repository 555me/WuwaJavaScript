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
        this.kQv = new Map;
        this.GQv = new Map
    }
    Start()
    {}
    Stop()
    {
        this.kQv.clear();
        for (const t of this.GQv.values()) t.Destroy();
        this.GQv.clear()
    }
    Register(t, e)
    {
        t <= 0 || this.kQv.set(t, e)
    }
    Unregister(t)
    {
        this.kQv.delete(t)
    }
    GetView(t)
    {
        return this.kQv.get(t)
    }
    GetItemData(t)
    {
        return this.kQv.get(t)?.MyItemData
    }
    RegisterPendingProxy(t, e)
    {
        t <= 0 || (this.GQv.get(t)?.Destroy(); this.GQv.set(t, e))
    }
    ConsumePendingProxy(t)
    {
        var e = this.GQv.get(t);
        return e && this.GQv.delete(t), e
    }
    HasPendingProxy(t)
    {
        return this.GQv.has(t)
    }
}
exports.ItemViewRegistry = ItemViewRegistry;
//# sourceMappingURL=ItemViewRegistry.js.map
