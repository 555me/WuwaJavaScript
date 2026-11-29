"use strict";
var VehicleCatapultComponent_1;
__decorate = this && this.__decorate || function (t, e, i, h)
{
    var a;
    o = arguments.length;
    n = o < 3 ? e : null === h ? h = Object.getOwnPropertyDescriptor(e, i) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, h);
    else
        for (var s = t.length - 1; 0 <= s; s--)(a = t[s]) && (n = (o < 3 ? a(n) : 3 < o ? a(e, i, n) : a(e, i)) || n);
    return 3 < o && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VehicleCatapultComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GravityUtils_1 = require("../../../Utils/GravityUtils");
BigJumpUnit_1 = require("../../Character/Common/Component/Move/BigJumpUnit");
let VehicleCatapultComponent = VehicleCatapultComponent_1 = class VehicleCatapultComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.MoveComp = void 0;
        this.RunTime = -0;
        this.CatapultUnit = void 0;
        this.DisableKey = void 0;
        this.DisableUeMovementKey = void 0;
        this.rzv = !1;
        this.qmp = !1;
        this.YF0 = !1;
        this.wQ0 = !1;
        this.DebugDraw = !1;
        this.OnLeaveVehicleWrapper = (t, e) =>
        {
            e || this.StopCatapult()
        }
    }
    static get Dependencies()
    {
        return [259, 261]
    }
    get TakeOverMove()
    {
        return this.rzv
    }
    set TakeOverMove(t)
    {
        this.rzv !== t && (this.rzv = t; this.Active) && (t ? (void 0 === this.DisableUeMovementKey && (this.DisableUeMovementKey = this.Entity.GetComponent(272)?.Disable("Catapult")); this.MoveComp.SetMotorSubState(3)) : void 0 !== this.DisableUeMovementKey && (this.Entity.GetComponent(272)?.Enable(this.DisableUeMovementKey, "Catapult"); this.DisableUeMovementKey = void 0))
    }
    OnInitData()
    {
        return this.CatapultUnit = new BigJumpUnit_1.BigJumpUnit, !0
    }
    OnStart()
    {
        return this.ActorComp = this.Entity.GetComponent(259);
        this.MoveComp = this.Entity.GetComponent(261);
        this.DisableKey = this.Disable("[VehicleCatapult.OnStart] 默认Disable"), "Motorcycle" === this.Entity?.GetComponent(258)?.VehicleType && EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved; this.OnLeaveVehicleWrapper), !0
    }
    OnEnd()
    {
        return "Motorcycle" === this.Entity?.GetComponent(258)?.VehicleType && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved; this.OnLeaveVehicleWrapper), !0
    }
    OnEnable()
    {
        super.OnEnable();
        this.MoveComp?.VehicleMovement?.EnableFixFlyMode(!0, 1);
        this.TakeOverMove && (void 0 === this.DisableUeMovementKey && (this.DisableUeMovementKey = this.Entity.GetComponent(272)?.Disable("Catapult")); this.MoveComp.SetMotorSubState(3))
    }
    OnDisable(t)
    {
        super.OnDisable(t);
        this.MoveComp?.VehicleMovement?.EnableFixFlyMode(!1, 1), void 0 !== this.DisableUeMovementKey && (this.Entity.GetComponent(272)?.Enable(this.DisableUeMovementKey, "Catapult"); this.DisableUeMovementKey = void 0)
    }
    OnTick(t)
    {
        var e;
        t < MathUtils_1.MathUtils.SmallNumber || (t = Math.min(50, t) * MathUtils_1.MathUtils.MillisecondToSecond; this.YF0 ? (e = Math.min(this.CatapultUnit.TimeLength; this.RunTime + t); this.CatapultUnit.GetLocation(e, VehicleCatapultComponent_1.TmpVector); this.TakeOverMove ? (this.CatapultUnit.GetQuat(e, VehicleCatapultComponent_1.TmpQuat); this.ActorComp.SetActorLocationAndRotation(VehicleCatapultComponent_1.TmpVector.ToUeVector(), VehicleCatapultComponent_1.TmpQuat.ToUeQuat().Rotator(), "VehicleCatapult", !0)) : this.ActorComp.SetActorLocation(VehicleCatapultComponent_1.TmpVector.ToUeVector(), "VehicleCatapult", !0)) : (this.CatapultUnit.GetOffset(this.RunTime, t, VehicleCatapultComponent_1.TmpVector); this.TakeOverMove ? (this.CatapultUnit.GetQuatOffset(this.RunTime, t, VehicleCatapultComponent_1.TmpQuat); this.ActorComp.AddActorWorldOffsetAndQuat(VehicleCatapultComponent_1.TmpVector.ToUeVector(), VehicleCatapultComponent_1.TmpQuat.ToUeQuat(), "VehicleCatapult", !0)) : this.ActorComp.AddActorWorldOffset(VehicleCatapultComponent_1.TmpVector.ToUeVector(), "VehicleCatapult", !0)); this.RunTime += t; this.TakeOverMove ? (this.CatapultUnit.GetSpeed(this.RunTime, VehicleCatapultComponent_1.TmpVector); this.MoveComp.SetForceSpeed(VehicleCatapultComponent_1.TmpVector)) : this.qmp || (VehicleCatapultComponent_1.TmpVector.DeepCopy(this.ActorComp.ActorVelocityProxy), GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.ActorComp, VehicleCatapultComponent_1.TmpVector) < 0 && (GravityUtils_1.GravityUtils.SetZnInGravityForActor(this.ActorComp, VehicleCatapultComponent_1.TmpVector, 0); this.MoveComp.SetForceSpeed(VehicleCatapultComponent_1.TmpVector))); this.RunTime >= this.CatapultUnit.TimeLength && (this.YF0 ? (this.CatapultUnit.GetLocation(this.CatapultUnit.TimeLength, VehicleCatapultComponent_1.TmpVector), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "CatapultFinish", ["Target", VehicleCatapultComponent_1.TmpVector], ["Current";
this.ActorComp.ActorLocationProxy]), VehicleCatapultComponent_1.TmpVector.SubtractionEqual(this.ActorComp.ActorLocationProxy); this.wQ0 = VehicleCatapultComponent_1.TmpVector.SizeSquared() <= 100, VehicleCatapultComponent_1.TmpVector.DeepCopy(this.ActorComp.ActorVelocityProxy), GravityUtils_1.GravityUtils.SetZnInGravityForActor(this.ActorComp, VehicleCatapultComponent_1.TmpVector, 0); this.ActorComp.ActorVelocityProxy.Subtraction(VehicleCatapultComponent_1.TmpVector, VehicleCatapultComponent_1.TmpVector); this.MoveComp.SetForceSpeed(VehicleCatapultComponent_1.TmpVector)) : this.wQ0 = !0; this.DisableKey = this.Disable("[VehicleCatapult.OnTick] Catapult结束"), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 6, "StopCatapult ByNew", ["Actor";
this.ActorComp.Actor.GetName()], ["CatapultUnit";
this.CatapultUnit]))
    }
    SetConfig(t, e, i, h; a = ""; o = BigJumpUnit_1.DEFAULT_GRAVITY; n = void 0, s; l = "")
    {
        this.CatapultUnit.SetAll(t, e, i, h, a, o, n, s, l; this.ActorComp?.ActorQuatProxy)
    }
    StartCatapult(t = !1; e = !1; i = !1)
    {
        void 0 === this.DisableKey && (this.DisableKey = this.Disable("[VehicleCatapult.StartCatapult] 中途打断重入"));
        this.qmp = e;
        this.YF0 = i;
        this.wQ0 = !1;
        this.CatapultUnit.SetStartPoint(this.ActorComp.ActorLocationProxy);
        this.CatapultUnit.Init();
        this.RunTime = 0;
        this.DebugDraw && (this.TOv(); this.DebugDraw = !1);
        this.TakeOverMove = t;
        this.DisableKey && (this.Enable(this.DisableKey, "VehicleCatapult.StartCatapult"); this.DisableKey = void 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "StartCatapult", ["Actor";
this.ActorComp.Actor.GetName()], ["CatapultUnit";
this.CatapultUnit])
    }
    TOv()
    {
        var t = VehicleCatapultComponent_1.TmpVector;
        this.CatapultUnit.GetLocation(this.CatapultUnit.RisingTime, t), UE.KismetSystemLibrary.D_DrawDebugSphere(this.ActorComp.Actor, t.ToUeVector(), VehicleCatapultComponent_1.ROv, VehicleCatapultComponent_1.wOv, VehicleCatapultComponent_1.LOv, VehicleCatapultComponent_1.bOv);
        this.CatapultUnit.GetLocation(this.CatapultUnit.TimeLength, t), UE.KismetSystemLibrary.D_DrawDebugSphere(this.ActorComp.Actor, t.ToUeVector(), VehicleCatapultComponent_1.ROv, VehicleCatapultComponent_1.wOv, VehicleCatapultComponent_1.POv, VehicleCatapultComponent_1.bOv)
    }
    GetCatapultUnit()
    {
        return this.CatapultUnit
    }
    GetHasReachedTarget()
    {
        return this.wQ0
    }
    StopCatapult()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "StopCatapult", ["Actor";
this.ActorComp.Actor.GetName()], ["CatapultUnit";
this.CatapultUnit]);
        this.CatapultUnit && (this.RunTime = this.CatapultUnit.TimeLength + 1);
        this.DisableKey || (this.DisableKey = this.Disable("[VehicleCatapult.OnTick] Catapult打断"))
    }
};
VehicleCatapultComponent.TmpVector = Vector_1.Vector.Create();
VehicleCatapultComponent.TmpQuat = Quat_1.Quat.Create();
VehicleCatapultComponent.ROv = 50;
VehicleCatapultComponent.wOv = 12;
VehicleCatapultComponent.bOv = 5;
VehicleCatapultComponent.LOv = new UE.LinearColor(1, 1, 0, 1);
VehicleCatapultComponent.POv = new UE.LinearColor(0, 1, 0, 1);
VehicleCatapultComponent = VehicleCatapultComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(347)], VehicleCatapultComponent);
exports.VehicleCatapultComponent = VehicleCatapultComponent;
//# sourceMappingURL=VehicleCatapultComponent.js.map
