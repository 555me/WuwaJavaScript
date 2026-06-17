"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TsVehicleBlueprintFunctionLibrary = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../../Global"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage"),
    LogReportController_1 = require("../../../../../Module/LogReport/LogReportController"),
    LogReportDefine_1 = require("../../../../../Module/LogReport/LogReportDefine"),
    UiCameraAnimationManager_1 = require("../../../../../Module/UiCameraAnimation/UiCameraAnimationManager"),
    TsBaseVehicle_1 = require("../../../../Vehicle/TsBaseVehicle"),
    FollowUtils_1 = require("../../Component/Abilities/Follow/FollowUtils"),
    photographTagId = 2108050602,
    disableMotorcycleTagId = 379437700;
class TsVehicleBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary {
        Constructor() {}
        static UpdateVehiclePerformData(e, t, r, i) {
            e = EntitySystem_1.EntitySystem.GetComponent(e, 264);
            e && ((0, puerts_1.$set)(t, e.IsBeingImpacted), (0, puerts_1.$set)(r, e.CollisionDirection), (0,
                puerts_1.$set)(i, e.CollisionStrength))
        }
        static UpdateDrivedVehiclePerformData(e, t, r, i) {
            e = EntitySystem_1.EntitySystem.GetComponent(e, 246)
                ?.VehicleEntity?.GetComponent(264);
            e && ((0, puerts_1.$set)(t, e.IsBeingImpacted), (0, puerts_1.$set)(r, e.CollisionDirection), (0,
                puerts_1.$set)(i, e.CollisionStrength))
        }
        static GetVehicleImpactInfo(e, t, r, i) {
            e = EntitySystem_1.EntitySystem.GetComponent(e, 272);
            e && TsVehicleBlueprintFunctionLibrary.GetVehicleImpactInfoInternal(e, t, r, i)
        }
        static GetDrivingVehicleImpactInfo(e, t, r, i) {
            e = EntitySystem_1.EntitySystem.GetComponent(e, 246)
                ?.VehicleEntity?.GetComponent(272);
            e && TsVehicleBlueprintFunctionLibrary.GetVehicleImpactInfoInternal(e, t, r, i)
        }
        static GetVehicleImpactInfoInternal(e, t, r, i) {
            (0, puerts_1.$set)(t, e.IsBeingImpacted), (0, puerts_1.$set)(r, e.ImpactedVelocity.ToUeVectorOld()), (0,
                puerts_1.$set)(i, e.CacheImpactHitResult)
        }
        static UpdateAnimInfo(e) {
            TsVehicleBlueprintFunctionLibrary.UpdateAnimInfoMove(e), TsVehicleBlueprintFunctionLibrary
                .UpdateAnimInfoUnifiedState(e)
        }
        static UpdateAnimInfoMove(e) {
            var t, r, i, n = EntitySystem_1.EntitySystem.GetComponent(e, 252);
            n?.Valid && (t = n.MainAnimInstance?.LogicParams)
                ?.IsValid() && (n = n.AnimLogicParamsSetter, (r = EntitySystem_1.EntitySystem.GetComponent(e, 251))
                    ?.Valid && (i = r.InputDirectProxy, n.InputDirect.Equals(i) || (n.InputDirect.DeepCopy(i), t
                            .InputDirectRef = i.ToUeVectorOld()), i = r.InputRotatorProxy, n.InputRotator.Equals(
                        i) || (n.InputRotator.DeepCopy(i), t.InputRotatorRef = i.ToUeRotator())), (r =
                        EntitySystem_1.EntitySystem.GetComponent(e, 253))
                    ?.Valid) && (i = r.Acceleration, n.Acceleration.Equals(i) || (n.Acceleration.DeepCopy(i), t
                    .AccelerationRef = i.ToUeVectorOld()), e = r.IsMoving, n.IsMoving !== e && (n.IsMoving = e,
                    t.IsMovingRef = e), i = r.HasMoveInput, n.HasMoveInput !== i && (n.HasMoveInput = i, t
                    .HasMoveInputRef = i), e = r.Speed, n.Speed !== e) && (n.Speed = e, t.SpeedRef = e)
        }
        static UpdateAnimInfoUnifiedState(e) {
            var t, r, e = EntitySystem_1.EntitySystem.GetComponent(e, 252);
            e?.Valid && (t = e.MainAnimInstance?.LogicParams)
                ?.IsValid() && (e = e.AnimLogicParamsSetter, r = ModelManager_1.ModelManager.PlotModel
                    .IsInInteraction || ModelManager_1.ModelManager.PlotModel.IsInPlot && "LevelD" !==
                    ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel, e.IsInPerformingPlot !== r && (e
                        .IsInPerformingPlot = r, t.bIsInPerformingPlot = r), r = ModelManager_1.ModelManager
                    .PlotModel.IsInPlot && ("LevelA" === ModelManager_1.ModelManager.PlotModel.PlotConfig
                        .PlotLevel || "LevelB" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel), e
                    .IsInSequence !== r && (e.IsInSequence = r, t.bIsInSequence = r), r = UiCameraAnimationManager_1
                    .UiCameraAnimationManager.IsDisablePlayer(), e.IsInUiCamera !== r) && (e.IsInUiCamera = r, t
                    .bIsInUiCamera = r)
        }
        static GetAndResetEnterSprint(e) {
            var t, e = EntitySystem_1.EntitySystem.GetComponent(e, 264);
            return !!e && (t = e.IsEnterSprint, e.IsEnterSprint = !1, t)
        }
        static GetDrivedVehicleSeatRot(e, t) {
            e = EntitySystem_1.EntitySystem.GetComponent(e, 246);
            if (!e?.VehicleEntity) return !1;
            var r = e.Seat;
            if (-1 === r) return !1;
            e = e.VehicleEntity.GetComponent(264);
            if (!e?.IsWaterfallMove) {
                if (MathUtils_1.MathUtils.CommonTempRotator.Reset(), !e?.GetDrivedVehicleSeatLocalRot(r, MathUtils_1
                        .MathUtils.CommonTempRotator)) return !1;
                e = (0, puerts_1.$unref)(t);
                e.Pitch = MathUtils_1.MathUtils.CommonTempRotator.Pitch, e.Yaw = MathUtils_1.MathUtils
                    .CommonTempRotator.Yaw, e.Roll = MathUtils_1.MathUtils.CommonTempRotator.Roll
            }
            return !0
        }
        static ConvertAngleToPassengerSpace(e, t) {
            var e = EntitySystem_1.EntitySystem.GetComponent(e, 246);
            return e?.IsOnVehicle ? (e = -e.SeatReletiveTrans.GetRotation()
                .Rotator()
                .Yaw, MathUtils_1.MathUtils.WrapAngle(t + e)) : 0
        }
        static GetVehicleVelocity(e, t) {
            e = EntitySystem_1.EntitySystem.GetComponent(e, 251);
            if (!e?.Actor?.IsValid()) return !1;
            var r = MathUtils_1.MathUtils.CommonTempVector;
            r.Reset();
            e.Entity.GetComponent(250)
                ?.GetVehicleVelocity(r);
            e = (0, puerts_1.$unref)(t);
            return e.X = r.X, e.Y = r.Y, e.Z = r.Z, !0
        }
        static GetDrivedVehicleVelocity(e, t) {
            e = EntitySystem_1.EntitySystem.GetComponent(e, 246);
            if (!e?.IsOnVehicle) return !1;
            if (!e.VehicleEntity.GetComponent(251)
                ?.Actor?.IsValid()) return !1;
            var r = MathUtils_1.MathUtils.CommonTempVector;
            r.Reset();
            e.VehicleEntity.GetComponent(250)
                ?.GetVehicleVelocity(r);
            e = (0, puerts_1.$unref)(t);
            return e.X = r.X, e.Y = r.Y, e.Z = r.Z, !0
        }
        static GetVehicleRotiationSpeed(e) {
            e = EntitySystem_1.EntitySystem.GetComponent(e, 251);
            return e?.Actor?.IsValid() ? e.SimulatedRotYawSpeed : 0
        }
        static GetDrivedVehicleRotiationSpeed(e) {
            var e = EntitySystem_1.EntitySystem.GetComponent(e, 246);
            return e?.IsOnVehicle && (e = e.VehicleEntity.GetComponent(251))
                ?.Actor?.IsValid() ? e.SimulatedRotYawSpeed : 0
        }
        static SmoothVehicleRotation(e, t, r, i) {
            EntitySystem_1.EntitySystem.GetComponent(e, 253)
                ?.SmoothVehicleRotation(t, r, Time_1.Time.DeltaTimeSeconds, !1, i)
        }
        static AddBuffToVehicleFromGA(e, t, r, i, n) {
            var o, l, a = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(e);
            a && (o = (e = EntitySystem_1.EntitySystem.GetComponent(e, 44)
                    ?.GetSkill(Number(i)))
                ?.MNc, e = e?.AbilityClass?.GetName(), t instanceof TsBaseVehicle_1.default) && ((l = t
                .VehicleActorComponent.Entity.CheckGetComponent(188)) ? l.AddBuff(Number(r), {
                InstigatorId: a,
                Reason: `技能${i}GA${e}的buff添加`,
                PreMessageId: o,
                OuterStackCount: n
            }) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 82, "添加buff对象没有BuffComponent", ["Target",
                t.GetName()
            ], ["BuffId", r]))
        }
        static IsSpecificVehicle(e, t) {
            e = e.CheckGetComponent(246);
            return !(!e || !e.VehicleEntity?.Valid) && e.VehicleType === t
        }
        static TryGetPlayerMotorEntityId() {
            var e = Global_1.Global.BaseCharacter?.CharacterActorComponent;
            if (e) return (TsVehicleBlueprintFunctionLibrary.IsSpecificVehicle(e.Entity, "Motorcycle") ? e.Entity
                    .CheckGetComponent(246)
                    ?.VehicleEntity : (e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
                        FollowUtils_1.FollowUtils.GetPlayerFollowVehicle(e, "Motorcycle")
                        ?.Entity))
                ?.Id
        }
        static ClearMotorTimer() {
            TimerSystem_1.TimerSystem.Has(TsVehicleBlueprintFunctionLibrary.MotorCheckDistanceTimerHandle) &&
                TimerSystem_1.TimerSystem.Remove(TsVehicleBlueprintFunctionLibrary.MotorCheckDistanceTimerHandle),
                TimerSystem_1.TimerSystem.Has(TsVehicleBlueprintFunctionLibrary.MotorDisappearTimerHandle) &&
                TimerSystem_1.TimerSystem.Remove(TsVehicleBlueprintFunctionLibrary.MotorDisappearTimerHandle),
                TimerSystem_1.TimerSystem.Has(TsVehicleBlueprintFunctionLibrary.MotorHangTimerHandle) &&
                TimerSystem_1.TimerSystem.Remove(TsVehicleBlueprintFunctionLibrary.MotorHangTimerHandle);
            var e, t = TsVehicleBlueprintFunctionLibrary.CurrentMotor?.deref();
            t?.IsValid() && t.CharRenderingComponent?.IsValid() && (EventSystem_1.EventSystem.HasWithTarget(t
                    .CharRenderingComponent, EventDefine_1.EEventName.OnAddMaterialController,
                    TsVehicleBlueprintFunctionLibrary.OnAddMaterialController) && EventSystem_1.EventSystem
                .RemoveWithTarget(t.CharRenderingComponent, EventDefine_1.EEventName.OnAddMaterialController,
                    TsVehicleBlueprintFunctionLibrary.OnAddMaterialController), EventSystem_1.EventSystem
                .HasWithTarget(t.CharRenderingComponent, EventDefine_1.EEventName.OnRemoveMaterialController,
                    TsVehicleBlueprintFunctionLibrary.OnRemoveMaterialController) && EventSystem_1.EventSystem
                .RemoveWithTarget(t.CharRenderingComponent, EventDefine_1.EEventName.OnRemoveMaterialController,
                    TsVehicleBlueprintFunctionLibrary.OnRemoveMaterialController), (e = t.VehicleActorComponent
                    ?.Entity.CheckGetComponent(0)
                    ?.GetPlayerId()) && (e = ControllerHolder_1.ControllerHolder.FormationDataController
                    .GetPlayerEntity(e)
                    ?.CheckGetComponent(216)) && e.RemoveTagAddOrRemoveListener(disableMotorcycleTagId,
                    TsVehicleBlueprintFunctionLibrary.OnDisableMotorcycleTagChanged),
                TsVehicleBlueprintFunctionLibrary.MotorDisapperBuffContext = void 0, t.SetDitherEffect(1, 1))
        }
        static ClearMotorAppearanceTag(e) {
            e instanceof TsBaseVehicle_1.default && (e = e.VehicleActorComponent.Entity.CheckGetComponent(221))
                ?.HasTag(photographTagId) && e?.RemoveTag(photographTagId)
        }
        static ExitMotorAppearance(e, t, r) {
            TsVehicleBlueprintFunctionLibrary.ClearMotorTimer();
            var i = TsVehicleBlueprintFunctionLibrary.CurrentMotor?.deref();
            i?.IsValid() && i.VehicleActorComponent ? (TsVehicleBlueprintFunctionLibrary.ClearMotorAppearanceTag(i),
                    EventSystem_1.EventSystem.HasWithTarget(i.VehicleActorComponent.Entity, EventDefine_1.EEventName
                        .OnVehicleBeenEntered, TsVehicleBlueprintFunctionLibrary.OnVehicleBeenEntered) &&
                    EventSystem_1.EventSystem.RemoveWithTarget(i.VehicleActorComponent.Entity, EventDefine_1
                        .EEventName.OnVehicleBeenEntered, TsVehicleBlueprintFunctionLibrary.OnVehicleBeenEntered),
                    0 < t && i.CharRenderingComponent ? (EventSystem_1.EventSystem.HasWithTarget(i
                            .CharRenderingComponent, EventDefine_1.EEventName.OnAddMaterialController,
                            TsVehicleBlueprintFunctionLibrary.OnAddMaterialController) ? Log_1.Log.CheckWarn() &&
                        Log_1.Log.Warn("Motor", 72, "ExitMotorAppearance OnAddMaterialController 事件已存在") :
                        EventSystem_1.EventSystem.AddWithTarget(i.CharRenderingComponent, EventDefine_1.EEventName
                            .OnAddMaterialController, TsVehicleBlueprintFunctionLibrary.OnAddMaterialController),
                        EventSystem_1.EventSystem.HasWithTarget(i.CharRenderingComponent, EventDefine_1.EEventName
                            .OnRemoveMaterialController, TsVehicleBlueprintFunctionLibrary
                            .OnRemoveMaterialController) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Motor", 72,
                            "ExitMotorAppearance OnRemoveMaterialController 事件已存在") : EventSystem_1.EventSystem
                        .AddWithTarget(i.CharRenderingComponent, EventDefine_1.EEventName
                            .OnRemoveMaterialController, TsVehicleBlueprintFunctionLibrary
                            .OnRemoveMaterialController), TsVehicleBlueprintFunctionLibrary.AddBuffToVehicleFromGA(
                            e, i, t, r, 1)) : (ControllerHolder_1.ControllerHolder.CreatureController
                        .SetEntityEnable(i.VehicleActorComponent.Entity, !1, "OnRemoveMaterialController", !0),
                        TsVehicleBlueprintFunctionLibrary.CurrentMotor = void 0)) :
                TsVehicleBlueprintFunctionLibrary.CurrentMotor = void 0
        }
        static MotorAppearance(i, t, n, e = !0, r = 2, o = BigInt(0), l = 1e3, a = 60, c = BigInt(0)) {
            if (t instanceof TsBaseVehicle_1.default && t.VehicleActorComponent) {
                TsVehicleBlueprintFunctionLibrary.ClearMotorTimer();
                var s = r * CommonDefine_1.MILLIONSECOND_PER_SECOND,
                    u = a * CommonDefine_1.MILLIONSECOND_PER_SECOND;
                if (s < TimerSystem_1.MIN_TIME || u < TimerSystem_1.MIN_TIME) Log_1.Log.CheckError() && Log_1.Log
                    .Error("Motor", 72, "MotorAppearance 时间设置 太小了", ["hangTime", r], ["disappearTime", a]);
                else {
                    e && (r = t.VehicleActorComponent.Entity.CheckGetComponent(221))
                        ?.HasTag(photographTagId) && r?.AddTag(photographTagId), TsVehicleBlueprintFunctionLibrary
                        .CurrentMotor = new WeakRef(t);
                    const _ = t.VehicleActorComponent.Entity.CheckGetComponent(269);
                    _?.SetForceSpeed(Vector_1.Vector.ZeroVector), _?.DisableUeMovementTick("MotorAppearance"), t
                        .SetDitherEffect(1, 1), EventSystem_1.EventSystem.HasWithTarget(t.VehicleActorComponent
                            .Entity, EventDefine_1.EEventName.OnVehicleBeenEntered,
                            TsVehicleBlueprintFunctionLibrary.OnVehicleBeenEntered) ? Log_1.Log.CheckWarn() && Log_1
                        .Log.Warn("Motor", 72, "MotorAppearance 重复添加事件", ["entityId", i], ["motor", t], ["skillId",
                            n
                        ]) : EventSystem_1.EventSystem.OnceWithTarget(t.VehicleActorComponent.Entity, EventDefine_1
                            .EEventName.OnVehicleBeenEntered, TsVehicleBlueprintFunctionLibrary.OnVehicleBeenEntered
                            );
                    var a = t.VehicleActorComponent.Entity.CheckGetComponent(0)
                        ?.GetPlayerId();
                    a && ((r = (e = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(a))
                                ?.CheckGetComponent(216)) && r.AddTagAddOrRemoveListener(disableMotorcycleTagId,
                                TsVehicleBlueprintFunctionLibrary.OnDisableMotorcycleTagChanged), a = e
                            ?.GetComponent(1)) && ((r = new LogReportDefine_1.MotorSummonGetOnLogEvent)
                            .pos_x = a.ActorLocationProxy.X, r.pos_y = a.ActorLocationProxy.Y, r.pos_z = a
                            .ActorLocationProxy.Z, r.operation_type = 1, LogReportController_1.LogReportController
                            .LogReport(r)), TsVehicleBlueprintFunctionLibrary.MotorDisapperBuffContext = {
                            EntityId: i,
                            BuffId: c,
                            SkillId: n
                        }, TsVehicleBlueprintFunctionLibrary.MotorHangTimerHandle = TimerSystem_1.TimerSystem.Delay(
                            e => {
                                t?.IsValid() && (_?.EnableUeMovementTick("MotorAppearance"), 0 < o) &&
                                    TsVehicleBlueprintFunctionLibrary.AddBuffToVehicleFromGA(i, t, o, n, 1)
                            }, s), TsVehicleBlueprintFunctionLibrary.MotorDisappearTimerHandle = TimerSystem_1
                        .TimerSystem.Delay(e => {
                            TsVehicleBlueprintFunctionLibrary.ExitMotorAppearance(i, c, n)
                        }, u), TsVehicleBlueprintFunctionLibrary.MotorCheckDistanceTimerHandle = TimerSystem_1
                        .TimerSystem.Forever(e => {
                            var t, r = TsVehicleBlueprintFunctionLibrary.CurrentMotor?.deref();
                            r?.IsValid() && (t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity
                                    .CheckGetComponent(1)
                                    ?.ActorLocationProxy, r = r.VehicleActorComponent?.Entity.CheckGetComponent(
                                        1)
                                    ?.ActorLocationProxy, t) && r && (t.Subtraction(r, MathUtils_1.MathUtils
                                        .CommonTempVector), MathUtils_1.MathUtils.CommonTempVector
                                .SizeSquared() > l * l) && TsVehicleBlueprintFunctionLibrary
                                .ExitMotorAppearance(i, c, n)
                        }, .5 * CommonDefine_1.MILLIONSECOND_PER_SECOND)
                }
            }
        }
        static SummonAndRideMotorcycle(e, t, r) {
            const i = EntitySystem_1.EntitySystem.GetComponent(e, 3);
            if (i) {
                var n = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
                const a = FollowUtils_1.FollowUtils.GetPlayerFollowVehicle(n, "Motorcycle");
                if (a?.Valid && a.Entity) {
                    var o = a.Entity.GetComponent(269);
                    if (o) {
                        var l = o.GetMotorcycleSummonTrans(e, t);
                        if (l) {
                            r = Number(r);
                            if (0 !== r)
                                if (!a.Entity.GetComponent(44)
                                    ?.BeginSkill(r, {
                                        Reason: "SummonAndRideMotorcycle"
                                    })) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 67,
                                    "SummonAndRideMotorcycle Error. Begin Skill Failed"));
                            r = a.Entity.GetComponent(251), l = (r.SetActorTransform(l.ToUeTransform(),
                                    "SummonAndRideMotorcycle", !1, 1), ControllerHolder_1.ControllerHolder
                                .CreatureController.SetEntityEnable(a.Entity, !0, "SummonAndRideMotorcycle", !
                                1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6,
                                    "SummonAndRideMotorcycle Step1", ["Actor", i.Actor.GetName()], ["tmpTrans",
                                        l
                                    ]), TimerSystem_1.TimerSystem.Next(() => {
                                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6,
                                            "SummonAndRideMotorcycle Step2", ["motorHandle.Valid", a.Valid],
                                            ["actorComp.Entity.Active", i.Entity.Active]), a.Valid && i
                                        .Entity.Active && a.Entity.GetComponent(254)
                                        ?.TryEnterAtOnce(i.Entity, 0, "SummonAndRideMotorcycle", !0)
                                }), i.Entity.GetComponent(50)), o = (l && o.SetGravityDirectWithoutRotate(l
                                .GravityDirect), Protocol_1.Aki.Protocol.Pxg.create()), l = (o.F4n = 0, o.Exg =
                                MathUtils_1.MathUtils.NumberToLong(r.CreatureData.GetCreatureDataId()), o.wn1 =
                                Protocol_1.Aki.Protocol.wn1.create(), o.wn1.l8n = Protocol_1.Aki.Protocol.Gks
                                .create(), t.GetLocation()), l = (o.wn1.l8n.X = l.X, o.wn1.l8n.Y = l.Y, o.wn1
                                .l8n.Z = l.Z, o.wn1._8n = Protocol_1.Aki.Protocol.D2s.create(), t.GetRotation()
                                .Rotator()), t = (o.wn1._8n.Roll = l.Roll, o.wn1._8n.Pitch = l.Pitch, o.wn1._8n
                                .Yaw = l.Yaw, CombatMessage_1.CombatNet.Send(27924, i.Entity, o),
                                new LogReportDefine_1.MotorSummonGetOnLogEvent);
                            return t.pos_x = i.ActorLocationProxy.X, t.pos_y = i.ActorLocationProxy.Y, t.pos_z = i
                                .ActorLocationProxy.Z, t.operation_type = 3, LogReportController_1
                                .LogReportController.LogReport(t), r?.Actor
                        }
                        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 67,
                            "SummonAndRideMotorcycle Error. SummonTrans Undefined")
                    } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6,
                        "SummonAndRideMotorcycle Error. Not a Motor.", ["Actor", i.Actor.GetName()], [
                            "follower", a.Entity.GetComponent(1)
                            ?.Owner?.GetName()
                        ])
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6,
                    "SummonAndRideMotorcycle Error. No Follower.", ["Actor", i.Actor.GetName()], ["PlayerId", n]
                    )
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6,
                "SummonAndRideMotorcycle Error. No ActorComp.", ["ActorEntityId", e])
        }
        static GetPassengerOnVehicle(e, t) {
            e = EntitySystem_1.EntitySystem.GetComponent(e, 254);
            if (e) {
                e = e.SeatInfoMap.get(t);
                if (e) return e.PassengerEntity?.GetComponent(3)
                    ?.Actor
            }
        }
        static SetMotorAndroidInitParams(t) {
            if (Info_1.Info.IsAndroidPlatform()) {
                var r = new UE.MotorShapeConfig;
                r.BodyShape = t.MotorShapeConfig.BodyShape, r.FrontWheelShape = t.MotorShapeConfig.FrontWheelShape,
                    r.BackWheelShape = t.MotorShapeConfig.BackWheelShape;
                for (let e = 0; e < t.MotorShapeConfig.BodyOtherShapes.Num(); ++e) r.BodyOtherShapes.Add(t
                    .MotorShapeConfig.BodyOtherShapes.Get(e));
                r.FrontWheelShape.AccurateCheckCount = 3, r.BackWheelShape.AccurateCheckCount = 3, t
                    .MotorShapeConfig = r, t.MaxSimulationIterations = 1
            }
        }
        static NeedSimulateMotorIk(e) {
            return !Info_1.Info.IsAndroidPlatform() && !Info_1.Info.IsIosPlatform() && void 0 !== (e =
                    EntitySystem_1.EntitySystem.GetComponent(e, 0)) && e.GetPlayerId() !== ModelManager_1
                .ModelManager.CreatureModel.GetPlayerId()
        }
        static IsVehicleInCatapult(e) {
            return EntitySystem_1.EntitySystem.GetComponent(e, 338)
                ?.Active ?? !1
        }
        static HasVehicleCatapultReachedTarget(e) {
            return EntitySystem_1.EntitySystem.GetComponent(e, 338)
                ?.GetHasReachedTarget() ?? !1
        }
    }(exports.TsVehicleBlueprintFunctionLibrary = TsVehicleBlueprintFunctionLibrary)
    .MotorHangTimerHandle = void 0, TsVehicleBlueprintFunctionLibrary.MotorDisappearTimerHandle = void 0,
    TsVehicleBlueprintFunctionLibrary.MotorCheckDistanceTimerHandle = void 0, TsVehicleBlueprintFunctionLibrary
    .CurrentMotor = void 0, TsVehicleBlueprintFunctionLibrary.MotorDisapperBuffContext = void 0,
    TsVehicleBlueprintFunctionLibrary.OnVehicleBeenEntered = e => {
        TsVehicleBlueprintFunctionLibrary.ClearMotorTimer();
        e = e.VehicleEntity?.CheckGetComponent(221);
        e?.HasTag(photographTagId) && e?.RemoveTag(photographTagId), TsVehicleBlueprintFunctionLibrary.CurrentMotor =
            void 0, ModelManager_1.ModelManager.VehicleModel.MaterialControllerHandles.clear()
    }, TsVehicleBlueprintFunctionLibrary.OnAddMaterialController = (e, t, r) => {
        ModelManager_1.ModelManager.VehicleModel.MaterialControllerHandles.add(r), Log_1.Log.CheckInfo() && Log_1.Log
            .Info("Motor", 72, "OnAddMaterialController", ["handle", r], ["handles", ModelManager_1.ModelManager
                .VehicleModel.MaterialControllerHandles
            ])
    }, TsVehicleBlueprintFunctionLibrary.OnRemoveMaterialController = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Motor", 72, "OnRemoveMaterialController", ["handle", e], [
                "CurrentHandles", ModelManager_1.ModelManager.VehicleModel.MaterialControllerHandles
            ]), ModelManager_1.ModelManager.VehicleModel.MaterialControllerHandles.delete(e) && 0 === ModelManager_1
            .ModelManager.VehicleModel.MaterialControllerHandles.size && (e = TsVehicleBlueprintFunctionLibrary
                .CurrentMotor?.deref(), TsVehicleBlueprintFunctionLibrary.CurrentMotor = void 0, e?.IsValid()) && e
            .VehicleActorComponent && e.CharRenderingComponent && (ControllerHolder_1.ControllerHolder
                .CreatureController.SetEntityEnable(e.VehicleActorComponent.Entity, !1, "OnRemoveMaterialController", !
                    0), EventSystem_1.EventSystem.HasWithTarget(e.CharRenderingComponent, EventDefine_1.EEventName
                    .OnAddMaterialController, TsVehicleBlueprintFunctionLibrary.OnAddMaterialController) &&
                EventSystem_1.EventSystem.RemoveWithTarget(e.CharRenderingComponent, EventDefine_1.EEventName
                    .OnAddMaterialController, TsVehicleBlueprintFunctionLibrary.OnAddMaterialController), EventSystem_1
                .EventSystem.RemoveWithTarget(e.CharRenderingComponent, EventDefine_1.EEventName
                    .OnRemoveMaterialController, TsVehicleBlueprintFunctionLibrary.OnRemoveMaterialController))
    }, TsVehicleBlueprintFunctionLibrary.OnDisableMotorcycleTagChanged = (e, t) => {
        e === disableMotorcycleTagId && (e = TsVehicleBlueprintFunctionLibrary.MotorDisapperBuffContext ?? {
            EntityId: 0,
            BuffId: BigInt(0),
            SkillId: ""
        }, TsVehicleBlueprintFunctionLibrary.ExitMotorAppearance(e.EntityId, e.BuffId, e.SkillId))
    }, exports.default = TsVehicleBlueprintFunctionLibrary;
//# sourceMappingURL=TsVehicleBlueprintFunctionLibrary.js.map
