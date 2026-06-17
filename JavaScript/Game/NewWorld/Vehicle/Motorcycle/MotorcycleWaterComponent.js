"use strict";
var __decorate = this && this.__decorate || function (e, t, i, r) {
    var o, s = arguments.length,
        n = s < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, r);
    else
        for (var h = e.length - 1; 0 <= h; h--)(o = e[h]) && (n = (s < 3 ? o(n) : 3 < s ? o(t, i, n) : o(t, i)) ||
            n);
    return 3 < s && n && Object.defineProperty(t, i, n), n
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
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    MotorcycleTraceWaterCapability_1 = require("./MotorcycleTraceWaterCapability"),
    waterAreaDetectExtent = new UE.VectorDouble(MotorcycleTraceWaterCapability_1.FIVE_HUNDRED,
        MotorcycleTraceWaterCapability_1.FIVE_HUNDRED, 5e3),
    WATER_BOTTOM_TOLERANCE = 50,
    IMMERSION_DEPTH = -5,
    LEAVE_MOTOR_DEPTH = IMMERSION_DEPTH + 90,
    SEND_LEAVE_PERIOD = 1e3,
    WATER_COMP_DISABLE_REASON = "OnVehicleBeenEntered";
let MotorcycleWaterComponent = class MotorcycleWaterComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.TraceWaterCapability = void 0, this.ActorComp = void 0, this.MoveComp =
            void 0, this.TagComp = void 0, this.rka = !1, this.ika = 0, this._3m = 0, this.BKs = Vector_1.Vector
            .Create(), this.Rne = void 0, this.u3m = !1, this.ntg = e => {
                e.IsDriver && (void 0 !== this.Rne && this.Enable(this.Rne, WATER_COMP_DISABLE_REASON), this
                    .Rne = void 0)
            }, this.IVf = e => {
                e.IsDriver && (this.InSwimArea = !1, this.Immersion = !1, this.Rne = this.Disable(
                    WATER_COMP_DISABLE_REASON))
            }
    }
    static get Dependencies() {
        return [251, 253]
    }
    get Immersion() {
        return this.u3m
    }
    set Immersion(e) {
        this.u3m !== e && ((this.u3m = e) ? this.TagComp?.AddTag(1471383626) : this.TagComp?.RemoveTag(
            1471383626), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 6, "Motorcycle Immersion", [
            "v", e
        ])
    }
    get InSwimArea() {
        return this.rka
    }
    set InSwimArea(e) {
        this.rka !== e && (this.rka = e, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1
                    .EEventName.MotorcycleWaterAreaChange, e), 0 < ModelManager_1.ModelManager.SundryModel
                .GetModuleDebugLevel(MotorcycleTraceWaterCapability_1.MOTORCYCLE_WATER_DEBUG_KEY)) && Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Motor", 72, "MotorcycleWaterComponent.MotorcycleWaterAreaChange", [
                "InArea", e
            ])
    }
    oka() {
        var e;
        this.MoveComp && !this.MoveComp.IsStandardGravity ? (this.InSwimArea = !0, this.ika =
            MotorcycleTraceWaterCapability_1.FIVE_HUNDRED) : (e = (0, puerts_1.$ref)(0), this.InSwimArea =
            UE.NavigationSystemV1.D_NavigationGetWaterSurface(this.ActorComp.Owner, this.ActorComp
                .ActorLocation, waterAreaDetectExtent, e, this.ActorComp.Owner, void 0, this.ActorComp
                .VehicleOwner.CapsuleComponent.CapsuleHalfHeight + WATER_BOTTOM_TOLERANCE), this
            .InSwimArea ? (e = (0, puerts_1.$unref)(e), this.ika = e - this.ActorComp.ActorLocationProxy.Z +
                MotorcycleTraceWaterCapability_1.ONE_HUNDRED) : this.ika = 0)
    }
    OnStart() {
        return this.ActorComp = this.Entity.GetComponent(251), this.MoveComp = this.Entity.GetComponent(253),
            this.TagComp = this.Entity.GetComponent(221), this.TraceWaterCapability =
            new MotorcycleTraceWaterCapability_1.MotorcycleTraceWaterCapability(this.ActorComp), this
            .TraceWaterCapability.Activate(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1
                .EEventName.OnVehicleBeenEntered, this.ntg), EventSystem_1.EventSystem.AddWithTarget(this
                .Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.IVf), !0
    }
    OnEnd() {
        return this.ActorComp = void 0, this.MoveComp = void 0, this.TagComp = void 0, this.TraceWaterCapability
            ?.Deactivate(), this.TraceWaterCapability = void 0, EventSystem_1.EventSystem.RemoveWithTarget(this
                .Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.ntg), EventSystem_1.EventSystem
            .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.IVf), !0
    }
    OnTick(e) {
        var t, i = this.ActorComp;
        this.BKs.Equals(i.ActorLocationProxy, 1) || (this.BKs.DeepCopy(i.ActorLocationProxy), this.oka(), !this
            .InSwimArea || !this.TraceWaterCapability || 2 === this.MoveComp?.VehicleMovement
            ?.UpdatedPrimitive?.GetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel
                .KuroWater) || !(i = this.TraceWaterCapability.TraceWater(this.ika, IMMERSION_DEPTH))
            .FoundWater || this.TraceWaterCapability.CeilingCheck(i.MinWaterHeight) ? this.Immersion = !1 :
            i.MinWaterHeight > LEAVE_MOTOR_DEPTH ? this._3m <= Time_1.Time.Now && (this._3m = Time_1.Time
                .Now + SEND_LEAVE_PERIOD, (t = this.Entity.GetComponent(250)) && t.TryLeaveAllAtOnce(1,
                    MotorcycleTraceWaterCapability_1.MOTORCYCLE_WATER_DEBUG_KEY), ControllerHolder_1
                .ControllerHolder.CreatureController.SetEntityEnable(this.Entity, !1,
                    MotorcycleTraceWaterCapability_1.MOTORCYCLE_WATER_DEBUG_KEY, !0), this.Immersion = !1) :
            i.MinWaterHeight > IMMERSION_DEPTH ? this.Immersion = !0 : this.Immersion = !1)
    }
};
MotorcycleWaterComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(270)], MotorcycleWaterComponent),
    exports.MotorcycleWaterComponent = MotorcycleWaterComponent;
//# sourceMappingURL=MotorcycleWaterComponent.js.map
