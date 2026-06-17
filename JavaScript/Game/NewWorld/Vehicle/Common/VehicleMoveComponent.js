"use strict";
var __decorate = this && this.__decorate || function (t, i, s, h) {
    var e, o = arguments.length,
        r = o < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, h);
    else
        for (var n = t.length - 1; 0 <= n; n--)(e = t[n]) && (r = (o < 3 ? e(r) : 3 < o ? e(i, s, r) : e(i, s)) ||
            r);
    return 3 < o && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleMoveComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    VehiclePathMoveController_1 = require("../Controller/VehiclePathMoveController"),
    MIN_MOVE_SPEED = 20,
    INVALID_FORCE_SPEED = -1e8,
    cannotResponseInputTag = [-648310348, -2044964178, 1008164187, 191377386],
    splineDebugColor = new UE.LinearColor(1, 0, 0, 1),
    HEIGHT_DETECT = 500,
    PROFILE_KEY = "VehicleMoveComponent_GetHeightAboveGround";
let VehicleMoveComponent = class VehicleMoveComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.AnimComp = void 0, this.TagComponent = void 0, this
            .AudioComp = void 0, this.UeMovementMgrComp = void 0, this.VehicleMovement = void 0, this
            .UeMovementDisableHandle = 0, this.AutoUpdateUeMovementTickState = !0, this.IsMoving = !1, this
            .HasMoveInput = !1, this.IsSpecialMove = !1, this.IsMovePath = !1, this.DeltaTimeSeconds = 0, this
            .IsStopInternal = !1, this.ForceSpeed = Vector_1.Vector.Create(INVALID_FORCE_SPEED,
                INVALID_FORCE_SPEED, INVALID_FORCE_SPEED), this.SphereTrace = void 0, this
            .CharHeightAboveGround = -1, this.CharHeightAboveGroundDetectHeight = -1, this
            .CharHeightAboveWater = -1, this.CharHeightAboveWaterDetectHeight = -1, this.Speed = 0, this
            .AimYawRate = 0, this.Acceleration = Vector_1.Vector.Create(), this.PreviousAimYaw = 0, this
            .PreviousVelocity = Vector_1.Vector.Create(), this.TurnRate = 1, this
            .CanMoveWithDistanceInternal = !0, this.CanMoveFromInputInternal = !0, this.AdditiveTurnYaw = 0,
            this.AdditiveTurnYawCache = 0, this.AdditiveTurnDuration = 0, this.AdditiveTurnElapsedTime = 0, this
            .CannotResponseInputCount = 0, this.CanResponseInputTasks = new Array, this.GravityDirectInternal =
            Vector_1.Vector.Create(0, 0, -1), this.GravityUpInternal = Vector_1.Vector.Create(0, 0, 1), this
            .IsStandardGravityInternal = !0, this.DebugCurve = void 0, this.IsSummoningPerform = !1, this
            .CreatureProperty = void 0, this.TmpVector = Vector_1.Vector.Create(), this.TmpVector2 = Vector_1
            .Vector.Create(), this.TmpRotator = Rotator_1.Rotator.Create(), this.TmpTrans = Transform_1
            .Transform.Create(), this.TmpQuat = Quat_1.Quat.Create(), this.TmpQuat2 = Quat_1.Quat.Create(), this
            .zum = 2, this.StopMoveContinuousTime = 0, this.vyf = 1e3, this.UWi = (t, i) => {
                i && 5 === this.VehicleMovement?.MotorSubState && this.VehicleMovement.SetMotorSubState(3)
            }, this.OnResponseInputTagsChanged = (t, i) => {
                i ? (0 === this.CannotResponseInputCount && (this.HasMoveInput = !1), ++this
                    .CannotResponseInputCount) : --this.CannotResponseInputCount
            }, this.OnEnterVehicle = t => {
                t.IsDriver && t.IsRolePassenger() && (this.AutoUpdateUeMovementTickState = !1, this
                    .UeMovementDisableHandle) && (this.UeMovementMgrComp.Enable(this
                    .UeMovementDisableHandle, "进入载具主动启用移动组件Tick"), this.UeMovementDisableHandle = 0)
            }, this.OnLeaveVehicleWrapper = (t, i) => {
                this.OnLeaveVehicle(t, i)
            }
    }
    get CanMoveFromInput() {
        return this.CanMoveFromInputInternal
    }
    set CanMoveFromInput(t) {
        this.CanMoveFromInputInternal = t
    }
    get GravityDirect() {
        return this.GravityDirectInternal
    }
    get GravityUp() {
        return this.GravityUpInternal
    }
    get IsStandardGravity() {
        return this.IsStandardGravityInternal
    }
    OnInit(t) {
        return this.IsStandardGravityInternal = !0, this.GravityDirectInternal.Set(0, 0, -1), this
            .GravityUpInternal.Set(0, 0, 1), !0
    }
    OnStart() {
        if (this.ActorComp = this.Entity.GetComponent(251), this.AnimComp = this.Entity.GetComponent(252), this
            .TagComponent = this.Entity.GetComponent(221), this.AudioComp = this.Entity.GetComponent(259), this
            .InitCreatureProperty(), this.UeMovementMgrComp = this.Entity.GetComponent(263), this
            .UeMovementDisableHandle = this.UeMovementMgrComp.Disable("载具出生时默认关闭移动组件"), this.VehicleMovement =
            this.ActorComp.Actor.GetComponentByClass(UE.KuroVehicleMovementComponent.StaticClass()), !this
            .VehicleMovement) return !1;
        if (this.GravityDirectInternal.FromUeVector(this.VehicleMovement.Kuro_GetGravityDirect()), this
            .IsStandardGravityInternal = Math.abs(this.GravityDirectInternal.Z + 1) < MathUtils_1.MathUtils
            .SmallNumber, this.IsStandardGravityInternal && this.GravityDirectInternal.Set(0, 0, -1), this
            .GravityDirectInternal.UnaryNegation(this.GravityUpInternal), "Motorcycle" === this.ActorComp
            ?.CreatureData.GetBaseInfo()
            ?.Category.VehicleType ? this.zum = this.VehicleMovement.GravityScale : this.VehicleMovement
            .GravityScale = this.zum, this.InitGravityDirect(), this.CannotResponseInputCount = 0, this
            .TagComponent)
            for (const t of cannotResponseInputTag) this.TagComponent.HasTag(t) && ++this
                .CannotResponseInputCount, this.CanResponseInputTasks.push(this.TagComponent
                    .ListenForTagAddOrRemove(t, this.OnResponseInputTagsChanged));
        return EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                .OnVehicleBeenEntered, this.OnEnterVehicle), EventSystem_1.EventSystem.AddWithTarget(this
                .Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.OnLeaveVehicleWrapper), this
            .TagComponent.AddTagAddOrRemoveListener(2131842839, this.UWi), !0
    }
    OnActivate() {
        var t = this.ActorComp.CreatureData.ComponentDataMap.get("pAc")
            ?.pAc;
        t && ControllerHolder_1.ControllerHolder.SyncSplineMoveController.SyncVehicleMoveAlongPath(this.Entity,
            t.dTs)
    }
    OnTick(i) {
        if (this.CharHeightAboveGround = -1, this.CharHeightAboveGroundDetectHeight = -1, this
            .CharHeightAboveWater = -1, this.CharHeightAboveWaterDetectHeight = -1, this.DrawDebugCurve(), super
            .OnTick(i), this.CanMoveWithDistanceInternal = this.Entity.DistanceWithCamera <= 7e3, this
            .ActorComp && (this.DeltaTimeSeconds = i * MathUtils_1.MathUtils.MillisecondToSecond, !this
                .IsSpecialMove)) {
            this.IsStopInternal ? this.Speed = 0 : this.Speed = this.ActorComp.ActorVelocityProxy.Size(), this
                .IsMoving = this.Speed > MIN_MOVE_SPEED, this.IsMovePath || this.AudioComp
                ?.UpdateVehicleMoveSound(this.Speed, this.ActorComp.Owner), this.UpdateUeMovementDisableState(
                i);
            var s = 1 < this.Entity.GetTickInterval() && this.AnimComp?.Valid && this.ActorComp.Owner
                .WasRecentlyRenderedOnScreen();
            let t = void 0;
            s && (t = this.AnimComp.GetMeshTransform()), this.CanResponseInput() ? (this.SetInfoVar(), this
                .CacheVar()) : this.HasMoveInput = !1, this.ActorComp.IsMoveAutonomousProxy && (s && this
                .IsMoving && this.AnimComp.SetModelBuffer(t, i), this.SetInputOrder())
        }
    }
    OnEnd() {
        for (const t of this.CanResponseInputTasks) t.EndTask();
        return this.CanResponseInputTasks.length = 0, this.StopMove(), EventSystem_1.EventSystem
            .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.OnEnterVehicle),
            EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                .OnVehicleBeenLeaved, this.OnLeaveVehicleWrapper), this.TagComponent
            .RemoveTagAddOrRemoveListener(2131842839, this.UWi), !0
    }
    SetInfoVar() {
        this.DeltaTimeSeconds > MathUtils_1.MathUtils.SmallNumber && (this.Acceleration.DeepCopy(this.ActorComp
                    .ActorVelocityProxy), this.Acceleration.SubtractionEqual(this.PreviousVelocity), this
                .Acceleration.DivisionEqual(this.DeltaTimeSeconds), this.AimYawRate = Math.abs(this.ActorComp
                    .ActorRotationProxy.Yaw - this.PreviousAimYaw) / this.DeltaTimeSeconds), this.HasMoveInput =
            GravityUtils_1.GravityUtils.GetPlanarSizeSquared2dForActor(this.ActorComp, this.ActorComp
                .InputDirectProxy) > MathUtils_1.MathUtils.SmallNumber
    }
    CacheVar() {
        this.PreviousVelocity.DeepCopy(this.ActorComp.ActorVelocityProxy), this.PreviousAimYaw = this.ActorComp
            .ActorRotation.Yaw
    }
    InitCreatureProperty() {
        var t = this.Entity.GetComponent(0),
            t = (this.CreatureProperty = t.GetEntityPropertyConfig(), this.ActorComp?.Actor.CharacterMovement);
        t && (t.Mass = this.CreatureProperty.重量, t.HitPriority = this.CreatureProperty.碰撞优先级, t
            .GoThroughPriority = this.CreatureProperty.穿透优先级)
    }
    InitGravityDirect() {
        var t = this.Entity.GetComponent(0);
        this.SetGravityDirect(Vector_1.Vector.Create(t.GetInitGravityDirection()))
    }
    SetGravityDirect(t, i = -1) {
        this.SetGravityDirectByNumber(t.X, t.Y, t.Z, !0, i)
    }
    SetGravityDirectByNumber(t, i, s, h = 0, e = -1) {
        this.TmpVector.X = t, this.TmpVector.Y = i, this.TmpVector.Z = s, this.TmpVector.Normalize() && !this
            .GravityDirectInternal.Equals(this.TmpVector) && (t = 0 < e ? e : Math.acos(Vector_1.Vector
                    .DotProduct(this.GravityDirectInternal, this.TmpVector)) / Math.PI * 500, Vector_1.Vector
                .DotProduct(this.GravityDirectInternal, this.TmpVector) < MathUtils_1.MathUtils
                .KindaSmallNumber - 1 ? (Vector_1.Vector.VectorPlaneProject(this.ActorComp.ActorForwardProxy,
                    this.GravityDirectInternal, this.TmpVector2), this.TmpVector2.Normalize() || (Vector_1
                    .Vector.VectorPlaneProject(this.ActorComp.ActorUpProxy, this.GravityDirectInternal, this
                        .TmpVector2), this.TmpVector2.Normalize()), Quat_1.Quat.ConstructorByAxisAngle(this
                    .TmpVector2, Math.PI, this.TmpQuat)) : Quat_1.Quat.FindBetween(this.GravityDirectInternal,
                    this.TmpVector, this.TmpQuat), this.IsStandardGravityInternal = MathUtils_1.MathUtils
                .IsNearlyEqual(this.TmpVector.Z, -1), this.IsStandardGravityInternal ? this
                .GravityDirectInternal.Set(0, 0, -1) : this.GravityDirectInternal.DeepCopy(this.TmpVector), this
                .GravityDirectInternal.UnaryNegation(this.GravityUpInternal), this.VehicleMovement && this
                .VehicleMovement.Kuro_SetGravityDirect(this.GravityDirectInternal.ToUeVectorOld()), this
                .ActorComp.ActorUpProxy.DotProduct(this.TmpVector) > MathUtils_1.MathUtils.KindaSmallNumber -
                1 && (this.TmpQuat.RotateVector(Vector_1.Vector.UpVectorProxy, this.TmpVector), this.TmpQuat
                    .Multiply(this.ActorComp.ActorQuatProxy, this.TmpQuat2), this.TmpQuat2.Rotator(this
                        .TmpRotator), this.AnimComp ? this.AnimComp.SetLocationAndRotatorWithModelBuffer(this
                        .ActorComp.ActorLocationProxy.ToUeVector(), this.TmpRotator.ToUeRotator(), t,
                        "SetGravity") : this.ActorComp.SetActorRotation(this.TmpRotator.ToUeRotator(),
                        "SetGravity")), this.TmpQuat.RotateVector(this.ActorComp.InputDirectProxy, this
                    .TmpVector), this.ActorComp.SetInputDirect(this.TmpVector), this.TmpQuat.RotateVector(this
                    .ActorComp.InputFacingProxy, this.TmpVector), this.ActorComp.SetInputFacing(this.TmpVector),
                this.ActorComp.ResetGravityRelatedCachedTime())
    }
    SetGravityDirectWithoutRotate(t) {
        this.SetGravityDirectWithoutRotateByNumber(t.X, t.Y, t.Z)
    }
    SetGravityDirectWithoutRotateByNumber(t, i, s, h = 0) {
        this.TmpVector.X = t, this.TmpVector.Y = i, this.TmpVector.Z = s, this.TmpVector.Normalize() && !this
            .GravityDirectInternal.Equals(this.TmpVector) && (this.IsStandardGravityInternal = MathUtils_1
                .MathUtils.IsNearlyEqual(this.TmpVector.Z, -1), this.IsStandardGravityInternal ? this
                .GravityDirectInternal.Set(0, 0, -1) : this.GravityDirectInternal.DeepCopy(this.TmpVector), this
                .GravityDirectInternal.UnaryNegation(this.GravityUpInternal), this.VehicleMovement && this
                .VehicleMovement.Kuro_SetGravityDirect(this.GravityDirectInternal.ToUeVectorOld()), this
                .ActorComp.ResetGravityRelatedCachedTime())
    }
    CanResponseInput() {
        return 0 === this.CannotResponseInputCount
    }
    SpeedScaled(t) {
        return t
    }
    ApplyForceSpeedAndRecordSpeed() {
        this.ForceSpeed.X !== INVALID_FORCE_SPEED && (this.ForceSpeed.ContainsNaN() ? Log_1.Log.CheckError() &&
            Log_1.Log.Error("Movement", 6, "ForceSpeed Nan.", ["V", this.ForceSpeed]) : this.VehicleMovement
            .Velocity = this.ForceSpeed.ToUeVectorOld(), this.ActorComp.ResetCachedVelocityTime(), this
            .ForceSpeed.X = INVALID_FORCE_SPEED)
    }
    SetForceSpeed(t) {
        t.ContainsNaN() && Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6,
            "SetForceSpeed Contains NaN", ["speed", t]), this.ForceSpeed.DeepCopy(t), this.ActorComp && (
            this.ActorComp.SetActorVelocity(this.ForceSpeed), this.ActorComp.ResetCachedVelocityTime())
    }
    OnLeaveVehicle(t, i) {
        t.IsDriver && t.IsRolePassenger() && (this.AutoUpdateUeMovementTickState = !0)
    }
    EnableUeMovementTick(t) {
        this.AutoUpdateUeMovementTickState && this.UeMovementMgrComp && this.UeMovementDisableHandle && (this
            .UeMovementMgrComp.Enable(this.UeMovementDisableHandle, t), this.UeMovementDisableHandle = 0,
            this.StopMoveContinuousTime = 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Vehicle", 50,
            "开启移动组件Tick", ["PbDataId", this.ActorComp?.CreatureData.GetPbDataId()], ["Reason", t])
    }
    DisableUeMovementTick(t) {
        this.AutoUpdateUeMovementTickState && this.UeMovementMgrComp && (this.UeMovementDisableHandle ? Log_1
            .Log.CheckInfo() && Log_1.Log.Info("Vehicle", 72, "关闭移动组件Tick时已经有人Disable了, 保持不变", ["PbDataId",
                this.ActorComp?.CreatureData.GetPbDataId()
            ], ["Reason", t], ["DisableInfo", this.UeMovementMgrComp?.DumpDisableInfo()]) : (this
                .UeMovementDisableHandle = this.UeMovementMgrComp.Disable(t), Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("Vehicle", 72, "关闭移动组件Tick", ["PbDataId", this.ActorComp?.CreatureData
                    .GetPbDataId()
                ], ["Reason", t])))
    }
    UpdateUeMovementDisableState(t) {
        !this.AutoUpdateUeMovementTickState || this.IsSummoningPerform || (this.UeMovementDisableHandle ? this
            .IsMoving && this.EnableUeMovementTick("有速度自动启用移动组件Tick") : this.IsMoving || (this
                .StopMoveContinuousTime += t, this.StopMoveContinuousTime - this.vyf < MathUtils_1.MathUtils
                .KindaSmallNumber) || (this.StopMoveContinuousTime = 0, this.SetForceSpeed(Vector_1.Vector
                .ZeroVector), this.DisableUeMovementTick("无速度自动关闭移动组件Tick")))
    }
    CanMove() {
        return this.CanMoveFromInputInternal && this.CanMoveWithDistanceInternal
    }
    get CanMoveWithDistance() {
        return this.CanMoveWithDistanceInternal
    }
    GetMovingSplineId() {
        return VehiclePathMoveController_1.VehiclePathMoveController.GetMovingSplineId(this.Entity)
    }
    MoveAlongPath(i) {
        const s = VehiclePathMoveController_1.VehiclePathMoveController.CreateMoveTaskFromSplineId(this.Entity,
            i.SplineId);
        var t;
        s?.IsValid() && (t = i.StartFromNearest ? this.FindNearestNextPoint(s.CurveInfo.SplineCurve) : 0, s
            .JumpToPoint(t), !i.ForceToFirstPoint && (s.GetTransformAtSplineIndex(t, this.TmpTrans), t = s
                .CurveInfo.SplineConfig?.TransitionSpeed || s.CurveInfo.SplineCurve.GetSplineLength() / s
                .CurveInfo.TotalTime, (t = VehiclePathMoveController_1.VehiclePathMoveController
                    .CreateMoveToTask(this.Entity, this.TmpTrans, t))
                ?.IsValid()) ? (t.CurveInfo.SplineId = -i.SplineId, t.NeedSync = i.NeedSync ?? !0, t
                .SimulateRotation &&= i.SimulateRotation ?? !0, t.OnMoveEndHandle = t => {
                    t ? (VehiclePathMoveController_1.VehiclePathMoveController.AddSplineMoveTask(s), this
                        .DebugCurve = s.CurveInfo?.SplineCurve, i.OnArriveStartPointHandle && i
                        .OnArriveStartPointHandle(t)) : i.OnMoveEndHandle && i.OnMoveEndHandle(!1)
                }, s.NeedSync = i.NeedSync ?? !0, s.SimulateRotation = i.SimulateRotation ?? !0, s
                .KeepForward = i.KeepForward ?? !1, s.EnableDynamicGravity(!!i.DynamicGravity), s
                .OnMoveEndHandle = t => {
                    i.OnMoveEndHandle && i.OnMoveEndHandle(t), this.DebugCurve = void 0
                }, VehiclePathMoveController_1.VehiclePathMoveController.AddSplineMoveTask(t), this
                .DebugCurve = t.CurveInfo?.SplineCurve) : (VehiclePathMoveController_1
                .VehiclePathMoveController.AddSplineMoveTask(s), this.DebugCurve = s.CurveInfo?.SplineCurve)
            )
    }
    StopMove() {
        VehiclePathMoveController_1.VehiclePathMoveController.RemoveSplineMoveTask(this.Entity)
    }
    FindNearestNextPoint(i) {
        let s = 0,
            h = Number.MAX_VALUE;
        var e = this.ActorComp.ActorLocationProxy,
            o = Vector_1.Vector.Create(),
            r = Vector_1.Vector.Create();
        for (let t = 0; t < i.WorldPositionList.length - 1; t++) {
            o.DeepCopy(i.WorldPositionList[t]), r.DeepCopy(i.WorldPositionList[t + 1]), this.TmpVector.Set(r.X,
                r.Y, r.Z), this.TmpVector.SubtractionEqual(o);
            var n = this.TmpVector.Size();
            this.TmpVector2.Set(e.X, e.Y, e.Z), this.TmpVector2.SubtractionEqual(r), 0 < this.TmpVector
                .DotProduct(this.TmpVector2) || (this.TmpVector2.Set(e.X, e.Y, e.Z), this.TmpVector2
                    .SubtractionEqual(o), this.TmpVector.DotProduct(this.TmpVector2) < 0) || this.TmpVector
                .DotProduct(this.ActorComp.ActorForwardProxy) < 0 || (this.TmpVector.CrossProduct(this
                    .TmpVector2, this.TmpVector), (n = this.TmpVector.Size() / n) < h && (h = n, s = t + 1))
        }
        return s
    }
    DrawDebugCurve() {
        if (this.DebugCurve && this.ActorComp?.Actor.CapsuleComponent?.bKuroMoveDebugLog) {
            var i = this.DebugCurve?.GetSplineLength(),
                s = i / 100;
            for (let t = 0; t < i; t += s) this.DebugCurve.GetTransformAtDistanceAlongSpline(t, 1, this
                .TmpTrans), UE.KismetSystemLibrary.D_DrawDebugPoint(this.ActorComp.Actor, this.TmpTrans
                .GetLocation()
                .ToUeVector(), 10, splineDebugColor, .1)
        }
    }
    SetInputOrder() {
        this.ActorComp.Actor.AddMovementInput(this.ActorComp.InputDirect, 1, !1)
    }
    GetMotorSubState() {
        return this.VehicleMovement ? this.VehicleMovement.MotorSubState : 0
    }
    SetMotorSubState(t) {
        this.VehicleMovement && this.VehicleMovement.SetMotorSubState(t)
    }
    SwitchAirMode() {
        this.VehicleMovement && !this.TagComponent?.HasTag(2131842839) && (3 === this.VehicleMovement
            .MotorSubState ? this.VehicleMovement.SetMotorSubState(5) : 5 === this.VehicleMovement
            .MotorSubState && this.VehicleMovement.SetMotorSubState(3))
    }
    SmoothVehicleRotation(t, i, s, h = !1, e = "Movement.SmoothCharacterRotation", o = !0) {
        var r = this.ActorComp.ActorRotationProxy;
        r.Equals2(t) || (this.TmpRotator.DeepCopy(t), t = (o ? this.SpeedScaled(i) : i) * this.TurnRate, this
            .InterpRotator(r, this.TmpRotator, s, t, this.TmpRotator), 1 < this.Entity.GetTickInterval() &&
            this.AnimComp?.Valid && this.ActorComp.Owner.WasRecentlyRenderedOnScreen() ? (o = this.AnimComp
                .GetMeshTransform(), this.ActorComp.SetActorRotationWithPriority(this.TmpRotator
                    .ToUeRotator(), e, 0, h), this.AnimComp.SetModelBuffer(o, s * MathUtils_1.MathUtils
                    .SecondToMillisecond * ModelManager_1.ModelManager.CharacterModel
                    .InverseSelfCenteredTimeDilation)) : this.ActorComp.SetActorRotationWithPriority(this
                .TmpRotator.ToUeRotator(), e, 0, h))
    }
    InterpRotator(t, i, s, h, e) {
        this.IsStandardGravity ? MathUtils_1.MathUtils.RotatorInterpConstantTo(t, i, s, h, e) : GravityUtils_1
            .GravityUtils.RotatorInterpConstantToForActor(this.ActorComp, t, i, s, h, e)
    }
    ResetGravityScale() {
        this.VehicleMovement.GravityScale = this.zum
    }
    InitTraceInfo() {
        this.SphereTrace || (this.SphereTrace = UE.NewObject(UE.TraceSphereElement.StaticClass()), this
            .SphereTrace.WorldContextObject = this.ActorComp.Owner, this.SphereTrace.bIsSingle = !0, this
            .SphereTrace.bIgnoreSelf = !0, this.SphereTrace.SetTraceTypeQuery(QueryTypeDefine_1
                .KuroTraceTypeQuery.Visible))
    }
    GetHeightAboveGround(t = HEIGHT_DETECT) {
        var i, s;
        return this.CharHeightAboveGroundDetectHeight >= t || (this.InitTraceInfo(), this
            .CharHeightAboveGroundDetectHeight = t, i = this.ActorComp.ActorLocationProxy,
            TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.SphereTrace, i), this.TmpVector
            .DeepCopy(i), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.ActorComp, this.TmpVector,
                -t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.SphereTrace, this
                .TmpVector), this.SphereTrace.Radius = this.ActorComp.ScaledRadius, i = TraceElementCommon_1
            .TraceElementCommon.SphereTrace(this.SphereTrace, PROFILE_KEY), s = this.SphereTrace.HitResult,
            i && s.bBlockingHit ? this.CharHeightAboveGround = s.TimeArray.Get(0) * t : this
            .CharHeightAboveGround = t), this.CharHeightAboveGround
    }
};
VehicleMoveComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(253)], VehicleMoveComponent), exports
    .VehicleMoveComponent = VehicleMoveComponent;
//# sourceMappingURL=VehicleMoveComponent.js.map
