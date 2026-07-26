"use strict";
var __decorate = this && this.__decorate || function (t, i, s, e)
{
    var h;
    n = arguments.length;
    o = n < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, s, e);
    else
        for (var r = t.length - 1; 0 <= r; r--)(h = t[r]) && (o = (n < 3 ? h(o) : 3 < n ? h(i, s, o) : h(i, s)) || o);
    return 3 < n && o && Object.defineProperty(i, s, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EntityCapabilityHostComponent = void 0;
const EntityComponent_1 = require("../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../Core/Entity/RegisterComponent");
CapabilityHostImpl_1 = require("./CapabilityHostImpl");
let EntityCapabilityHostComponent = class EntityCapabilityHostComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Em0 = new CapabilityHostImpl_1.CapabilityHostImpl(
        {
            Id: () => "Entity#" + this.Entity.Id,
            IsValid: () => this.Active,
            GetBoundActor: () => this.Entity.GetComponent(1)?.Owner
        });
        this.GetId = this.Em0.GetId.bind(this.Em0);
        this.IsValid = this.Em0.IsValid.bind(this.Em0);
        this.GetBoundActor = this.Em0.GetBoundActor.bind(this.Em0);
        this.AddCapabilityData = this.Em0.AddCapabilityData.bind(this.Em0);
        this.GetCapabilityData = this.Em0.GetCapabilityData.bind(this.Em0);
        this.GetOrAddCapabilityData = this.Em0.GetOrAddCapabilityData.bind(this.Em0);
        this.HasCapabilityData = this.Em0.HasCapabilityData.bind(this.Em0);
        this.AddCapability = this.Em0.AddCapability.bind(this.Em0);
        this.RemoveCapability = this.Em0.RemoveCapability.bind(this.Em0);
        this.GetCapabilities = this.Em0.GetCapabilities.bind(this.Em0);
        this.GetCapability = this.Em0.GetCapability.bind(this.Em0);
        this.BlockCapabilities = this.Em0.BlockCapabilities.bind(this.Em0);
        this.UnblockCapabilities = this.Em0.UnblockCapabilities.bind(this.Em0);
        this.IsCapabilityState = this.Em0.IsCapabilityState.bind(this.Em0)
    }
    OnStart()
    {
        return this.Em0.Register(), !0
    }
    OnEnd()
    {
        return this.Em0.Unregister(), !0
    }
    OnTick(t)
    {
        this.Em0.TickOutside(t)
    }
};
EntityCapabilityHostComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(373)], EntityCapabilityHostComponent);
exports.EntityCapabilityHostComponent = EntityCapabilityHostComponent;
//# sourceMappingURL=EntityCapabilityHostComponent.js.map
