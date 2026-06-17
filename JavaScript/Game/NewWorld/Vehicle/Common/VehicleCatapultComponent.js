"use strict";
var VehicleCatapultComponent_1, __decorate = this && this.__decorate || function (t, e, i, h) {
    var a, s = arguments.length,
        o = s < 3 ? e : null === h ? h = Object.getOwnPropertyDescriptor(e, i) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, h);
    else
        for (var n = t.length - 1; 0 <= n; n--)(a = t[n]) && (o = (s < 3 ? a(o) : 3 < s ? a(e, i, o) : a(e, i)) ||
            o);
    return 3 < s && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleCatapultComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    BigJumpUnit_1 = require("../../Character/Common/Component/Move/BigJumpUnit");
let VehicleCatapultComponent = VehicleCatapultComponent_1 = class VehicleCatapultComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.ActorComp = void 0, this.MoveComp = void 0, this.RunTime = -0, this
                .CatapultUnit = void 0, this.DisableKey = void 0, this.DisableUeMovementKey = void 0, this
                .TakeOverMove = !1, this.qmp = !1, this.gF0 = !1, this.fK0 = !1, this.OnLeaveVehicleWrapper = (t,
                e) => {
                    e || this.StopCatapult()
                }
        }
        static get Dependencies() {
            return [251, 253]
        }
        OnInitData() {
            return this.CatapultUnit = new BigJumpUnit_1.BigJumpUnit, !0
        }
        OnStart() {
            return this.ActorComp = this.Entity.GetComponent(251), this.MoveComp = this.Entity.GetComponent(253),
                this.DisableKey = this.Disable("[VehicleCatapult.OnStart] 默认Disable"), "Motorcycle" === this.Entity
                ?.GetComponent(250)
                ?.VehicleType && EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnVehicleBeenLeaved, this.OnLeaveVehicleWrapper), !0
        }
        OnEnd() {
            return "Motorcycle" === this.Entity?.GetComponent(250)
                ?.VehicleType && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnVehicleBeenLeaved, this.OnLeaveVehicleWrapper), !0
        }
        OnEnable() {
            super.OnEnable(), this.MoveComp?.VehicleMovement?.EnableFixFlyMode(!0, 1)
        }
        OnDisable(t) {
            super.OnDisable(t), this.MoveComp?.VehicleMovement?.EnableFixFlyMode(!1, 1)
        }
        OnTick(t) {
            var e;
            t < MathUtils_1.MathUtils.SmallNumber || (t = Math.min(50, t) * MathUtils_1.MathUtils
                .MillisecondToSecond, this.gF0 ? (e = Math.min(this.CatapultUnit.TimeLength, this.RunTime + t),
                    this.CatapultUnit.GetLocation(e, VehicleCatapultComponent_1.TmpVector), this.TakeOverMove ?
                    (this.CatapultUnit.GetQuat(e, VehicleCatapultComponent_1.TmpQuat), this.ActorComp
                        .SetActorLocationAndRotation(VehicleCatapultComponent_1.TmpVector.ToUeVector(),
                            VehicleCatapultComponent_1.TmpQuat.ToUeQuat()
                            .Rotator(), "VehicleCatapult", !1)) : this.ActorComp.SetActorLocation(
                        VehicleCatapultComponent_1.TmpVector.ToUeVector(), "VehicleCatapult", !1)) : (this
                    .CatapultUnit.GetOffset(this.RunTime, t, VehicleCatapultComponent_1.TmpVector), this
                    .TakeOverMove ? (this.CatapultUnit.GetQuatOffset(this.RunTime, t, VehicleCatapultComponent_1
                        .TmpQuat), this.ActorComp.AddActorWorldOffsetAndQuat(VehicleCatapultComponent_1
                        .TmpVector.ToUeVector(), VehicleCatapultComponent_1.TmpQuat.ToUeQuat(),
                        "VehicleCatapult", !0)) : this.ActorComp.AddActorWorldOffset(VehicleCatapultComponent_1
                        .TmpVector.ToUeVector(), "VehicleCatapult", !0)), this.RunTime += t, this.TakeOverMove ?
                (this.CatapultUnit.GetSpeed(this.RunTime, VehicleCatapultComponent_1.TmpVector), this.MoveComp
                    .SetForceSpeed(VehicleCatapultComponent_1.TmpVector)) : this.qmp || (
                    VehicleCatapultComponent_1.TmpVector.DeepCopy(this.ActorComp.ActorVelocityProxy),
                    GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.ActorComp,
                        VehicleCatapultComponent_1.TmpVector) < 0 && (GravityUtils_1.GravityUtils
                        .SetZnInGravityForActor(this.ActorComp, VehicleCatapultComponent_1.TmpVector, 0), this
                        .MoveComp.SetForceSpeed(VehicleCatapultComponent_1.TmpVector))), this.RunTime >= this
                .CatapultUnit.TimeLength && (this.gF0 ? (this.CatapultUnit.GetLocation(this.CatapultUnit
                            .TimeLength, VehicleCatapultComponent_1.TmpVector), Log_1.Log.CheckDebug() && Log_1
                        .Log.Debug("Test", 6, "CatapultFinish", ["Target", VehicleCatapultComponent_1
                            .TmpVector], ["Current", this.ActorComp.ActorLocationProxy]),
                        VehicleCatapultComponent_1.TmpVector.SubtractionEqual(this.ActorComp
                        .ActorLocationProxy), this.fK0 = VehicleCatapultComponent_1.TmpVector.SizeSquared() <=
                        100) : this.fK0 = !0, this.DisableKey = this.Disable(
                        "[VehicleCatapult.OnTick] Catapult结束"), void 0 !== this.DisableUeMovementKey && (this
                        .Entity.GetComponent(263)
                        ?.Enable(this.DisableUeMovementKey, "Catapult"), this.DisableUeMovementKey = void 0),
                    Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 6, "StopCatapult", ["Actor", this
                    .ActorComp.Actor.GetName()
                ], ["CatapultUnit", this.CatapultUnit]))
        }
        SetConfig(t, e, i, h, a = "", s = BigJumpUnit_1.DEFAULT_GRAVITY, o = void 0, n, l = "") {
            this.CatapultUnit.SetAll(t, e, i, h, a, s, o, n, l, this.ActorComp?.ActorQuatProxy)
        }
        StartCatapult(t = !1, e = !1, i = !1) {
            this.qmp = e, this.gF0 = i, this.fK0 = !1, this.CatapultUnit.SetStartPoint(this.ActorComp
                    .ActorLocationProxy), this.CatapultUnit.Init(), this.RunTime = 0, this.DisableKey && (this
                    .Enable(this.DisableKey, "VehicleCatapult.StartCatapult"), this.DisableKey = void 0), (this
                    .TakeOverMove = t) && (void 0 === this.DisableUeMovementKey && (this.DisableUeMovementKey = this
                    .Entity.GetComponent(263)
                    ?.Disable("Catapult")), this.MoveComp.SetMotorSubState(3)), Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Movement", 6, "StartCatapult", ["Actor", this.ActorComp.Actor.GetName()], ["CatapultUnit",
                    this.CatapultUnit
                ])
        }
        GetCatapultUnit() {
            return this.CatapultUnit
        }
        GetHasReachedTarget() {
            return this.fK0
        }
        StopCatapult() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 6, "StopCatapult", ["Actor", this.ActorComp.Actor
                .GetName()
            ], ["CatapultUnit", this.CatapultUnit]), this.CatapultUnit && (this.RunTime = this.CatapultUnit
                .TimeLength + 1), this.DisableKey || (this.DisableKey = this.Disable(
                "[VehicleCatapult.OnTick] Catapult打断"))
        }
    };
VehicleCatapultComponent.TmpVector = Vector_1.Vector.Create(), VehicleCatapultComponent.TmpQuat = Quat_1.Quat.Create(),
    VehicleCatapultComponent = VehicleCatapultComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(
        338)], VehicleCatapultComponent), exports.VehicleCatapultComponent = VehicleCatapultComponent;
//# sourceMappingURL=VehicleCatapultComponent.js.map
