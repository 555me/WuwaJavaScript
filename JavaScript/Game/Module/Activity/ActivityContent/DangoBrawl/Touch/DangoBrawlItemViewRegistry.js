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
        this.tjS = new Map;
        this.dXv = new Map;
        this.ijS = new Map;
        this.rXv = new Map;
        this.rjS = void 0
    }
    Start()
    {}
    Stop()
    {
        this.cXv.clear();
        this.tjS.clear();
        for (const t of this.dXv.values()) t.Destroy();
        this.dXv.clear();
        this.ijS.clear();
        this.rXv.clear();
        this.rjS = void 0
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
        this.rjS = t
    }
    UnregisterBackpackView(t)
    {
        this.rjS === t && (this.rjS = void 0)
    }
    GetBackpackView()
    {
        return this.rjS
    }
    RegisterItemZone(t, e)
    {
        this.ijS.set(t, e)
    }
    UnregisterItemZone(t)
    {
        this.ijS.delete(t)
    }
    GetItemZone(t)
    {
        return this.ijS.get(t)
    }
    RegisterLineOwner(t, e)
    {
        t <= 0 || this.tjS.set(t, e)
    }
    UnregisterLineOwner(t, e)
    {
        this.tjS.get(t) === e && this.tjS.delete(t)
    }
    GetLineOwner(t)
    {
        return this.tjS.get(t)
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
