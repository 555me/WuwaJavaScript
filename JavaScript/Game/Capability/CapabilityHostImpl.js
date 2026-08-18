"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CapabilityHostImpl = void 0;
const ControllerHolder_1 = require("../Manager/ControllerHolder");
class CapabilityHostImpl
{
    constructor(t)
    {
        this.AU = t;
        this.K$0 = new Map;
        this.Q$0 = new Map
    }
    GetId()
    {
        return "function" == typeof this.AU.Id ? this.AU.Id() : this.AU.Id
    }
    IsValid()
    {
        return this.AU.IsValid?.() ?? !0
    }
    GetBoundActor()
    {
        return this.AU.GetBoundActor?.()
    }
    AddCapabilityData(t)
    {
        var r;
        return this.K$0.has(t) ? this.K$0.get(t) : (r = new t(this); this.K$0.set(t, r), r.OnAdded(), r)
    }
    GetCapabilityData(t)
    {
        t = this.K$0.get(t);
        return void 0 === t ? void 0 : t
    }
    GetOrAddCapabilityData(t)
    {
        return this.GetCapabilityData(t) ?? this.AddCapabilityData(t)
    }
    HasCapabilityData(t)
    {
        return this.K$0.has(t)
    }
    AddCapability(t)
    {
        var r = this.Q$0.get(t);
        return r || (r = new t(this); this.Q$0.set(t, r); r.Setup(), r.InternalMarkSetupDone(), ControllerHolder_1.ControllerHolder.CapabilityController.OnCapabilityAdded(r), r)
    }
    RemoveCapability(t)
    {
        var r = this.Q$0.get(t);
        return !!r && (this.Q$0.delete(t), ControllerHolder_1.ControllerHolder.CapabilityController.OnCapabilityRemoved(r), r.IsActive() && (r.OnDeactivated(), r.InternalSetDeactivated()), !0)
    }
    GetCapabilities()
    {
        return this.Q$0
    }
    GetCapability(t)
    {
        return this.Q$0.get(t)
    }
    BlockCapabilities(t, r)
    {
        for (const i of this.Q$0.values()) i.GetConfig().Tags.includes(t) && (i.InternalAddBlock(
        {
            Tag: t,
            Instigator: r
        }), ControllerHolder_1.ControllerHolder.CapabilityController.OnCapabilityBlocked(i, t), i.IsActive()) && (i.OnDeactivated(), i.InternalSetDeactivated())
    }
    UnblockCapabilities(t, r)
    {
        for (const i of this.Q$0.values()) i.GetConfig().Tags.includes(t) && (i.InternalRemoveBlock(t, r), i.IsBlocked() || ControllerHolder_1.ControllerHolder.CapabilityController.OnCapabilityUnblocked(i, t))
    }
    IsCapabilityState(t, r)
    {
        return t.GetState() === r
    }
    Register()
    {
        ControllerHolder_1.ControllerHolder.CapabilityController.RegisterGameObject(this)
    }
    Unregister()
    {
        for (const t of this.Q$0.values()) ControllerHolder_1.ControllerHolder.CapabilityController.OnCapabilityRemoved(t), t.IsActive() && (t.OnDeactivated(), t.InternalSetDeactivated());
        this.Q$0.clear();
        this.K$0.forEach(t =>
        {
            t.OnRemoved()
        });
        this.K$0.clear(), ControllerHolder_1.ControllerHolder.CapabilityController.UnregisterGameObject(this)
    }
    TickOutside(t)
    {
        ControllerHolder_1.ControllerHolder.CapabilityController.TickHostDefaultGroup(this, t)
    }
    ClearObject()
    {
        return this.Unregister(), !0
    }
}
exports.CapabilityHostImpl = CapabilityHostImpl;
//# sourceMappingURL=CapabilityHostImpl.js.map
