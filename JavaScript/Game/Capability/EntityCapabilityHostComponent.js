"use strict";
var __decorate = this && this.__decorate || function (t, e, r, o) {
    var n, i = arguments.length,
        s = i < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, r) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, r, o);
    else
        for (var l = t.length - 1; 0 <= l; l--)(n = t[l]) && (s = (i < 3 ? n(s) : 3 < i ? n(e, r, s) : n(e, r)) ||
            s);
    return 3 < i && s && Object.defineProperty(e, r, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EntityCapabilityHostComponent = void 0;
const EntityComponent_1 = require("../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../Core/Entity/RegisterComponent"),
    ControllerHolder_1 = require("../../Game/Manager/ControllerHolder");
let EntityCapabilityHostComponent = class EntityCapabilityHostComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.n$0 = new Map, this.s$0 = []
    }
    GetBoundActor() {
        return this.Entity.GetComponent(1)
            ?.Owner
    }
    OnStart() {
        return ControllerHolder_1.ControllerHolder.CapabilityController.RegisterGameObject(this), !0
    }
    OnEnd() {
        return this._Gn(), !0
    }
    OnTick(t) {
        ControllerHolder_1.ControllerHolder.CapabilityController.TickHostDefaultGroup(this, t)
    }
    GetId() {
        return "Entity#" + this.Entity.Id
    }
    IsValid() {
        return this.Active
    }
    AddDataComponent(t) {
        var e;
        return this.n$0.has(t) ? this.n$0.get(t) : (e = new t(this), this.n$0.set(t, e), e.OnAdded(), e)
    }
    GetDataComponent(t) {
        t = this.n$0.get(t);
        return void 0 === t ? void 0 : t
    }
    GetOrAddDataComponent(t) {
        return this.GetDataComponent(t) ?? this.AddDataComponent(t)
    }
    HasDataComponent(t) {
        return this.n$0.has(t)
    }
    AddCapability(t) {
        for (const r of this.s$0)
            if (r.constructor === t) return r;
        var e = new t(this);
        return this.s$0.push(e), e.Setup(), e.InternalMarkSetupDone(), ControllerHolder_1.ControllerHolder
            .CapabilityController.OnCapabilityAdded(e), e
    }
    RemoveCapability(e) {
        for (let t = 0; t < this.s$0.length; ++t) {
            var r = this.s$0[t];
            if (r.constructor === e) return ControllerHolder_1.ControllerHolder.CapabilityController
                .OnCapabilityRemoved(r), r.IsActive() && (r.OnDeactivated(), r.InternalSetDeactivated()),
                this.s$0.splice(t, 1), !0
        }
        return !1
    }
    GetCapabilities() {
        return this.s$0
    }
    GetCapability(t) {
        for (const e of this.s$0)
            if (e.constructor === t) return e
    }
    BlockCapabilities(t, e) {
        for (const r of this.s$0) r.GetConfig()
            .Tags.includes(t) && (r.InternalAddBlock({
                    Tag: t,
                    Instigator: e
                }), ControllerHolder_1.ControllerHolder.CapabilityController.OnCapabilityBlocked(r, t), r
                .IsActive()) && (1 === r.GetConfig()
                .NetworkMode ? r.InternalSetQuiet(!0) : (r.OnDeactivated(), r.InternalSetDeactivated()))
    }
    UnblockCapabilities(t, e) {
        for (const r of this.s$0) r.GetConfig()
            .Tags.includes(t) && (r.InternalRemoveBlock(t, e), r.IsBlocked() || (r.InternalSetQuiet(!1),
                ControllerHolder_1.ControllerHolder.CapabilityController.OnCapabilityUnblocked(r, t)))
    }
    IsCapabilityState(t, e) {
        return t.GetState() === e
    }
    _Gn() {
        for (let t = this.s$0.length - 1; 0 <= t; --t) {
            var e = this.s$0[t];
            ControllerHolder_1.ControllerHolder.CapabilityController.OnCapabilityRemoved(e), e.IsActive() && (e
                .OnDeactivated(), e.InternalSetDeactivated())
        }
        this.s$0.length = 0, this.n$0.forEach(t => {
            t.OnRemoved()
        }), this.n$0.clear(), ControllerHolder_1.ControllerHolder.CapabilityController.UnregisterGameObject(
            this)
    }
};
EntityCapabilityHostComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(371)],
    EntityCapabilityHostComponent), exports.EntityCapabilityHostComponent = EntityCapabilityHostComponent;
//# sourceMappingURL=EntityCapabilityHostComponent.js.map
