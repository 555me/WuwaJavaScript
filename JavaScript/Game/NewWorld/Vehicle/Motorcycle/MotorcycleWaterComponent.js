"use strict";
var __decorate = this && this.__decorate || function(e, t, r, i) {
    var o, s = arguments.length,
        n = s < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, r, i);
    else
        for (var _ = e.length - 1; 0 <= _; _--)(o = e[_]) && (n = (s < 3 ? o(n) : 3 < s ? o(t, r, n) : o(t, r)) || n);
    return 3 < s && n && Object.defineProperty(t, r, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleWaterComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    CharacterSwimComponent_1 = require("../../Character/Common/Component/CharacterSwimComponent"),
    TsBaseVehicle_1 = require("../TsBaseVehicle"),
    FIVE_HUNDRED_TO_FIND_SURFACE = 500,
    ONE_HUNDRED_TO_FIND_SURFACE = 100,
    waterAreaDetectExtent = new UE.VectorDouble(500, 500, 5e3),
    IMMERSION_DEPTH = -5,
    LEAVE_MOTOR_DEPTH = IMMERSION_DEPTH + 90,
    SEND_LEAVE_PERIOD = 1e3,
    PROFILE_DETECT_WATER_DEPTH = "MotorWaterTrace",
    tmpVector = Vector_1.Vector.Create();
let MotorcycleWaterComponent = class MotorcycleWaterComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.MoveComp = void 0, this.TagComp = void 0, this.Mao = void 0, this.rka = !1, this.ika = 0, this.$Fm = 0, this.Ype = !1, this.BKs = Vector_1.Vector.Create(), this.WFm = !1
    }
    static get Dependencies() {
        return [247, 249]
    }
    get Immersion() {
        return this.WFm
    }
    set Immersion(e) {
        this.WFm !== e && ((this.WFm = e) ? this.TagComp?.AddTag(1471383626) : this.TagComp?.RemoveTag(1471383626), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 6, "Motorcycle Immersion", ["v", e])
    }
    oka() {
        var e, t;
        this.MoveComp && !this.MoveComp.IsStandardGravity ? (this.rka = !0, this.ika = FIVE_HUNDRED_TO_FIND_SURFACE) : (e = (0, puerts_1.$ref)(0), t = !1, t = UE.NavigationSystemV1.D_NavigationGetWaterSurface(this.ActorComp.Owner, this.ActorComp.ActorLocation, waterAreaDetectExtent, e, this.ActorComp.Owner, void 0), (this.rka = t) ? (t = (0, puerts_1.$unref)(e), this.ika = t - this.ActorComp.ActorLocationProxy.Z + ONE_HUNDRED_TO_FIND_SURFACE) : this.ika = 0)
    }
    OnStart() {
        return this.ActorComp = this.Entity.GetComponent(247), this.MoveComp = this.Entity.GetComponent(249), this.TagComp = this.Entity.GetComponent(215), this.ewr(), !0
    }
    OnEnd() {
        return !0
    }
    OnTick(e) {
        var i = this.ActorComp;
        if (!this.BKs.Equals(i.ActorLocationProxy, 1))
            if (this.BKs.DeepCopy(i.ActorLocationProxy), this.oka(), this.rka) {
                tmpVector.DeepCopy(i.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i, tmpVector, this.ika), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.Mao, tmpVector), tmpVector.DeepCopy(i.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i, tmpVector, IMMERSION_DEPTH), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.Mao, tmpVector), TraceElementCommon_1.TraceElementCommon.SphereTrace(this.Mao, "MotorTrace");
                var o = TraceElementCommon_1.TraceElementCommon.SphereTrace(this.Mao, PROFILE_DETECT_WATER_DEPTH);
                let t = !1,
                    r = this.ika + 1;
                if (o) {
                    var s, n = this.Mao.HitResult,
                        _ = n.GetHitCount();
                    for (let e = 0; e < _; ++e) n.Actors.Get(e)?.IsValid() && (TraceElementCommon_1.TraceElementCommon.GetImpactPoint(n, e, tmpVector), tmpVector.SubtractionEqual(i.ActorLocationProxy), s = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.ActorComp, tmpVector), t = !0, r = Math.min(r, s))
                }!t || this.Uqf(r) ? this.Immersion = !1 : r > LEAVE_MOTOR_DEPTH ? this.$Fm <= Time_1.Time.Now && (this.$Fm = Time_1.Time.Now + SEND_LEAVE_PERIOD, (o = this.Entity.GetComponent(246)) && o.TryLeaveAllAtOnce(1, "MotorcycleWater"), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(this.Entity, !1, "MotorcycleWater", !0), this.Immersion = !1) : r > IMMERSION_DEPTH ? this.Immersion = !0 : this.Immersion = !1
            } else this.Immersion = !1
    }
    ewr() {
        this.Mao = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.Mao.WorldContextObject = this.ActorComp.Owner, this.Mao.Radius = 1, this.Mao.bIgnoreSelf = !0, this.Mao.bIsSingle = !1, this.Mao.SetDrawDebugTrace(this.Ype ? 2 : 0), this.Mao.DrawTime = .1, this.Mao.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Water), TraceElementCommon_1.TraceElementCommon.SetTraceColor(this.Mao, CharacterSwimComponent_1.CharacterSwimUtils.DebugColor3), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(this.Mao, CharacterSwimComponent_1.CharacterSwimUtils.DebugColor4)
    }
    Uqf(e) {
        var t = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace(),
            r = (t.WorldContextObject = this.ActorComp.Owner, t.Radius = 5, this.ActorComp);
        tmpVector.DeepCopy(r.ActorLocationProxy), TraceElementCommon_1.TraceElementCommon.SetStartLocation(t, tmpVector), tmpVector.DeepCopy(r.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(r, tmpVector, e), TraceElementCommon_1.TraceElementCommon.SetEndLocation(t, tmpVector), t.ActorsToIgnore.Empty();
        for (const n of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) t.ActorsToIgnore.Add(n);
        if (TraceElementCommon_1.TraceElementCommon.ShapeTrace(r.Actor.CapsuleComponent, t, PROFILE_DETECT_WATER_DEPTH, PROFILE_DETECT_WATER_DEPTH)) {
            var i = t.HitResult,
                o = i.GetHitCount();
            for (let e = 0; e < o; ++e) {
                var s = i.Components.Get(e);
                if (s && s.GetCollisionObjectType() !== QueryTypeDefine_1.KuroCollisionChannel.KuroWater) {
                    s = i.Actors.Get(e);
                    if (s?.IsValid() && !(s instanceof TsBaseCharacter_1.default || s instanceof TsBaseVehicle_1.default)) return !0
                }
            }
        }
        return !1
    }
};
MotorcycleWaterComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(266)], MotorcycleWaterComponent), exports.MotorcycleWaterComponent = MotorcycleWaterComponent;
//# sourceMappingURL=MotorcycleWaterComponent.js.map