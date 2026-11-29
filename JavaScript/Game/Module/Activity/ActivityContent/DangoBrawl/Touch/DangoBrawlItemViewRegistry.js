"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlItemViewRegistry = void 0;
class DangoBrawlItemViewRegistry
{
    constructor()
    {
        this.cXv = new Map;
        this.onM = new Map;
        this.dXv = new Map;
        this.nnM = new Map;
        this.rXv = new Map;
        this.snM = void 0
    }
    Start()
    {}
    Stop()
    {
        this.cXv.clear();
        this.onM.clear();
        for (const t of this.dXv.values()) t.Destroy();
        this.dXv.clear();
        this.nnM.clear();
        this.rXv.clear();
        this.snM = void 0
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
    RegisterBackpackView(t)
    {
        this.snM = t
    }
    UnregisterBackpackView(t)
    {
        this.snM === t && (this.snM = void 0)
    }
    GetBackpackView()
    {
        return this.snM
    }
    RegisterItemZone(t, e)
    {
        this.nnM.set(t, e)
    }
    UnregisterItemZone(t)
    {
        this.nnM.delete(t)
    }
    GetItemZone(t)
    {
        return this.nnM.get(t)
    }
    RegisterLineOwner(t, e)
    {
        t <= 0 || this.onM.set(t, e)
    }
    UnregisterLineOwner(t, e)
    {
        this.onM.get(t) === e && this.onM.delete(t)
    }
    GetLineOwner(t)
    {
        return this.onM.get(t)
    }
    RegisterPendingProxy(t, e)
    {
        var i;
        t <= 0 || (void 0 !== (i = this.dXv.get(t)) && i.Destroy(); this.dXv.set(t, e))
    }
    ConsumePendingProxy(t)
    {
        var e = this.dXv.get(t);
        if (void 0 !== e) return this.dXv.delete(t), e
    }
    HasPendingProxy(t)
    {
        return this.dXv.has(t)
    }
    SetProxyTemplate(t, e)
    {
        this.rXv.set(t, e)
    }
    GetProxyTemplate(t)
    {
        return this.rXv.get(t)
    }
}
exports.DangoBrawlItemViewRegistry = DangoBrawlItemViewRegistry;
//# sourceMappingURL=DangoBrawlItemViewRegistry.js.map
