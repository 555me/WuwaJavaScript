"use strict";
var MotorcyclePerformComponent_1, __decorate = this && this.__decorate || function (t, e, i, s) {
    var r, h = arguments.length,
        o = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(r = t[n]) && (o = (h < 3 ? r(o) : 3 < h ? r(e, i, o) : r(e, i)) ||
            o);
    return 3 < h && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcyclePerformComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LogReportController_1 = require("../../../Module/LogReport/LogReportController"),
    LogReportDefine_1 = require("../../../Module/LogReport/LogReportDefine"),
    PhantomUtil_1 = require("../../../Module/Phantom/PhantomUtil"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    VehiclePerformComponent_1 = require("../Common/VehiclePerformComponent"),
    MIN_NPC_DITHER_RADIUS = 20,
    MAX_NPC_DITHER_RADIUS = 200,
    REMOVE_DITHER_ENTITY_DIST_SQUARED = 25e4,
    smallItemTag = new UE.FName("SMALL_ITEM"),
    SMALL_ITEM_TRACE_INTERVAL = 500,
    PROFILE_SMALL_ITEM_TRACE = "MotorcycleSmallItemTrace";
let MotorcyclePerformComponent = MotorcyclePerformComponent_1 =
    class MotorcyclePerformComponent extends VehiclePerformComponent_1.VehiclePerformComponent {
        constructor() {
            super(...arguments), this.$zo = void 0, this.SetNoDriverFrame = 0, this._Jf = new Array, this.fhf = !1,
                this.ghf = new Map, this.Chf = new Array, this.aO0 = 0n, this.hO0 = !1, this.lO0 = void 0, this
                ._O0 = 0, this.k1h = -1, this.phf = 0, this.SUf = 0, this.HNf = 1, this.MUf = void 0, this.f5g = 0,
                this.ntg = t => {
                    this.DrivingBuffActivating = !0
                }, this.IVf = (t, e) => {
                    e || (this.DrivingBuffActivating = !1)
                }, this.DitherNpcRadius = MIN_NPC_DITHER_RADIUS, this.DitherDepthCurve = void 0, this
                .DitherCapsuleHalfHeight = 0, this.DitherCapsuleRadius = 0, this.DitherCapsuleRelativeTrans =
                Transform_1.Transform.Create(), this.CapsulePointA = Vector_1.Vector.Create(), this.CapsulePointB =
                Vector_1.Vector.Create(), this.DitherRemoveDistSquared = REMOVE_DITHER_ENTITY_DIST_SQUARED, this
                .PendingDitherActorSet = new Set, this.EnableDither = !1, this.OnComponentBeginOverlap = (t, e, i,
                    s, r, h) => {
                    var o;
                    e?.IsA(TsBaseCharacter_1.default.StaticClass()) && ((o = (e = e)
                            .GetEntityNoBlueprint()
                            ?.GetComponent(0))
                        ?.IsNpc() || o?.IsAnimal()) && this.PendingDitherActorSet.add(e)
                }
        }
        get DrivingBuffActivating() {
            return this.fhf
        }
        set DrivingBuffActivating(t) {
            if (this.fhf !== t)
                if (this.fhf = t)
                    for (const e of this._Jf) this.$zo.AddBuff(e, {
                        InstigatorId: this.$zo.CreatureDataId,
                        Reason: "常驻buffs"
                    });
                else
                    for (const i of this._Jf) this.$zo?.RemoveBuff(i, -1, "常驻buffs")
        }
        get Hour() {
            return this.k1h
        }
        set Hour(t) {
            if (this.k1h !== t)
                if ((this.k1h = t) < 0) this.CurrentHourEffect = 0;
                else
                    for (var [e, i] of this.Chf)
                        if (t < e) return void(this.CurrentHourEffect = i)
        }
        get CurrentHourEffect() {
            return this.phf
        }
        set CurrentHourEffect(t) {
            this.phf !== t && (0 < this.phf && this.$zo?.RemoveBuff(this.phf, -1, "时间buff"), this.phf = t, 0 < this
                .phf) && this.$zo?.AddBuff(this.phf, {
                InstigatorId: this.$zo.CreatureDataId,
                Reason: "时间buff"
            })
        }
        get LaunchSpeedFadeTime() {
            return this.SUf
        }
        get LaunchVehicleSpeedAddRatio() {
            return this.HNf
        }
        get LaunchSpeedFadeCurve() {
            return this.MUf
        }
        OnStart() {
            var t = super.OnStart(),
                i = (this.$zo = this.Entity.GetComponent(261), this.InitMotorcycleDither(), this.Entity
                    .GetComponent(250)
                    ?.Config?.Asset);
            if (i) {
                var s = i.常驻buffs;
                this._Jf.length = 0;
                for (let t = s.Num() - 1; 0 <= t; --t) this._Jf.push(Number(s.Get(t)));
                let e = i.撞击buff.Num();
                this.ghf.clear();
                for (let t = 0; t < e; ++t) {
                    var r = i.撞击buff.GetKey(t),
                        h = i.撞击buff.Get(r);
                    this.ghf.set(r, Number(h))
                }
                e = i.时段buff.Num();
                for (let t = this.Chf.length = 0; t < e; ++t) {
                    var o = i.时段buff.Get(t);
                    this.Chf.push([o.Threshold, Number(o.BuffId)])
                }
                this.aO0 = i.和小物件重合时的特效Buff, this.SUf = i.叠加速度衰减时间, this.MUf = i.叠加速度衰减曲线, this.HNf = i.载具速度叠加比例,
                    EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                        .OnVehicleBeenEntered, this.ntg), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                        EventDefine_1.EEventName.OnVehicleBeenLeaved, this.IVf)
            }
            return t
        }
        OnEnd() {
            return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                .OnVehicleBeenEntered, this.ntg), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                EventDefine_1.EEventName.OnVehicleBeenLeaved, this.IVf), super.OnEnd()
        }
        OnTick(t) {
            if (super.OnTick(t), this.Driver && ModelManager_1.ModelManager.TimeOfDayModel ? this.Hour = Math.floor(
                    ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Hour) : this.Hour = -1, this
                .HandlePendingDitherActor(), this.uO0(), this.f5g < Time_1.Time.Now) {
                this.f5g = Time_1.Time.Now + 3e3;
                for (var [, e] of this.PassengerInfoMap)(e.PassengerEntity?.GetComponent(127))
                    ?.Active || (e = e.PassengerEntity?.GetComponent(246)) && e
                    .MotorCheckAndResetRelativeTransform()
            }
        }
        OnSetDriver() {
            var t;
            super.OnSetDriver(), this.AnimComp?.MainAnimInstance && this.AnimComp.MainAnimInstance instanceof UE
                .KuroAnimInstanceVehicle && (t = this.DriverInternal?.GetComponent(3), this.AnimComp
                    .MainAnimInstance.SetDriver(t ? t.Actor : void 0), this.AnimComp.MainAnimInstance
                    .ConsumeExtractedRootMotion(1)), void 0 === this.Driver ? this.SetNoDriverFrame = Time_1.Time
                .Frame : Time_1.Time.Frame !== this.SetNoDriverFrame && ((t = this.ActorComp?.Actor
                        .VehicleMovementComponent) && (t.Velocity = Vector_1.Vector.ZeroVector, t
                        .SetMotorRotateSpeed(Vector_1.Vector.ZeroVector, 0)), this.ActorComp?.Actor
                    .VehicleMovementComponent?.ResetMotorcycle())
        }
        RefreshSummonedEntity(t, e) {
            var i = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s
                .Proto_ESummonTypeConcomitantMotorcycle);
            i && (t = t.PassengerEntity?.CheckGetComponent(0)
                    ?.GetPlayerId()) && (ControllerHolder_1.ControllerHolder.FormationDataController
                    .GetPlayerEntity(t)
                    ?.CheckGetComponent(241))
                ?.UpdatePlayerFollowers([{
                    h5n: 666,
                    F4n: e ? i.CreatureDataId : 0
                }])
        }
        EnterVehiclePerform(t) {
            super.EnterVehiclePerform(t), this.RefreshSummonedEntity(t, !0), this.SetDitherEnable(t, !0)
        }
        LeaveVehiclePerform(t) {
            super.LeaveVehiclePerform(t), this.SetDitherEnable(t, !1), this.RefreshSummonedEntity(t, !1)
        }
        OnHit(t) {
            super.OnHit(t);
            var e, i = this.ActorComp?.Actor.VehicleMovementComponent;
            i && (e = this.ghf.get(i.LastMotorHitPart)) && 0 < e && (this.$zo?.AddBuff(e, {
                InstigatorId: this.$zo.CreatureDataId,
                Reason: "撞击buff"
            }), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorOnHit, i
                .LastMotorHitPart, t))
        }
        SetDitherEnable(t, e) {
            var i, s;
            this.EnableDither !== e && (this.EnableDither = e, this.SetDitherCollisionEnable(e), e || this
                .ResetAllPendingDitherActor(), i = this.CreatureData?.GetCreatureDataId(), s = t.PassengerEntity
                ?.CheckGetComponent(0)
                ?.GetCreatureDataId(), i && s ? e ? (ModelManager_1.ModelManager.CameraModel.MainModel
                    .DitherEntityGroups.Union(i, s), void 0 !== (e = this.Entity.CheckGetComponent(251)
                        ?.Actor?.DitherEffectController?.CurrentDitherValue) && t.PassengerEntity
                    ?.CheckGetComponent(3)
                    ?.Actor?.SetDitherEffect(e, 1)) : (ModelManager_1.ModelManager.CameraModel.MainModel
                    .DitherEntityGroups.Delete(i), ModelManager_1.ModelManager.CameraModel.MainModel
                    .DitherEntityGroups.Delete(s)) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72,
                    "MotorcyclePerformComponent.SetDitherEnable: 载具或乘客不存在", ["vehicleCreatureDataId", i], [
                        "passengerCreatureDataId", s
                    ]))
        }
        SetDitherCollisionEnable(t) {
            var e;
            this.ActorComp?.Owner?.IsA(UE.BP_Motor_BaseVehicle_C.StaticClass()) && ((e = this.ActorComp.Owner)
                .CapsuleForDither.SetCollisionEnabled(t ? 1 : 0), e.CapsuleForDither.SetGenerateOverlapEvents(t)
                )
        }
        InitMotorcycleDither() {
            var t, e, i;
            this.ActorComp?.Owner?.IsA(UE.BP_Motor_BaseVehicle_C.StaticClass()) && ((t = this.ActorComp.Owner)
                .CapsuleForDither.OnComponentBeginOverlap.Add(this.OnComponentBeginOverlap), this
                .DitherCapsuleHalfHeight = t.CapsuleForDither.CapsuleHalfHeight, this.DitherCapsuleRadius = t
                .CapsuleForDither.CapsuleRadius, this.DitherDepthCurve = t.深度虚化值曲线, this.DitherNpcRadius = Math
                .max(MIN_NPC_DITHER_RADIUS, Math.min(t.虚化碰撞NPC半径, MAX_NPC_DITHER_RADIUS)), this.TmpTrans1
                .FromUeTransform(this.ActorComp.ActorTransform), this.TmpTrans2.FromUeTransform(t
                    .CapsuleForDither.D_K2_GetComponentToWorld()), this.DitherCapsuleRelativeTrans
                .FromUeTransform(this.TmpTrans2.ToUeTransform()
                    .GetRelativeTransform(this.TmpTrans1.ToUeTransform())), e = (this.DitherNpcRadius + this
                    .DitherCapsuleHalfHeight) / this.DitherCapsuleHalfHeight, i = (this.DitherNpcRadius + this
                    .DitherCapsuleRadius) / this.DitherCapsuleRadius, this.TmpVector1.Set(i, i, e), t
                .CapsuleForDither.SetWorldScale3D(this.TmpVector1.ToUeVectorOld()), i = this
                .DitherCapsuleHalfHeight + this.DitherNpcRadius + 100, this.DitherRemoveDistSquared = Math.max(
                    this.DitherRemoveDistSquared, i * i))
        }
        cO0() {
            this.lO0 || (this.lO0 = new UE.TraceCapsuleElement, this.lO0.bIsSingle = !1, this.lO0.bIgnoreSelf = !0,
                this.lO0.WorldContextObject = this.ActorComp.Owner, this.lO0.ActorsToIgnore.Add(this.ActorComp
                    .Actor), this.lO0.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround), this.lO0
                .Radius = this.DitherCapsuleRadius, this.lO0.HalfHeight = this.DitherCapsuleHalfHeight)
        }
        uO0() {
            if (!(this.aO0 <= 0n) && this.EnableDither && !(Time_1.Time.Now < this._O0)) {
                this._O0 = Time_1.Time.Now + SMALL_ITEM_TRACE_INTERVAL, this.cO0(), this
                .CalculateCapsuleTransform(), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.lO0,
                        this.TmpTrans2.GetLocation()), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this
                        .lO0, this.TmpTrans2.GetLocation()), TraceElementCommon_1.TraceElementCommon
                    .SetCapsuleOrientation(this.lO0, this.TmpTrans2.GetRotation()
                        .Rotator());
                let e = !1;
                if (TraceElementCommon_1.TraceElementCommon.CapsuleTrace(this.lO0, PROFILE_SMALL_ITEM_TRACE)) {
                    var i = this.lO0.HitResult,
                        s = i.GetHitCount();
                    for (let t = 0; t < s; ++t)
                        if (i.Components.Get(t)
                            ?.ComponentHasTag(smallItemTag)) {
                            e = !0;
                            break
                        }
                }
                e && !this.hO0 ? (this.hO0 = !0, this.$zo?.AddBuff(Number(this.aO0), {
                    InstigatorId: this.$zo.CreatureDataId,
                    Reason: "小物件重合特效buff"
                }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "小物件重合特效buff已添加", ["buffId",
                    this.aO0
                ])) : !e && this.hO0 && (this.hO0 = !1, this.$zo?.RemoveBuff(Number(this.aO0), -1,
                    "小物件重合特效buff"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Vehicle", 6, "小物件重合特效buff已移除", [
                    "buffId", this.aO0
                ])
            }
        }
        HandlePendingDitherActor() {
            if (this.PendingDitherActorSet.size) {
                this.CalculateCapsuleTransform();
                var t, e, i = [];
                for (const s of this.PendingDitherActorSet) s.IsValid() ? (t = (e = s.GetEntityNoBlueprint())
                        ?.GetComponent(2))
                    ?.Valid ? e.GetComponent(246)
                    ?.VehicleEntity === this.Entity || Vector_1.Vector.DistSquared(t.ActorLocationProxy, this
                        .ActorComp.ActorLocationProxy) > this.DitherRemoveDistSquared ? (i.push(s), s
                        .SetDitherEffect(1, 1)) : (e = this.CalcDitherValue(t), s.SetDitherEffect(e, 1)) : i.push(
                    s) : i.push(s);
                for (const r of i) this.PendingDitherActorSet.delete(r)
            }
        }
        CalcDitherValue(t) {
            t = this.GetMinDistFromPointToCapsule(t.ActorLocationProxy) - this.DitherCapsuleRadius, t = MathUtils_1
                .MathUtils.Clamp(Math.max(0, t) / this.DitherNpcRadius, 0, 1);
            return this.DitherDepthCurve ? MathUtils_1.MathUtils.Clamp(this.DitherDepthCurve.GetFloatValue(t), 0,
                1) : t
        }
        ResetAllPendingDitherActor() {
            for (const t of this.PendingDitherActorSet) t.IsValid() && (t.GetEntityNoBlueprint()
                    ?.GetComponent(2))
                ?.Valid && t.SetDitherEffect(1, 1);
            this.PendingDitherActorSet.clear()
        }
        CalculateCapsuleTransform() {
            this.TmpTrans1.FromUeTransform(this.ActorComp.ActorTransform), this.DitherCapsuleRelativeTrans
                .ComposeTransforms(this.TmpTrans1, this.TmpTrans2), this.TmpVector2.DeepCopy(this.TmpTrans2
                    .GetLocation()), this.TmpTrans2.GetRotation()
                .GetUpVector(this.TmpVector3), this.TmpVector3.MultiplyEqual(this.DitherCapsuleHalfHeight - this
                    .DitherCapsuleRadius), this.TmpVector2.Addition(this.TmpVector3, this.CapsulePointA), this
                .TmpVector2.Subtraction(this.TmpVector3, this.CapsulePointB), this.TryDebugDraw(), GravityUtils_1
                .GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp, this.CapsulePointA), GravityUtils_1
                .GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp, this.CapsulePointB)
        }
        GetMinDistFromPointToCapsule(t) {
            if (this.TmpVector1.DeepCopy(t), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this
                    .ActorComp, this.TmpVector1), this.CapsulePointA.Equals(this.CapsulePointB)) return Vector_1
                .Vector.Dist(this.TmpVector1, this.CapsulePointA);
            this.CapsulePointB.Subtraction(this.CapsulePointA, this.TmpVector3), this.TmpVector1.Subtraction(this
                .CapsulePointA, this.TmpVector5);
            t = Vector_1.Vector.DotProduct(this.TmpVector3, this.TmpVector5) / this.TmpVector3.SizeSquared();
            return 0 < t && t < 1 ? (this.TmpVector3.MultiplyEqual(t), this.TmpVector3.SubtractionEqual(this
                .TmpVector5), this.TmpVector3.Size()) : t <= 0 ? Vector_1.Vector.Dist(this.TmpVector1, this
                .CapsulePointA) : Vector_1.Vector.Dist(this.TmpVector1, this.CapsulePointB)
        }
        TryDebugDraw() {
            var t, e;
            MotorcyclePerformComponent_1.DitherDebugMode && (t = (this.DitherNpcRadius + this
                    .DitherCapsuleHalfHeight) / this.DitherCapsuleHalfHeight, e = (this.DitherNpcRadius + this
                    .DitherCapsuleRadius) / this.DitherCapsuleRadius, this.CapsulePointA.Addition(this
                    .CapsulePointB, MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils
                .CommonTempVector.MultiplyEqual(.5), UE.KismetSystemLibrary.D_DrawDebugCapsule(this.ActorComp
                    ?.Actor, MathUtils_1.MathUtils.CommonTempVector.ToUeVector(), this.DitherCapsuleHalfHeight,
                    this.DitherCapsuleRadius, this.TmpTrans2.GetRotation()
                    .Rotator()
                    .ToUeRotator(), new UE.LinearColor(1, 0, 0, 1), 0, 5), UE.KismetSystemLibrary
                .D_DrawDebugCapsule(this.ActorComp?.Actor, MathUtils_1.MathUtils.CommonTempVector.ToUeVector(),
                    this.DitherCapsuleHalfHeight * t, this.DitherCapsuleRadius * e, this.TmpTrans2.GetRotation()
                    .Rotator()
                    .ToUeRotator(), new UE.LinearColor(0, 1, 0, 1), 0, 5))
        }
        FixBornLocation(t, e) {
            super.FixBornLocation(), this.ActorComp?.SetActorLocation(t.ToUeVector(), e, !1)
        }
        TryEnter(t, e) {
            e = super.TryEnter(t, e);
            return e && t.Id === Global_1.Global.BaseCharacter?.GetEntityIdNoBlueprint() && this.SendGetOnLogEvent(
                t), e
        }
        TryEnterAtOnce(t, e, i = "", s = !1) {
            e = super.TryEnterAtOnce(t, e, i, s);
            return 0 < e && t.Id === Global_1.Global.BaseCharacter?.GetEntityIdNoBlueprint() && this
                .SendGetOnLogEvent(t), e
        }
        SendGetOnLogEvent(t) {
            var e, t = t.GetComponent(1);
            t && ((e = new LogReportDefine_1.MotorSummonGetOnLogEvent)
                .pos_x = t.ActorLocationProxy.X, e.pos_y = t.ActorLocationProxy.Y, e.pos_z = t
                .ActorLocationProxy.Z, e.operation_type = 2, LogReportController_1.LogReportController
                .LogReport(e))
        }
    };
MotorcyclePerformComponent.DitherDebugMode = !1, MotorcyclePerformComponent = MotorcyclePerformComponent_1 = __decorate(
        [(0, RegisterComponent_1.RegisterComponent)(272)], MotorcyclePerformComponent), exports
    .MotorcyclePerformComponent = MotorcyclePerformComponent;
//# sourceMappingURL=MotorcyclePerformComponent.js.map
