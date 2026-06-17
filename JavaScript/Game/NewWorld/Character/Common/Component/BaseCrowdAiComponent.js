"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o) {
    var n, s = arguments.length,
        r = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(n = t[h]) && (r = (s < 3 ? n(r) : 3 < s ? n(e, i, r) : n(e, i)) ||
            r);
    return 3 < s && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BaseCrowdAiComponent = void 0;
const UE = require("ue"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    motorCollisionTag = new UE.FName("DitherCollisionShape"),
    MONSTER_EXTRA_RADIUS = 30,
    NPC_EXTRA_RADIUS = 10,
    DEFAULT_MIN_RADIUS = 1;
let BaseCrowdAiComponent = class BaseCrowdAiComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.DisableKey = void 0, this.BoidComponent = void 0,
            this.OnEnableCrowdAiSystemWrapper = t => {
                this.OnEnableCrowdAiSystem(t)
            }, this.OnClearWorld = () => {
                this.BoidComponent?.K2_DestroyComponent(this.ActorComp?.Owner), this.BoidComponent = void 0
            }
    }
    OnStart() {
        return this.ActorComp = this.Entity.GetComponent(1), ControllerHolder_1.ControllerHolder
            .CrowdAiController.IsCrowdAiEnable ? this.TryInitBoidComponent() : this.DisableKey = this.Disable(
                "[BaseCrowdAiComp.OnStart] 默认Disable"), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .ClearWorld, this.OnClearWorld), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnEnableCrowdAiSystem, this.OnEnableCrowdAiSystemWrapper), !0
    }
    OnEnd() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearWorld, this.OnClearWorld),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnableCrowdAiSystem, this
                .OnEnableCrowdAiSystemWrapper), !0
    }
    OnDisable(t) {
        this.BoidComponent?.EnableBoidCollision(!1)
    }
    OnEnable() {
        this.TryInitBoidComponent(), this.BoidComponent?.EnableBoidCollision(!0)
    }
    TryInitBoidComponent() {
        this.BoidComponent?.IsValid() || this.CheckNeedCreateBoidComp() && (this.BoidComponent = this
            .FindOrAddBoidComponent(), this.BoidComponent?.IsValid()) && (this.OnBoidComponentCreated(),
            this.BoidComponent.EnableBoidCollision(!0))
    }
    CheckNeedCreateBoidComp() {
        var t = this.Entity.GetComponent(0);
        if (!t?.IsSceneItem()) return !0;
        t = t.GetPbEntityInitData();
        if (!t) return !1;
        t = (0, IComponent_1.getComponent)(t.ComponentsData, "ExtraRangeComponent");
        if (!t?.ExtraRangeConfigs.length) return !1;
        let e = 0,
            i = 0;
        for (const o of t.ExtraRangeConfigs) e = Math.max(o.CylinderRange.Radius, e), i = Math.max(o
            .CylinderRange.Height, i);
        return e > DEFAULT_MIN_RADIUS && i > DEFAULT_MIN_RADIUS
    }
    OnBoidComponentCreated() {
        var t = this.Entity.GetComponent(0),
            o = this.Entity.GetComponent(250);
        if ("Motorcycle" === o?.VehicleType) this.BoidComponent.ShapeCollisionTagName = motorCollisionTag, this
            .BoidComponent.InitializeShapeBoids();
        else if (t?.IsMonster() || t?.IsNpc()) o = this.Entity.GetComponent(2)
            .Actor.CapsuleComponent.CapsuleRadius + (t?.IsMonster() ? MONSTER_EXTRA_RADIUS : NPC_EXTRA_RADIUS),
            this.BoidComponent.Radius = o, this.BoidComponent.ExtrusionRadius = o;
        else if (t?.IsSceneItem()) {
            var o = t.GetPbEntityInitData(),
                t = (0, IComponent_1.getComponent)(o.ComponentsData, "ExtraRangeComponent"),
                n = this.Entity.GetComponent(218);
            let e = DEFAULT_MIN_RADIUS,
                i = DEFAULT_MIN_RADIUS;
            this.BoidComponent.Radius = DEFAULT_MIN_RADIUS, this.BoidComponent.HalfHeight = DEFAULT_MIN_RADIUS,
                this.BoidComponent.ExtrusionRadius = DEFAULT_MIN_RADIUS;
            var s = [];
            for (const _ of t.ExtraRangeConfigs) {
                var r = _.CylinderRange.Radius,
                    h = _.CylinderRange.Height;
                MathUtils_1.MathUtils.CommonTempVector.FromConfigVector(_.CylinderRange.Center), e = Math.max(e,
                    r), i = Math.max(i, h);
                let t = void 0;
                MathUtils_1.MathUtils.CommonTempVector.IsNearlyZero() ? (e = Math.max(e, r), i = Math.max(i,
                    h)) : t = n.Owner?.AddComponentByClass(UE.CapsuleComponent.StaticClass(), !1, MathUtils_1
                        .MathUtils.DefaultTransform, !1), t?.IsValid() ? (t.CapsuleRadius = r, t
                        .CapsuleHalfHeight = h / 2, t.D_K2_SetRelativeLocation(MathUtils_1.MathUtils
                            .CommonTempVector.ToUeVector(), !1, void 0, !1), t.ComponentTags.Add(
                            motorCollisionTag), s.push(t)) : (this.BoidComponent.Radius = e, this.BoidComponent
                        .HalfHeight = i / 2, this.BoidComponent.ExtrusionRadius = e)
            }
            if (s.length) {
                this.BoidComponent.ShapeCollisionTagName = motorCollisionTag, this.BoidComponent
                    .InitializeShapeBoids();
                for (const a of s) a.K2_DestroyComponent(n.Owner)
            }
        }
    }
    FindOrAddBoidComponent() {
        if (this.ActorComp?.Owner?.IsValid()) {
            let t = this.ActorComp.Owner.GetComponentByClass(UE.KuroCrowdAiBoidComponent.StaticClass());
            return t = t?.IsValid() ? t : this.ActorComp.Owner.AddComponentByClass(UE.KuroCrowdAiBoidComponent
                .StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1)
        }
    }
    OnEnableCrowdAiSystem(t) {
        t && this.DisableKey ? (this.Enable(this.DisableKey, "BaseCrowdAiComp.OnEnableCrowdAiSystem"), this
            .DisableKey = void 0) : t || this.DisableKey || (this.DisableKey = this.Disable(
            "BaseCrowdAiComp.OnDisableCrowdAiSystem"))
    }
};
BaseCrowdAiComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(343)], BaseCrowdAiComponent), exports
    .BaseCrowdAiComponent = BaseCrowdAiComponent;
//# sourceMappingURL=BaseCrowdAiComponent.js.map
