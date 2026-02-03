"use strict";
var __decorate = this && this.__decorate || function(t, i, s, h) {
    var e, o = arguments.length,
        r = o < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, h);
    else
        for (var _ = t.length - 1; 0 <= _; _--)(e = t[_]) && (r = (o < 3 ? e(r) : 3 < o ? e(i, s, r) : e(i, s)) || r);
    return 3 < o && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleSplineMoveComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    BaseSplineMoveComponent_1 = require("../../Common/Component/BaseSplineMoveComponent"),
    VehicleSplineMoveComponent_1 = require("../Common/VehicleSplineMoveComponent"),
    greenColor = new UE.LinearColor(0, 1, 0, 1),
    yellowColor = new UE.LinearColor(1, 1, 0, 1),
    blueColor = new UE.LinearColor(0, 0, 1, 1),
    AUTOPILOT_BRAKING_THRESHOLD_MIN = 30,
    AUTOPILOT_BRAKING_THRESHOLD_MAX = 90,
    ROAD_BLOCK_DETECT_RADIUS = 15,
    ROAD_BLOCK_DETECT_DIS = 4e3,
    ROAD_BLOCK_DETECT_MAX_ANGLE = 10,
    ROAD_BLOCK_DETECT_HEIGHT = 100,
    ROAD_BLOCK_RIGHT_OFFSET = -500,
    ROAD_BLOCK_NEW_PREDICT_DIST = 1e3,
    PROFILE_KEY = "Motor SplineMove RoadBlock";
let MotorcycleSplineMoveComponent = class MotorcycleSplineMoveComponent extends VehicleSplineMoveComponent_1.VehicleSplineMoveComponent {
    constructor() {
        super(...arguments), this.QuatDelta = Quat_1.Quat.Create(), this.MoveDelta = Vector_1.Vector.Create(), this.AutopilotBrakingInternal = !1, this.AutopilotSprintInternal = !1, this.IsDebug = !1
    }
    get AutopilotBraking() {
        return this.AutopilotBrakingInternal
    }
    set AutopilotBraking(t) {
        var i;
        this.AutopilotBrakingInternal !== t && (this.AutopilotBrakingInternal = t, i = this.Entity.GetComponent(265)) && (i.BackBraking = t)
    }
    get AutopilotSprint() {
        return this.AutopilotSprintInternal
    }
    set AutopilotSprint(t) {
        this.AutopilotSprintInternal !== t && ((this.AutopilotSprintInternal = t) ? this.TagComp?.AddTag(-105723823) : this.TagComp?.RemoveTag(-105723823))
    }
    PositionAdjust(t, i) {
        this.CalAdjustRotation(t, i), this.PositionAdjustCommon(t, i)
    }
    MoveToTargetLocation(t) {
        var i, s;
        this.IsDebug && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "SplineMove MoveToTargetLocation", ["TimeKey", this.SplineTimeKey], ["Current", this.CharActorComp.ActorLocationProxy], ["Target", this.TargetLocation], ["QuatDelta", this.QuatDelta]), this.TargetLocation.Equals(this.CharActorComp.ActorLocationProxy) && this.QuatDelta.Equals(Quat_1.Quat.IdentityProxy) || ((i = this.ActorComp?.Actor?.VehicleMovementComponent) ? (this.TargetLocation.Subtraction(this.ActorComp.ActorLocationProxy, this.TmpVector), this.TmpVector1.FromUeVector(i.GetMotorNormal()), (s = this.TmpVector.DotProduct(this.TmpVector1)) < 0 ? this.MoveDelta.DeepCopy(this.TmpVector) : Vector_1.Vector.VectorPlaneProject(this.TmpVector, this.TmpVector1, this.MoveDelta), this.IsDebug && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "SplineMove MoveToTargetLocation2", ["dot", s], ["Offset", this.TmpVector], ["Normal", this.TmpVector1], ["MoveDelta", this.MoveDelta]), i.MoveMotorcycle(this.MoveDelta.ToUeVectorOld(), this.QuatDelta.ToUeQuat(), !0), this.ActorComp?.DebugMovementComp && this.ActorComp.DebugMovementComp.MarkDebugRecord("SplineMove.SetActorLocation", 1), this.ActorComp.ResetLocationCachedTime()) : (super.MoveToTargetLocation(t), this.ActorComp.AddActorWorldRotation(this.QuatDelta.Rotator().ToUeRotator(), "MotorSplineMove")), this.ActorComp.ResetRotationCachedTime())
    }
    CalAdjustRotation(t, i) {
        var s = this.ActorComp.ActorForwardProxy;
        let h = this.CurrentSplineMoveParams.PredictDist;
        this.IsPositiveMoving || (h *= -1);
        var e = this.CurrentSplineMoveParams.Spline,
            o = e.GetDistanceAlongSplineAtSplineInputKey(this.SplineTimeKey),
            e = (this.TmpVector.FromUeVector(e.D_GetLocationAtDistanceAlongSpline(o + h, 1)), this.TmpVector.SubtractionEqual(this.ActorComp.ActorLocationProxy), this.ActorComp?.VehicleMoveComp);
        e ? MathUtils_1.MathUtils.LookRotationUpFirst(this.TmpVector, e.GravityUp, this.TmpQuat) : MathUtils_1.MathUtils.LookRotationUpFirst(this.TmpVector, Vector_1.Vector.UpVectorProxy, this.TmpQuat), this.TmpQuat.UnRotateVector(s, this.TmpVector);
        let r = !1;
        Math.abs(this.TmpVector.Z) > this.CurrentSplineMoveParams.AdjustFacingLimitPitchSin && (this.TmpVector.Z = Math.sign(this.TmpVector.Z) * this.CurrentSplineMoveParams.AdjustFacingLimitPitchSin, r = !0);
        o = Math.sqrt(1 - this.TmpVector.Z * this.TmpVector.Z);
        if (MathUtils_1.MathUtils.IsNearlyZero(this.TmpVector.X) && MathUtils_1.MathUtils.IsNearlyZero(this.TmpVector.Y)) this.TmpVector.X = o, this.TmpVector.Y = 0;
        else {
            let t = this.CurrentSplineMoveParams.AdjustFacingLimit * MathUtils_1.MathUtils.DegToRad;
            this.CurrentSplineMoveParams?.AdjustFacingLimitCurve && (this.ActorComp.ActorLocationProxy.Subtraction(this.SplineLocation, this.TmpVector1), this.TmpQuat.UnRotateVector(this.TmpVector1, this.TmpVector1), e = this.TmpVector1.Y / this.CurrentSplineMoveParams.MaxOffsetDist, t *= this.CurrentSplineMoveParams.AdjustFacingLimitCurve.GetFloatValue(Math.abs(e)));
            e = Math.atan2(this.TmpVector.Y, this.TmpVector.X);
            e > t ? (this.TmpVector.X = Math.cos(t), this.TmpVector.Y = Math.sin(t), r = !0) : e < -t ? (this.TmpVector.X = Math.cos(-t), this.TmpVector.Y = Math.sin(-t), r = !0) : (this.TmpVector.X = Math.cos(e), this.TmpVector.Y = Math.sin(e)), this.TmpVector.X *= o, this.TmpVector.Y *= o
        }
        r ? (this.IsDebug && (this.TmpQuat.UnRotateVector(this.ActorComp.ActorForwardProxy, this.TmpVector1), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Test", 6, "Motor SplineMove CalAdjustRotation", ["TimeKey", this.SplineTimeKey], ["OnlyForward", this.CurrentSplineMoveParams.OnlyForward], ["Local", this.TmpVector1], ["NewLocal", this.TmpVector], ["Limit", this.CurrentSplineMoveParams.AdjustFacingLimit], ["PitchCos", this.CurrentSplineMoveParams.AdjustFacingLimitPitchSin]), this.TmpQuat.RotateVector(this.TmpVector, this.TmpVector1), Quat_1.Quat.FindBetween(s, this.TmpVector1, this.QuatDelta)) : this.QuatDelta.Reset()
    }
    InputAdjust() {
        var t, i, s;
        this.CurrentSplineMoveParams && (this.CurrentSplineMoveParams.AutopilotRoute ? this.DYm() ? this.KSm(0, 0, !0, ROAD_BLOCK_RIGHT_OFFSET, ROAD_BLOCK_NEW_PREDICT_DIST) : this.KSm(0, 0, !0) : 0 <= this.CurrentSplineMoveParams.AutoDriveStandbyTime && this.Entity.GetComponent(264).LastInputSeconds + this.CurrentSplineMoveParams.AutoDriveStandbyTime <= Time_1.Time.NowSeconds ? this.KSm(0, 0) : (s = this.CurrentSplineMoveParams.InputCorrectionCurve) ? (this.TmpVector.DeepCopy(this.SplineDirection), t = this.ActorComp.ActorForwardProxy, t = this.TmpVector.DotProduct(t), this.CurrentSplineMoveParams.OnlyForward || t < 0 && (t = -t, this.TmpVector.MultiplyEqual(-1)), (t = this.ActorComp?.VehicleMoveComp) ? MathUtils_1.MathUtils.LookRotationUpFirst(this.TmpVector, t.GravityUp, this.TmpQuat) : MathUtils_1.MathUtils.LookRotationUpFirst(this.TmpVector, Vector_1.Vector.UpVectorProxy, this.TmpQuat), this.ActorComp.ActorLocationProxy.Subtraction(this.SplineLocation, this.TmpVector1), this.TmpQuat.UnRotateVector(this.TmpVector1, this.TmpVector1), t = this.TmpVector1.Y / this.CurrentSplineMoveParams.MaxOffsetDist, i = s.GetFloatValue(t), s = -s.GetFloatValue(-t), this.KSm(s, i)) : this.KSm(-1, 1))
    }
    KSm(t, i, s = !1, h = 0, e = 0) {
        let o = 0 < e ? e : this.CurrentSplineMoveParams.PredictDist;
        this.IsPositiveMoving || (o *= -1);
        var e = this.CurrentSplineMoveParams.Spline,
            r = e.GetDistanceAlongSplineAtSplineInputKey(this.SplineTimeKey),
            e = (this.TmpVector.FromUeVector(e.D_GetLocationAtDistanceAlongSpline(r + o, 1)), 0 !== h && (MathUtils_1.MathUtils.LookRotationUpFirst(this.SplineDirection, this.ActorComp.VehicleMoveComp.GravityUp, this.TmpQuat), this.TmpQuat.GetRightVector(this.TmpVector1), this.TmpVector1.MultiplyEqual(h), this.TmpVector.AdditionEqual(this.TmpVector1)), this.IsDebug && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "Motor auto pilot", ["TimeKey", this.SplineTimeKey], ["location", this.SplineLocation], ["dist", r], ["WithOffset", this.TmpVector]), UE.KismetSystemLibrary.D_DrawDebugArrow(this.ActorComp.Owner, this.ActorComp.ActorLocation, this.TmpVector.ToUeVector(), 5, greenColor, void 0, 10)), this.TmpVector.SubtractionEqual(this.ActorComp.ActorLocationProxy), this.TmpVector.Normalize(), GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(this.ActorComp, this.ActorComp.ActorForwardProxy, this.TmpVector));
        let _ = e / this.CurrentSplineMoveParams.InputCorrectionBaseAngle;
        _ + i < this.CharActorComp.InputDirectProxy.Y ? _ += i : _ + t > this.CharActorComp.InputDirectProxy.Y ? _ += t : _ = this.CharActorComp.InputDirectProxy.Y, this.ActorComp.SetInputDirectByNumber(1, MathUtils_1.MathUtils.Clamp(_, -1, 1), 0), s ? (Math.abs(e) > (this.AutopilotBraking ? AUTOPILOT_BRAKING_THRESHOLD_MIN : AUTOPILOT_BRAKING_THRESHOLD_MAX) ? this.AutopilotBraking = !0 : this.AutopilotBraking = !1, this.AutopilotSprint = !this.AutopilotBraking && this.CurrentSplineMoveParams.AutoSprint && MathUtils_1.MathUtils.IsNearlyZero(h) && this.TagComp.HasTag(1909821484)) : (this.AutopilotBraking = !1, this.AutopilotSprint = !1)
    }
    UpdateSplineLocationAndDirection() {
        var s = this.CurrentSplineMoveParams.Spline;
        let h = 0;
        var e, o, r = s.GetNumberOfSplinePoints() - 1;
        if (this.LastTimeKey === BaseSplineMoveComponent_1.INVALID_TIME_KEY || r < 5) h = this.CurrentSplineMoveParams.UseSplineGravity ? s.D_FindInputKeyClosestToWorldLocation(this.ActorComp.ActorLocationProxy.ToUeVector()) : s.D_FindInputKeyClosestToWorldLocationInGravity(this.ActorComp.ActorLocationProxy.ToUeVector(), this.ActorComp.ActorGravityDirectProxy.ToUeVectorOld(), this.CurrentSplineMoveParams.LayerVerticalLimit), this.IsDebug && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "MotorSplineMove Start", ["ActorLocation", this.ActorComp?.ActorLocationProxy], ["timeKey", h]);
        else {
            let t = this.LastTimeKey,
                i = this.LastTimeKey;
            i = this.IsPositiveMoving ? (t = this.LastTimeKey - 1, this.LastTimeKey + 3) : (t = this.LastTimeKey - 3, this.LastTimeKey + 1), h = s.IsClosedLoop() ? t < 0 ? (o = s.D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, t + r, r), e = s.D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, 0, i), this.TmpVector.FromUeVector(s.D_GetLocationAtSplineInputKey(o, 1)), this.TmpVector1.FromUeVector(s.D_GetLocationAtSplineInputKey(e, 1)), Vector_1.Vector.DistSquared(this.ActorComp.ActorLocationProxy, this.TmpVector) < Vector_1.Vector.DistSquared(this.ActorComp.ActorLocationProxy, this.TmpVector1) ? o : e) : i > r ? (o = s.D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, 0, i - r), e = s.D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, t, r), this.TmpVector.FromUeVector(s.D_GetLocationAtSplineInputKey(o, 1)), this.TmpVector1.FromUeVector(s.D_GetLocationAtSplineInputKey(e, 1)), Vector_1.Vector.DistSquared(this.ActorComp.ActorLocationProxy, this.TmpVector) < Vector_1.Vector.DistSquared(this.ActorComp.ActorLocationProxy, this.TmpVector1) ? o : e) : s.D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, t, i) : s.D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, t, i), this.IsDebug && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "MotorSplineMove Update", ["LastSplineLocation", this.LastSplineLocation], ["LastTimeKey", this.LastTimeKey], ["ActorLocation", this.ActorComp?.ActorLocationProxy], ["timeKey", h], ["Points", s.GetNumberOfSplinePoints()])
        }
        this.SplineTimeKey = h, this.SplineLocation.FromUeVector(s.D_GetLocationAtSplineInputKey(h, 1)), this.SplineDirection.DeepCopy(s.GetDirectionAtSplineInputKey(h, 1)), this.CurrentSplineMoveParams.OnlyForward || this.CurrentSplineMoveParams.OnlyPositiveMove ? this.IsPositiveMoving = !0 : (r = this.ActorComp.ActorForwardProxy, o = this.SplineDirection.DotProduct(r), this.IsPositiveMoving = 0 <= o), this.IsPlannerMove() && GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp, this.SplineDirection), this.SplineDirection.Normalize(), this.TmpVector.DeepCopy(this.ActorComp.ActorGravityDirectProxy), this.TmpVector.UnaryNegation(this.TmpVector), MathUtils_1.MathUtils.LookRotationUpFirst(this.SplineDirection, this.TmpVector, this.SplineQuat), this.CurrentSplineMoveParams?.UpdateParamsByTimeKey(this.SplineTimeKey)
    }
    DYm(t = ROAD_BLOCK_DETECT_DIS) {
        let i = t;
        this.IsPositiveMoving || (i *= -1);
        var s = this.CurrentSplineMoveParams.Spline,
            h = s.GetDistanceAlongSplineAtSplineInputKey(this.SplineTimeKey),
            t = (this.TmpVector.FromUeVector(s.D_GetLocationAtDistanceAlongSpline(h + i, 1)), this.TmpVector.Subtraction(this.SplineLocation, this.TmpVector1), this.TmpVector1.Size());
        if (t < 10) return !1;
        var e = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace(),
            o = (e.WorldContextObject = this.ActorComp.Owner, e.Radius = ROAD_BLOCK_DETECT_RADIUS, e.ActorsToIgnore.Empty(), this.IsDebug && e.SetDrawDebugTrace(1), this.PerformComp?.Driver?.GetComponent(1)?.Owner),
            r = (o && e.ActorsToIgnore.Add(o), this.ActorComp.Actor.CapsuleComponent),
            o = Math.acos(this.TmpVector1.DotProduct(this.SplineDirection) / t) * MathUtils_1.MathUtils.RadToDeg,
            _ = Math.max(1, Math.ceil(o / ROAD_BLOCK_DETECT_MAX_ANGLE)),
            n = i / _,
            a = (this.TmpVector.DeepCopy(this.SplineLocation), this.ActorComp?.MoveComp?.GravityDirect ?? Vector_1.Vector.DownVectorProxy);
        GravityUtils_1.GravityUtils.AddZnInGravity(a, this.TmpVector, ROAD_BLOCK_DETECT_HEIGHT);
        let l = !1;
        for (let t = 0; t < _; ++t) {
            if (this.TmpVector1.DeepCopy(s.D_GetLocationAtDistanceAlongSpline(h + (t + 1) * n, 1)), GravityUtils_1.GravityUtils.AddZnInGravity(a, this.TmpVector1, ROAD_BLOCK_DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetStartLocation(e, this.TmpVector), TraceElementCommon_1.TraceElementCommon.SetEndLocation(e, this.TmpVector1), TraceElementCommon_1.TraceElementCommon.ShapeTrace(r, e, PROFILE_KEY, PROFILE_KEY)) {
                this.IsDebug && e.SetDrawDebugTrace(0), l = !0;
                break
            }
            this.TmpVector.DeepCopy(this.TmpVector1)
        }
        return this.IsDebug && e.SetDrawDebugTrace(0), l
    }
    OnSelectNextSplineMoveBegin() {
        this.AutopilotBraking = !1, this.AutopilotSprint = !1, super.OnSelectNextSplineMoveBegin()
    }
    OnSelectNextSplineMoveEnd() {
        super.OnSelectNextSplineMoveEnd(), this.Entity.GetComponent(264)?.ForceRefreshBraking()
    }
    ForceClearUpdate() {
        this.LastTimeKey = BaseSplineMoveComponent_1.INVALID_TIME_KEY
    }
    UpdateSplineGravity(t) {
        super.UpdateSplineGravity(t), this.IsDebug && this.CurrentSplineMoveParams?.UseSplineGravity && (this.TmpVector.DeepCopy(this.ActorComp.VehicleMoveComp.GravityUp), this.TmpVector.MultiplyEqual(300), this.TmpVector.AdditionEqual(this.ActorComp.ActorLocationProxy), UE.KismetSystemLibrary.D_DrawDebugArrow(this.ActorComp.Owner, this.ActorComp.ActorLocation, this.TmpVector.ToUeVector(), 5, yellowColor, void 0, 10), this.TmpVector.FromUeVector(this.ActorComp.VehicleMoveComp.VehicleMovement.GetMotorNormal()), this.TmpVector.MultiplyEqual(300), this.TmpVector.AdditionEqual(this.ActorComp.ActorLocationProxy), UE.KismetSystemLibrary.D_DrawDebugArrow(this.ActorComp.Owner, this.ActorComp.ActorLocation, this.TmpVector.ToUeVector(), 5, blueColor, void 0, 10))
    }
};
MotorcycleSplineMoveComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(121)], MotorcycleSplineMoveComponent), exports.MotorcycleSplineMoveComponent = MotorcycleSplineMoveComponent;
//# sourceMappingURL=MotorcycleSplineMoveComponent.js.map