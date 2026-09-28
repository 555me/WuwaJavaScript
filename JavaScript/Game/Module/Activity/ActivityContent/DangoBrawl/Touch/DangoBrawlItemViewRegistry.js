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
        this.kQv = new Map;
        this.LUS = new Map;
        this.GQv = new Map;
        this.PUS = new Map;
        this.wQv = new Map;
        this.bUS = void 0
    }
    Start()
    {}
    Stop()
    {
        this.kQv.clear();
        this.LUS.clear();
        for (const t of this.GQv.values()) t.Destroy();
        this.GQv.clear();
        this.PUS.clear();
        this.wQv.clear();
        this.bUS = void 0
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
    RegisterBackpackView(t)
    {
        this.bUS = t
    }
    UnregisterBackpackView(t)
    {
        this.bUS === t && (this.bUS = void 0)
    }
    GetBackpackView()
    {
        return this.bUS
    }
    RegisterItemZone(t, e)
    {
        this.PUS.set(t, e)
    }
    UnregisterItemZone(t)
    {
        this.PUS.delete(t)
    }
    GetItemZone(t)
    {
        return this.PUS.get(t)
    }
    RegisterLineOwner(t, e)
    {
        t <= 0 || this.LUS.set(t, e)
    }
    UnregisterLineOwner(t, e)
    {
        this.LUS.get(t) === e && this.LUS.delete(t)
    }
    GetLineOwner(t)
    {
        return this.LUS.get(t)
    }
    RegisterPendingProxy(t, e)
    {
        var i;
        t <= 0 || (void 0 !== (i = this.GQv.get(t)) && i.Destroy(); this.GQv.set(t, e))
    }
    ConsumePendingProxy(t)
    {
        var e = this.GQv.get(t);
        if (void 0 !== e) return this.GQv.delete(t), e
    }
    HasPendingProxy(t)
    {
        return this.GQv.has(t)
    }
    SetProxyTemplate(t, e)
    {
        this.wQv.set(t, e)
    }
    GetProxyTemplate(t)
    {
        return this.wQv.get(t)
    }
}
exports.DangoBrawlItemViewRegistry = DangoBrawlItemViewRegistry;
//# sourceMappingURL=DangoBrawlItemViewRegistry.js.map
