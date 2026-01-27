"use strict";
var MotorcyclePerformComponent_1, __decorate = this && this.__decorate || function(t, i, e, s) {
    var r, h = arguments.length,
        o = h < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, e, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(r = t[n]) && (o = (h < 3 ? r(o) : 3 < h ? r(i, e, o) : r(i, e)) || o);
    return 3 < h && o && Object.defineProperty(i, e, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcyclePerformComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    PhantomUtil_1 = require("../../../Module/Phantom/PhantomUtil"),
    GameCommand_1 = require("../../../Utils/Command/GameCommand"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    IFollow_1 = require("../../Character/Common/Component/Abilities/Follow/IFollow"),
    VehiclePerformComponent_1 = require("../Common/VehiclePerformComponent"),
    MIN_NPC_DITHER_RADIUS = 20,
    MAX_NPC_DITHER_RADIUS = 200,
    REMOVE_DITHER_ENTITY_DIST_SQUARED = 25e4;
let MotorcyclePerformComponent = MotorcyclePerformComponent_1 = class MotorcyclePerformComponent extends VehiclePerformComponent_1.VehiclePerformComponent {
    constructor() {
        super(...arguments), this.$zo = void 0, this.SetNoDriverFrame = 0, this.W6f = new Array, this.xnf = !1, this.Bnf = new Map, this.knf = new Array, this.k1h = -1, this.qnf = 0, this.Xwf = 0, this.JBf = 1, this.Ywf = void 0, this.Pig = 0, this.DitherNpcRadius = MIN_NPC_DITHER_RADIUS, this.DitherDepthCurve = void 0, this.DitherCapsuleHalfHeight = 0, this.DitherCapsuleRadius = 0, this.DitherCapsuleRelativeTrans = Transform_1.Transform.Create(), this.CapsulePointA = Vector_1.Vector.Create(), this.CapsulePointB = Vector_1.Vector.Create(), this.DitherRemoveDistSquared = REMOVE_DITHER_ENTITY_DIST_SQUARED, this.PendingDitherActorSet = new Set, this.EnableDither = !1, this.OnComponentBeginOverlap = (t, i, e, s, r, h) => {
            var o;
            i?.IsA(TsBaseCharacter_1.default.StaticClass()) && ((o = (i = i).GetEntityNoBlueprint()?.GetComponent(0))?.IsNpc() || o?.IsAnimal()) && this.PendingDitherActorSet.add(i)
        }
    }
    get DrivingBuffActivating() {
        return this.xnf
    }
    set DrivingBuffActivating(t) {
        if (this.xnf !== t)
            if (this.xnf = t)
                for (const i of this.W6f) this.$zo.AddBuff(i, {
                    InstigatorId: this.$zo.CreatureDataId,
                    Reason: "常驻buffs"
                });
            else
                for (const e of this.W6f) this.$zo?.RemoveBuff(e, -1, "常驻buffs")
    }
    get Hour() {
        return this.k1h
    }
    set Hour(t) {
        if (this.k1h !== t)
            if ((this.k1h = t) < 0) this.CurrentHourEffect = 0;
            else
                for (var [i, e] of this.knf)
                    if (t < i) return void(this.CurrentHourEffect = e)
    }
    get CurrentHourEffect() {
        return this.qnf
    }
    set CurrentHourEffect(t) {
        this.qnf !== t && (0 < this.qnf && this.$zo?.RemoveBuff(this.qnf, -1, "时间buff"), this.qnf = t, 0 < this.qnf) && this.$zo?.AddBuff(this.qnf, {
            InstigatorId: this.$zo.CreatureDataId,
            Reason: "时间buff"
        })
    }
    get LaunchSpeedFadeTime() {
        return this.Xwf
    }
    get LaunchVehicleSpeedAddRatio() {
        return this.JBf
    }
    get LaunchSpeedFadeCurve() {
        return this.Ywf
    }
    OnStart() {
        var t = super.OnStart(),
            e = (this.$zo = this.Entity.GetComponent(257), this.InitMotorcycleDither(), this.Entity.GetComponent(246)?.Config?.Asset);
        if (e) {
            var s = e.常驻buffs;
            this.W6f.length = 0;
            for (let t = s.Num() - 1; 0 <= t; --t) this.W6f.push(Number(s.Get(t)));
            let i = e.撞击buff.Num();
            this.Bnf.clear();
            for (let t = 0; t < i; ++t) {
                var r = e.撞击buff.GetKey(t),
                    h = e.撞击buff.Get(r);
                this.Bnf.set(r, Number(h))
            }
            i = e.时段buff.Num();
            for (let t = this.knf.length = 0; t < i; ++t) {
                var o = e.时段buff.Get(t);
                this.knf.push([o.Threshold, Number(o.BuffId)])
            }
            this.Xwf = e.叠加速度衰减时间, this.Ywf = e.叠加速度衰减曲线, this.JBf = e.载具速度叠加比例
        }
        return t
    }
    OnTick(t) {
        if (super.OnTick(t), this.DrivingBuffActivating = !!this.Driver, this.Driver && ModelManager_1.ModelManager.TimeOfDayModel ? this.Hour = Math.floor(ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Hour) : this.Hour = -1, this.HandlePendingDitherActor(), this.Pig < Time_1.Time.Now) {
            this.Pig = Time_1.Time.Now + 3e3;
            for (var [, i] of this.PassengerInfoMap)(i.PassengerEntity?.GetComponent(122))?.Active || (i = i.PassengerEntity?.GetComponent(242)) && i.MotorCheckAndResetRelativeTransform()
        }
    }
    OnSetDriver() {
        var t;
        super.OnSetDriver(), this.AnimComp?.MainAnimInstance && this.AnimComp.MainAnimInstance instanceof UE.KuroAnimInstanceVehicle && (t = this.DriverInternal?.GetComponent(3), this.AnimComp.MainAnimInstance.SetDriver(t ? t.Actor : void 0), this.AnimComp.MainAnimInstance.ConsumeExtractedRootMotion(1)), void 0 === this.Driver ? this.SetNoDriverFrame = Time_1.Time.Frame : Time_1.Time.Frame !== this.SetNoDriverFrame && ((t = this.ActorComp?.Actor.VehicleMovementComponent) && (t.Velocity = Vector_1.Vector.ZeroVector, t.SetMotorRotateSpeed(Vector_1.Vector.ZeroVector, 0)), this.ActorComp?.Actor.VehicleMovementComponent?.ResetMotorcycle())
    }
    RefreshSummonedEntity(t) {
        var i, e = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantMotorcycle);
        e && (i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), i = (ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(i)?.CheckGetComponent(237))?.GetOrCreateHandler(IFollow_1.EPlayerFollowerHandlerType.FollowShooter)) && (t ? ((t = GameCommand_1.GameCommandFactory.CreateGameCommandWithReceivers(new IFollow_1.PlayerFollowerInfo(e.CreatureDataId, IFollow_1.PRIORITY_VEHICLE))).AddReceiver(i.AddFollowerReceiver()), i.CommandInvoker.SubmitCommand(t, !1)) : ((t = GameCommand_1.GameCommandFactory.CreateGameCommandWithReceivers(e.CreatureDataId)).AddReceiver(i.RemoveFollowerReceiver()), i.CommandInvoker.SubmitCommand(t, !1)), (e = GameCommand_1.GameCommandFactory.CreateGameCommandWithReceivers()).AddReceiver(i.FlushFollowerReceiver()), i.CommandInvoker.SubmitCommand(e, !0))
    }
    EnterVehiclePerform(t) {
        super.EnterVehiclePerform(t), this.RefreshSummonedEntity(!0), this.SetDitherEnable(t, !0)
    }
    LeaveVehiclePerform(t) {
        super.LeaveVehiclePerform(t), this.SetDitherEnable(t, !1), this.RefreshSummonedEntity(!1)
    }
    OnHit(t) {
        super.OnHit(t);
        var i, e = this.ActorComp?.Actor.VehicleMovementComponent;
        e && (i = this.Bnf.get(e.LastMotorHitPart)) && 0 < i && (this.$zo?.AddBuff(i, {
            InstigatorId: this.$zo.CreatureDataId,
            Reason: "撞击buff"
        }), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorOnHit, e.LastMotorHitPart, t))
    }
    SetDitherEnable(t, i) {
        var e, s;
        this.EnableDither !== i && (this.EnableDither = i, this.SetDitherCollisionEnable(i), i || this.ResetAllPendingDitherActor(), e = this.CreatureData?.GetCreatureDataId(), s = t.PassengerEntity?.CheckGetComponent(0)?.GetCreatureDataId(), e && s ? i ? (ModelManager_1.ModelManager.CameraModel.DitherEntityGroups.Union(e, s), void 0 !== (i = this.Entity.CheckGetComponent(247)?.Actor?.DitherEffectController?.CurrentDitherValue) && t.PassengerEntity?.CheckGetComponent(3)?.Actor?.SetDitherEffect(i, 1)) : (ModelManager_1.ModelManager.CameraModel.DitherEntityGroups.Delete(e), ModelManager_1.ModelManager.CameraModel.DitherEntityGroups.Delete(s)) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, "MotorcyclePerformComponent.SetDitherEnable: 载具或乘客不存在", ["vehicleCreatureDataId", e], ["passengerCreatureDataId", s]))
    }
    SetDitherCollisionEnable(t) {
        var i;
        this.ActorComp?.Owner?.IsA(UE.BP_Motor_BaseVehicle_C.StaticClass()) && ((i = this.ActorComp.Owner).CapsuleForDither.SetCollisionEnabled(t ? 1 : 0), i.CapsuleForDither.SetGenerateOverlapEvents(t))
    }
    InitMotorcycleDither() {
        var t, i, e;
        this.ActorComp?.Owner?.IsA(UE.BP_Motor_BaseVehicle_C.StaticClass()) && ((t = this.ActorComp.Owner).CapsuleForDither.OnComponentBeginOverlap.Add(this.OnComponentBeginOverlap), this.DitherCapsuleHalfHeight = t.CapsuleForDither.CapsuleHalfHeight, this.DitherCapsuleRadius = t.CapsuleForDither.CapsuleRadius, this.DitherDepthCurve = t.深度虚化值曲线, this.DitherNpcRadius = Math.max(MIN_NPC_DITHER_RADIUS, Math.min(t.虚化碰撞NPC半径, MAX_NPC_DITHER_RADIUS)), this.TmpTrans1.FromUeTransform(this.ActorComp.ActorTransform), this.TmpTrans2.FromUeTransform(t.CapsuleForDither.D_K2_GetComponentToWorld()), this.DitherCapsuleRelativeTrans.FromUeTransform(this.TmpTrans2.ToUeTransform().GetRelativeTransform(this.TmpTrans1.ToUeTransform())), i = (this.DitherNpcRadius + this.DitherCapsuleHalfHeight) / this.DitherCapsuleHalfHeight, e = (this.DitherNpcRadius + this.DitherCapsuleRadius) / this.DitherCapsuleRadius, this.TmpVector1.Set(e, e, i), t.CapsuleForDither.SetWorldScale3D(this.TmpVector1.ToUeVectorOld()), e = this.DitherCapsuleHalfHeight + this.DitherNpcRadius + 100, this.DitherRemoveDistSquared = Math.max(this.DitherRemoveDistSquared, e * e))
    }
    HandlePendingDitherActor() {
        if (this.PendingDitherActorSet.size) {
            this.CalculateCapsuleTransform();
            var t, i, e = [];
            for (const s of this.PendingDitherActorSet) s.IsValid() ? (t = (i = s.GetEntityNoBlueprint())?.GetComponent(2))?.Valid ? i.GetComponent(242)?.VehicleEntity === this.Entity || Vector_1.Vector.DistSquared(t.ActorLocationProxy, this.ActorComp.ActorLocationProxy) > this.DitherRemoveDistSquared ? (e.push(s), s.SetDitherEffect(1, 1)) : (i = this.CalcDitherValue(t), s.SetDitherEffect(i, 1)) : e.push(s) : e.push(s);
            for (const r of e) this.PendingDitherActorSet.delete(r)
        }
    }
    CalcDitherValue(t) {
        t = this.GetMinDistFromPointToCapsule(t.ActorLocationProxy) - this.DitherCapsuleRadius, t = MathUtils_1.MathUtils.Clamp(Math.max(0, t) / this.DitherNpcRadius, 0, 1);
        return this.DitherDepthCurve ? MathUtils_1.MathUtils.Clamp(this.DitherDepthCurve.GetFloatValue(t), 0, 1) : t
    }
    ResetAllPendingDitherActor() {
        for (const t of this.PendingDitherActorSet) t.IsValid() && (t.GetEntityNoBlueprint()?.GetComponent(2))?.Valid && t.SetDitherEffect(1, 1);
        this.PendingDitherActorSet.clear()
    }
    CalculateCapsuleTransform() {
        this.TmpTrans1.FromUeTransform(this.ActorComp.ActorTransform), this.DitherCapsuleRelativeTrans.ComposeTransforms(this.TmpTrans1, this.TmpTrans2), this.TmpVector2.DeepCopy(this.TmpTrans2.GetLocation()), this.TmpTrans2.GetRotation().GetUpVector(this.TmpVector3), this.TmpVector3.MultiplyEqual(this.DitherCapsuleHalfHeight - this.DitherCapsuleRadius), this.TmpVector2.Addition(this.TmpVector3, this.CapsulePointA), this.TmpVector2.Subtraction(this.TmpVector3, this.CapsulePointB), this.TryDebugDraw(), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp, this.CapsulePointA), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp, this.CapsulePointB)
    }
    GetMinDistFromPointToCapsule(t) {
        if (this.TmpVector1.DeepCopy(t), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp, this.TmpVector1), this.CapsulePointA.Equals(this.CapsulePointB)) return Vector_1.Vector.Dist(this.TmpVector1, this.CapsulePointA);
        this.CapsulePointB.Subtraction(this.CapsulePointA, this.TmpVector3), this.TmpVector1.Subtraction(this.CapsulePointA, this.TmpVector5);
        t = Vector_1.Vector.DotProduct(this.TmpVector3, this.TmpVector5) / this.TmpVector3.SizeSquared();
        return 0 < t && t < 1 ? (this.TmpVector3.MultiplyEqual(t), this.TmpVector3.SubtractionEqual(this.TmpVector5), this.TmpVector3.Size()) : t <= 0 ? Vector_1.Vector.Dist(this.TmpVector1, this.CapsulePointA) : Vector_1.Vector.Dist(this.TmpVector1, this.CapsulePointB)
    }
    TryDebugDraw() {
        var t, i;
        MotorcyclePerformComponent_1.DitherDebugMode && (t = (this.DitherNpcRadius + this.DitherCapsuleHalfHeight) / this.DitherCapsuleHalfHeight, i = (this.DitherNpcRadius + this.DitherCapsuleRadius) / this.DitherCapsuleRadius, this.CapsulePointA.Addition(this.CapsulePointB, MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils.CommonTempVector.MultiplyEqual(.5), UE.KismetSystemLibrary.D_DrawDebugCapsule(this.ActorComp?.Actor, MathUtils_1.MathUtils.CommonTempVector.ToUeVector(), this.DitherCapsuleHalfHeight, this.DitherCapsuleRadius, this.TmpTrans2.GetRotation().Rotator().ToUeRotator(), new UE.LinearColor(1, 0, 0, 1), 0, 5), UE.KismetSystemLibrary.D_DrawDebugCapsule(this.ActorComp?.Actor, MathUtils_1.MathUtils.CommonTempVector.ToUeVector(), this.DitherCapsuleHalfHeight * t, this.DitherCapsuleRadius * i, this.TmpTrans2.GetRotation().Rotator().ToUeRotator(), new UE.LinearColor(0, 1, 0, 1), 0, 5))
    }
    FixBornLocation(t, i) {
        super.FixBornLocation(), this.ActorComp?.SetActorLocation(t.ToUeVector(), i, !1)
    }
};
MotorcyclePerformComponent.DitherDebugMode = !1, MotorcyclePerformComponent = MotorcyclePerformComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(267)], MotorcyclePerformComponent), exports.MotorcyclePerformComponent = MotorcyclePerformComponent;
//# sourceMappingURL=MotorcyclePerformComponent.js.map