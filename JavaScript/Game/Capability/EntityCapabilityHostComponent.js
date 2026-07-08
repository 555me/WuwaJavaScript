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
        this.fm0 = new CapabilityHostImpl_1.CapabilityHostImpl(
        {
            Id: () => "Entity#" + this.Entity.Id,
            IsValid: () => this.Active,
            GetBoundActor: () => this.Entity.GetComponent(1)?.Owner
        });
        this.GetId = this.fm0.GetId.bind(this.fm0);
        this.IsValid = this.fm0.IsValid.bind(this.fm0);
        this.GetBoundActor = this.fm0.GetBoundActor.bind(this.fm0);
        this.AddCapabilityData = this.fm0.AddCapabilityData.bind(this.fm0);
        this.GetCapabilityData = this.fm0.GetCapabilityData.bind(this.fm0);
        this.GetOrAddCapabilityData = this.fm0.GetOrAddCapabilityData.bind(this.fm0);
        this.HasCapabilityData = this.fm0.HasCapabilityData.bind(this.fm0);
        this.AddCapability = this.fm0.AddCapability.bind(this.fm0);
        this.RemoveCapability = this.fm0.RemoveCapability.bind(this.fm0);
        this.GetCapabilities = this.fm0.GetCapabilities.bind(this.fm0);
        this.GetCapability = this.fm0.GetCapability.bind(this.fm0);
        this.BlockCapabilities = this.fm0.BlockCapabilities.bind(this.fm0);
        this.UnblockCapabilities = this.fm0.UnblockCapabilities.bind(this.fm0);
        this.IsCapabilityState = this.fm0.IsCapabilityState.bind(this.fm0)
    }
    OnStart()
    {
        return this.fm0.Register(), !0
    }
    OnEnd()
    {
        return this.fm0.Unregister(), !0
    }
    OnTick(t)
    {
        this.fm0.TickOutside(t)
    }
};
EntityCapabilityHostComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(373)], EntityCapabilityHostComponent);
exports.EntityCapabilityHostComponent = EntityCapabilityHostComponent;
//# sourceMappingURL=EntityCapabilityHostComponent.js.map
