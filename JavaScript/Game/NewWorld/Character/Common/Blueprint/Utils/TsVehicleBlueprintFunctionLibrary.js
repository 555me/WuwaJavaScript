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
    EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../../Global"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiCameraAnimationManager_1 = require("../../../../../Module/UiCameraAnimation/UiCameraAnimationManager"),
    TsBaseVehicle_1 = require("../../../../Vehicle/TsBaseVehicle"),
    FollowFunctionLibrary_1 = require("../../Component/Abilities/Follow/FollowFunctionLibrary"),
    photographTagId = 2108050602,
    disableMotorcycleTagId = 379437700;
class TsVehicleBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary {
    Constructor() {}
    static UpdateVehiclePerformData(e, t, i, r) {
        e = EntitySystem_1.EntitySystem.GetComponent(e, 260);
        e && ((0, puerts_1.$set)(t, e.IsBeingImpacted), (0, puerts_1.$set)(i, e.CollisionDirection), (0, puerts_1.$set)(r, e.CollisionStrength))
    }
    static UpdateDrivedVehiclePerformData(e, t, i, r) {
        e = EntitySystem_1.EntitySystem.GetComponent(e, 242)?.VehicleEntity?.GetComponent(260);
        e && ((0, puerts_1.$set)(t, e.IsBeingImpacted), (0, puerts_1.$set)(i, e.CollisionDirection), (0, puerts_1.$set)(r, e.CollisionStrength))
    }
    static GetVehicleImpactInfo(e, t, i, r) {
        e = EntitySystem_1.EntitySystem.GetComponent(e, 267);
        e && TsVehicleBlueprintFunctionLibrary.GetVehicleImpactInfoInternal(e, t, i, r)
    }
    static GetDrivingVehicleImpactInfo(e, t, i, r) {
        e = EntitySystem_1.EntitySystem.GetComponent(e, 242)?.VehicleEntity?.GetComponent(267);
        e && TsVehicleBlueprintFunctionLibrary.GetVehicleImpactInfoInternal(e, t, i, r)
    }
    static GetVehicleImpactInfoInternal(e, t, i, r) {
        (0, puerts_1.$set)(t, e.IsBeingImpacted), (0, puerts_1.$set)(i, e.ImpactedVelocity.ToUeVectorOld()), (0, puerts_1.$set)(r, e.CacheImpactHitResult)
    }
    static UpdateAnimInfo(e) {
        TsVehicleBlueprintFunctionLibrary.UpdateAnimInfoMove(e), TsVehicleBlueprintFunctionLibrary.UpdateAnimInfoUnifiedState(e)
    }
    static UpdateAnimInfoMove(e) {
        var t, i, r, n = EntitySystem_1.EntitySystem.GetComponent(e, 248);
        n?.Valid && (t = n.MainAnimInstance?.LogicParams)?.IsValid() && (n = n.AnimLogicParamsSetter, (i = EntitySystem_1.EntitySystem.GetComponent(e, 247))?.Valid && (r = i.InputDirectProxy, n.InputDirect.Equals(r) || (n.InputDirect.DeepCopy(r), t.InputDirectRef = r.ToUeVectorOld()), r = i.InputRotatorProxy, n.InputRotator.Equals(r) || (n.InputRotator.DeepCopy(r), t.InputRotatorRef = r.ToUeRotator())), (i = EntitySystem_1.EntitySystem.GetComponent(e, 249))?.Valid) && (r = i.Acceleration, n.Acceleration.Equals(r) || (n.Acceleration.DeepCopy(r), t.AccelerationRef = r.ToUeVectorOld()), e = i.IsMoving, n.IsMoving !== e && (n.IsMoving = e, t.IsMovingRef = e), r = i.HasMoveInput, n.HasMoveInput !== r && (n.HasMoveInput = r, t.HasMoveInputRef = r), e = i.Speed, n.Speed !== e) && (n.Speed = e, t.SpeedRef = e)
    }
    static UpdateAnimInfoUnifiedState(e) {
        var t, i, e = EntitySystem_1.EntitySystem.GetComponent(e, 248);
        e?.Valid && (t = e.MainAnimInstance?.LogicParams)?.IsValid() && (e = e.AnimLogicParamsSetter, i = ModelManager_1.ModelManager.PlotModel.IsInInteraction || ModelManager_1.ModelManager.PlotModel.IsInPlot && "LevelD" !== ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel, e.IsInPerformingPlot !== i && (e.IsInPerformingPlot = i, t.bIsInPerformingPlot = i), i = ModelManager_1.ModelManager.PlotModel.IsInPlot && ("LevelA" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel || "LevelB" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel), e.IsInSequence !== i && (e.IsInSequence = i, t.bIsInSequence = i), i = UiCameraAnimationManager_1.UiCameraAnimationManager.IsDisablePlayer(), e.IsInUiCamera !== i) && (e.IsInUiCamera = i, t.bIsInUiCamera = i)
    }
    static GetAndResetEnterSprint(e) {
        var t, e = EntitySystem_1.EntitySystem.GetComponent(e, 260);
        return !!e && (t = e.IsEnterSprint, e.IsEnterSprint = !1, t)
    }
    static GetDrivedVehicleSeatRot(e, t) {
        e = EntitySystem_1.EntitySystem.GetComponent(e, 242);
        if (!e?.VehicleEntity) return !1;
        var i = e.Seat;
        if (-1 === i) return !1;
        e = e.VehicleEntity.GetComponent(260);
        if (!e?.IsWaterfallMove) {
            if (MathUtils_1.MathUtils.CommonTempRotator.Reset(), !e?.GetDrivedVehicleSeatLocalRot(i, MathUtils_1.MathUtils.CommonTempRotator)) return !1;
            e = (0, puerts_1.$unref)(t);
            e.Pitch = MathUtils_1.MathUtils.CommonTempRotator.Pitch, e.Yaw = MathUtils_1.MathUtils.CommonTempRotator.Yaw, e.Roll = MathUtils_1.MathUtils.CommonTempRotator.Roll
        }
        return !0
    }
    static ConvertAngleToPassengerSpace(e, t) {
        var e = EntitySystem_1.EntitySystem.GetComponent(e, 242);
        return e?.IsOnVehicle ? (e = -e.SeatReletiveTrans.GetRotation().Rotator().Yaw, MathUtils_1.MathUtils.WrapAngle(t + e)) : 0
    }
    static GetVehicleVelocity(e, t) {
        e = EntitySystem_1.EntitySystem.GetComponent(e, 247);
        if (!e?.Actor?.IsValid()) return !1;
        var i = MathUtils_1.MathUtils.CommonTempVector;
        i.Reset();
        e.Entity.GetComponent(246)?.GetVehicleVelocity(i);
        e = (0, puerts_1.$unref)(t);
        return e.X = i.X, e.Y = i.Y, e.Z = i.Z, !0
    }
    static GetDrivedVehicleVelocity(e, t) {
        e = EntitySystem_1.EntitySystem.GetComponent(e, 242);
        if (!e?.IsOnVehicle) return !1;
        if (!e.VehicleEntity.GetComponent(247)?.Actor?.IsValid()) return !1;
        var i = MathUtils_1.MathUtils.CommonTempVector;
        i.Reset();
        e.VehicleEntity.GetComponent(246)?.GetVehicleVelocity(i);
        e = (0, puerts_1.$unref)(t);
        return e.X = i.X, e.Y = i.Y, e.Z = i.Z, !0
    }
    static GetVehicleRotiationSpeed(e) {
        e = EntitySystem_1.EntitySystem.GetComponent(e, 247);
        return e?.Actor?.IsValid() ? e.SimulatedRotYawSpeed : 0
    }
    static GetDrivedVehicleRotiationSpeed(e) {
        var e = EntitySystem_1.EntitySystem.GetComponent(e, 242);
        return e?.IsOnVehicle && (e = e.VehicleEntity.GetComponent(247))?.Actor?.IsValid() ? e.SimulatedRotYawSpeed : 0
    }
    static SmoothVehicleRotation(e, t, i, r) {
        EntitySystem_1.EntitySystem.GetComponent(e, 249)?.SmoothVehicleRotation(t, i, Time_1.Time.DeltaTimeSeconds, !1, r)
    }
    static AddBuffToVehicleFromGA(e, t, i, r, n) {
        var o, l, a = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(e);
        a && (o = (e = EntitySystem_1.EntitySystem.GetComponent(e, 40)?.GetSkill(Number(r)))?.MNc, e = e?.AbilityClass?.GetName(), t instanceof TsBaseVehicle_1.default) && ((l = t.VehicleActorComponent.Entity.CheckGetComponent(183)) ? l.AddBuff(Number(i), {
            InstigatorId: a,
            Reason: `技能${r}GA${e}的buff添加`,
            PreMessageId: o,
            OuterStackCount: n
        }) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 82, "添加buff对象没有BuffComponent", ["Target", t.GetName()], ["BuffId", i]))
    }
    static IsSpecificVehicle(e, t) {
        e = e.CheckGetComponent(242);
        return !(!e || !e.VehicleEntity?.Valid) && e.VehicleType === t
    }
    static TryGetPlayerMotorEntityId() {
        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (e) return (TsVehicleBlueprintFunctionLibrary.IsSpecificVehicle(e.Entity, "Motorcycle") ? e.Entity.CheckGetComponent(242)?.VehicleEntity : (e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), FollowFunctionLibrary_1.FollowFunctionLibrary.GetPlayerFollowVehicle(e, "Motorcycle")?.Entity))?.Id
    }
    static ClearMotorTimer() {
        TimerSystem_1.TimerSystem.Has(TsVehicleBlueprintFunctionLibrary.MotorCheckDistanceTimerHandle) && TimerSystem_1.TimerSystem.Remove(TsVehicleBlueprintFunctionLibrary.MotorCheckDistanceTimerHandle), TimerSystem_1.TimerSystem.Has(TsVehicleBlueprintFunctionLibrary.MotorDisappearTimerHandle) && TimerSystem_1.TimerSystem.Remove(TsVehicleBlueprintFunctionLibrary.MotorDisappearTimerHandle), TimerSystem_1.TimerSystem.Has(TsVehicleBlueprintFunctionLibrary.MotorHangTimerHandle) && TimerSystem_1.TimerSystem.Remove(TsVehicleBlueprintFunctionLibrary.MotorHangTimerHandle);
        var e, t = TsVehicleBlueprintFunctionLibrary.CurrentMotor?.deref();
        t?.IsValid() && t.CharRenderingComponent?.IsValid() && (EventSystem_1.EventSystem.HasWithTarget(t.CharRenderingComponent, EventDefine_1.EEventName.OnAddMaterialController, TsVehicleBlueprintFunctionLibrary.OnAddMaterialController) && EventSystem_1.EventSystem.RemoveWithTarget(t.CharRenderingComponent, EventDefine_1.EEventName.OnAddMaterialController, TsVehicleBlueprintFunctionLibrary.OnAddMaterialController), EventSystem_1.EventSystem.HasWithTarget(t.CharRenderingComponent, EventDefine_1.EEventName.OnRemoveMaterialController, TsVehicleBlueprintFunctionLibrary.OnRemoveMaterialController) && EventSystem_1.EventSystem.RemoveWithTarget(t.CharRenderingComponent, EventDefine_1.EEventName.OnRemoveMaterialController, TsVehicleBlueprintFunctionLibrary.OnRemoveMaterialController), (e = t.VehicleActorComponent?.Entity.CheckGetComponent(0)?.GetPlayerId()) && (e = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e)?.CheckGetComponent(210)) && e.RemoveTagAddOrRemoveListener(disableMotorcycleTagId, TsVehicleBlueprintFunctionLibrary.OnDisableMotorcycleTagChanged), TsVehicleBlueprintFunctionLibrary.MotorDisapperBuffContext = void 0, t.SetDitherEffect(1, 1))
    }
    static ClearMotorAppearanceTag(e) {
        e instanceof TsBaseVehicle_1.default && (e = e.VehicleActorComponent.Entity.CheckGetComponent(215))?.HasTag(photographTagId) && e?.RemoveTag(photographTagId)
    }
    static ExitMotorAppearance(e, t, i) {
        TsVehicleBlueprintFunctionLibrary.ClearMotorTimer();
        var r = TsVehicleBlueprintFunctionLibrary.CurrentMotor?.deref();
        r?.IsValid() && r.VehicleActorComponent ? (TsVehicleBlueprintFunctionLibrary.ClearMotorAppearanceTag(r), EventSystem_1.EventSystem.HasWithTarget(r.VehicleActorComponent.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, TsVehicleBlueprintFunctionLibrary.OnVehicleBeenEntered) && EventSystem_1.EventSystem.RemoveWithTarget(r.VehicleActorComponent.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, TsVehicleBlueprintFunctionLibrary.OnVehicleBeenEntered), 0 < t && r.CharRenderingComponent ? (EventSystem_1.EventSystem.HasWithTarget(r.CharRenderingComponent, EventDefine_1.EEventName.OnAddMaterialController, TsVehicleBlueprintFunctionLibrary.OnAddMaterialController) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Motor", 72, "ExitMotorAppearance OnAddMaterialController 事件已存在") : EventSystem_1.EventSystem.AddWithTarget(r.CharRenderingComponent, EventDefine_1.EEventName.OnAddMaterialController, TsVehicleBlueprintFunctionLibrary.OnAddMaterialController), EventSystem_1.EventSystem.HasWithTarget(r.CharRenderingComponent, EventDefine_1.EEventName.OnRemoveMaterialController, TsVehicleBlueprintFunctionLibrary.OnRemoveMaterialController) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Motor", 72, "ExitMotorAppearance OnRemoveMaterialController 事件已存在") : EventSystem_1.EventSystem.AddWithTarget(r.CharRenderingComponent, EventDefine_1.EEventName.OnRemoveMaterialController, TsVehicleBlueprintFunctionLibrary.OnRemoveMaterialController), TsVehicleBlueprintFunctionLibrary.AddBuffToVehicleFromGA(e, r, t, i, 1)) : (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r.VehicleActorComponent.Entity, !1, "OnRemoveMaterialController", !0), TsVehicleBlueprintFunctionLibrary.CurrentMotor = void 0)) : TsVehicleBlueprintFunctionLibrary.CurrentMotor = void 0
    }
    static MotorAppearance(r, t, n, e = !0, i = 2, o = BigInt(0), l = 1e3, a = 60, c = BigInt(0)) {
        if (t instanceof TsBaseVehicle_1.default && t.VehicleActorComponent) {
            TsVehicleBlueprintFunctionLibrary.ClearMotorTimer();
            var s = i * CommonDefine_1.MILLIONSECOND_PER_SECOND,
                u = a * CommonDefine_1.MILLIONSECOND_PER_SECOND;
            if (s < TimerSystem_1.MIN_TIME || u < TimerSystem_1.MIN_TIME) Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 72, "MotorAppearance 时间设置 太小了", ["hangTime", i], ["disappearTime", a]);
            else {
                e && (i = t.VehicleActorComponent.Entity.CheckGetComponent(215))?.HasTag(photographTagId) && i?.AddTag(photographTagId), TsVehicleBlueprintFunctionLibrary.CurrentMotor = new WeakRef(t);
                const y = t.VehicleActorComponent.Entity.CheckGetComponent(265);
                y?.SetForceSpeed(Vector_1.Vector.ZeroVector), y?.DisableUeMovementTick("MotorAppearance"), t.SetDitherEffect(1, 1), EventSystem_1.EventSystem.HasWithTarget(t.VehicleActorComponent.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, TsVehicleBlueprintFunctionLibrary.OnVehicleBeenEntered) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Motor", 72, "MotorAppearance 重复添加事件", ["entityId", r], ["motor", t], ["skillId", n]) : EventSystem_1.EventSystem.OnceWithTarget(t.VehicleActorComponent.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, TsVehicleBlueprintFunctionLibrary.OnVehicleBeenEntered);
                a = t.VehicleActorComponent.Entity.CheckGetComponent(0)?.GetPlayerId();
                a && (e = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(a)?.CheckGetComponent(210)) && e.AddTagAddOrRemoveListener(disableMotorcycleTagId, TsVehicleBlueprintFunctionLibrary.OnDisableMotorcycleTagChanged), TsVehicleBlueprintFunctionLibrary.MotorDisapperBuffContext = {
                    EntityId: r,
                    BuffId: c,
                    SkillId: n
                }, TsVehicleBlueprintFunctionLibrary.MotorHangTimerHandle = TimerSystem_1.TimerSystem.Delay(e => {
                    t?.IsValid() && (y?.EnableUeMovementTick("MotorAppearance"), 0 < o) && TsVehicleBlueprintFunctionLibrary.AddBuffToVehicleFromGA(r, t, o, n, 1)
                }, s), TsVehicleBlueprintFunctionLibrary.MotorDisappearTimerHandle = TimerSystem_1.TimerSystem.Delay(e => {
                    TsVehicleBlueprintFunctionLibrary.ExitMotorAppearance(r, c, n)
                }, u), TsVehicleBlueprintFunctionLibrary.MotorCheckDistanceTimerHandle = TimerSystem_1.TimerSystem.Forever(e => {
                    var t, i = TsVehicleBlueprintFunctionLibrary.CurrentMotor?.deref();
                    i?.IsValid() && (t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity.CheckGetComponent(1)?.ActorLocationProxy, i = i.VehicleActorComponent?.Entity.CheckGetComponent(1)?.ActorLocationProxy, t) && i && (t.Subtraction(i, MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils.CommonTempVector.SizeSquared() > l * l) && TsVehicleBlueprintFunctionLibrary.ExitMotorAppearance(r, c, n)
                }, .5 * CommonDefine_1.MILLIONSECOND_PER_SECOND)
            }
        }
    }
    static SummonAndRideMotorcycle(e, t, i) {
        const r = EntitySystem_1.EntitySystem.GetComponent(e, 3);
        if (r) {
            var n = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
            const l = FollowFunctionLibrary_1.FollowFunctionLibrary.GetPlayerFollowVehicle(n, "Motorcycle");
            if (l?.Valid && l.Entity) {
                var o = l.Entity.GetComponent(265);
                if (o) {
                    o = o.GetMotorcycleSummonTrans(e, t);
                    if (o) {
                        t = Number(i);
                        if (0 !== t)
                            if (!l.Entity.GetComponent(40)?.BeginSkill(t, {
                                    Reason: "SummonAndRideMotorcycle"
                                })) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 67, "SummonAndRideMotorcycle Error. Begin Skill Failed"));
                        i = l.Entity.GetComponent(247);
                        return i?.SetActorTransform(o.ToUeTransform(), "SummonAndRideMotorcycle", !1, 1), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(l.Entity, !0, "SummonAndRideMotorcycle", !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "SummonAndRideMotorcycle Step1", ["Actor", r.Actor.GetName()], ["tmpTrans", o]), TimerSystem_1.TimerSystem.Next(() => {
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "SummonAndRideMotorcycle Step2", ["motorHandle.Valid", l.Valid], ["actorComp.Entity.Active", r.Entity.Active]), l.Valid && r.Entity.Active && l.Entity.GetComponent(250)?.TryEnterAtOnce(r.Entity, 0, "SummonAndRideMotorcycle")
                        }), i?.Actor
                    }
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 67, "SummonAndRideMotorcycle Error. SummonTrans Undefined")
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6, "SummonAndRideMotorcycle Error. Not a Motor.", ["Actor", r.Actor.GetName()], ["follower", l.Entity.GetComponent(1)?.Owner?.GetName()])
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6, "SummonAndRideMotorcycle Error. No Follower.", ["Actor", r.Actor.GetName()], ["PlayerId", n])
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6, "SummonAndRideMotorcycle Error. No ActorComp.", ["ActorEntityId", e])
    }
    static GetPassengerOnVehicle(e, t) {
        e = EntitySystem_1.EntitySystem.GetComponent(e, 250);
        if (e) {
            e = e.SeatInfoMap.get(t);
            if (e) return e.PassengerEntity?.GetComponent(3)?.Actor
        }
    }
    static SetMotorAndroidInitParams(t) {
        if (Info_1.Info.IsAndroidPlatform()) {
            var i = new UE.MotorShapeConfig;
            i.BodyShape = t.MotorShapeConfig.BodyShape, i.FrontWheelShape = t.MotorShapeConfig.FrontWheelShape, i.BackWheelShape = t.MotorShapeConfig.BackWheelShape;
            for (let e = 0; e < t.MotorShapeConfig.BodyOtherShapes.Num(); ++e) i.BodyOtherShapes.Add(t.MotorShapeConfig.BodyOtherShapes.Get(e));
            i.FrontWheelShape.AccurateCheckCount = 3, i.BackWheelShape.AccurateCheckCount = 3, t.MotorShapeConfig = i, t.MaxSimulationIterations = 1
        }
    }
}(exports.TsVehicleBlueprintFunctionLibrary = TsVehicleBlueprintFunctionLibrary).MotorHangTimerHandle = void 0, TsVehicleBlueprintFunctionLibrary.MotorDisappearTimerHandle = void 0, TsVehicleBlueprintFunctionLibrary.MotorCheckDistanceTimerHandle = void 0, TsVehicleBlueprintFunctionLibrary.CurrentMotor = void 0, TsVehicleBlueprintFunctionLibrary.MotorDisapperBuffContext = void 0, TsVehicleBlueprintFunctionLibrary.OnVehicleBeenEntered = e => {
    TsVehicleBlueprintFunctionLibrary.ClearMotorTimer();
    e = e.VehicleEntity?.CheckGetComponent(215);
    e?.HasTag(photographTagId) && e?.RemoveTag(photographTagId), TsVehicleBlueprintFunctionLibrary.CurrentMotor = void 0, ModelManager_1.ModelManager.VehicleModel.MaterialControllerHandles.clear()
}, TsVehicleBlueprintFunctionLibrary.OnAddMaterialController = (e, t, i) => {
    ModelManager_1.ModelManager.VehicleModel.MaterialControllerHandles.add(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Motor", 72, "OnAddMaterialController", ["handle", i], ["handles", ModelManager_1.ModelManager.VehicleModel.MaterialControllerHandles])
}, TsVehicleBlueprintFunctionLibrary.OnRemoveMaterialController = e => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Motor", 72, "OnRemoveMaterialController", ["handle", e], ["CurrentHandles", ModelManager_1.ModelManager.VehicleModel.MaterialControllerHandles]), ModelManager_1.ModelManager.VehicleModel.MaterialControllerHandles.delete(e) && 0 === ModelManager_1.ModelManager.VehicleModel.MaterialControllerHandles.size && (e = TsVehicleBlueprintFunctionLibrary.CurrentMotor?.deref(), TsVehicleBlueprintFunctionLibrary.CurrentMotor = void 0, e?.IsValid()) && e.VehicleActorComponent && e.CharRenderingComponent && (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e.VehicleActorComponent.Entity, !1, "OnRemoveMaterialController", !0), EventSystem_1.EventSystem.HasWithTarget(e.CharRenderingComponent, EventDefine_1.EEventName.OnAddMaterialController, TsVehicleBlueprintFunctionLibrary.OnAddMaterialController) && EventSystem_1.EventSystem.RemoveWithTarget(e.CharRenderingComponent, EventDefine_1.EEventName.OnAddMaterialController, TsVehicleBlueprintFunctionLibrary.OnAddMaterialController), EventSystem_1.EventSystem.RemoveWithTarget(e.CharRenderingComponent, EventDefine_1.EEventName.OnRemoveMaterialController, TsVehicleBlueprintFunctionLibrary.OnRemoveMaterialController))
}, TsVehicleBlueprintFunctionLibrary.OnDisableMotorcycleTagChanged = (e, t) => {
    e === disableMotorcycleTagId && (e = TsVehicleBlueprintFunctionLibrary.MotorDisapperBuffContext ?? {
        EntityId: 0,
        BuffId: BigInt(0),
        SkillId: ""
    }, TsVehicleBlueprintFunctionLibrary.ExitMotorAppearance(e.EntityId, e.BuffId, e.SkillId))
}, exports.default = TsVehicleBlueprintFunctionLibrary;
//# sourceMappingURL=TsVehicleBlueprintFunctionLibrary.js.map