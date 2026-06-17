"use strict";
var __decorate = this && this.__decorate || function (t, i, s, h) {
    var e, o = arguments.length,
        _ = o < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) _ = Reflect.decorate(t, i, s, h);
    else
        for (var r = t.length - 1; 0 <= r; r--)(e = t[r]) && (_ = (o < 3 ? e(_) : 3 < o ? e(i, s, _) : e(i, s)) ||
            _);
    return 3 < o && _ && Object.defineProperty(i, s, _), _
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleSplineMoveComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    Time_1 = require("../../../../Core/Common/Time"),
    DoublyList_1 = require("../../../../Core/Container/DoublyList"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    BaseSplineMoveComponent_1 = require("../../Common/Component/BaseSplineMoveComponent"),
    VehicleSplineMoveComponent_1 = require("../Common/VehicleSplineMoveComponent"),
    redColor = new UE.LinearColor(1, 0, 0, 1),
    greenColor = new UE.LinearColor(0, 1, 0, 1),
    yellowColor = new UE.LinearColor(1, 1, 0, 1),
    blueColor = new UE.LinearColor(0, 0, 1, 1),
    AUTOPILOT_BRAKING_THRESHOLD_MIN = 30,
    AUTOPILOT_BRAKING_THRESHOLD_MAX = 90,
    ROAD_BLOCK_DETECT_RADIUS = 15,
    ROAD_BLOCK_DETECT_DIS = 4e3,
    ROAD_BLOCK_DETECT_MAX_ANGLE = 10,
    ROAD_BLOCK_DETECT_MAX_ANGLE_COS = Math.cos(MathUtils_1.MathUtils.DegToRad * ROAD_BLOCK_DETECT_MAX_ANGLE),
    ROAD_BLOCK_DETECT_HEIGHT = 100,
    ROAD_BLOCK_RIGHT_OFFSET = -500,
    ROAD_BLOCK_NEW_PREDICT_DIST = 1e3,
    ROAD_BLOCK_DETECT_ADD_DIST_AT_END = 100,
    MAX_DETECT_TIMES_ONE_FRAME = 1,
    PARTITION_SEARCH_RADIUS_MIN = 200,
    PARTITION_SEARCH_RADIUS_MAX = 5e4,
    ROAD_BLOCK_DETECTE_MAX_CACHE_FRAME = 15,
    MIN_DETECT_DIST = ROAD_BLOCK_DETECT_DIS / ROAD_BLOCK_DETECTE_MAX_CACHE_FRAME,
    PROFILE_KEY = "Motor SplineMove RoadBlock";
class RoadBlockDetectRecord {
    constructor() {
        this.StartDist = 0, this.EndDist = 0, this.DetectFrame = -1, this.BlockDist = -1
    }
}
let MotorcycleSplineMoveComponent = class MotorcycleSplineMoveComponent extends VehicleSplineMoveComponent_1
    .VehicleSplineMoveComponent {
        constructor() {
            super(...arguments), this.lFp = Stats_1.Stat.Create("MotorcycleSplineMoveComponent Tick"), this
                .QuatDelta = Quat_1.Quat.Create(), this.MoveDelta = Vector_1.Vector.Create(), this
                .AutopilotBrakingInternal = !1, this.AutopilotSprintInternal = !1, this.YQg = void 0, this
                .IsDebug = !1
        }
        get AutopilotBraking() {
            return this.AutopilotBrakingInternal
        }
        set AutopilotBraking(t) {
            var i;
            this.AutopilotBrakingInternal !== t && (this.AutopilotBrakingInternal = t, i = this.Entity.GetComponent(
                269)) && (i.BackBraking = t)
        }
        get AutopilotSprint() {
            return this.AutopilotSprintInternal
        }
        set AutopilotSprint(t) {
            this.AutopilotSprintInternal !== t && ((this.AutopilotSprintInternal = t) ? this.TagComp?.AddTag(-
                105723823) : this.TagComp?.RemoveTag(-105723823))
        }
        OnInit(t) {
            return this.YQg = new DoublyList_1.default(void 0), super.OnInit(t)
        }
        PositionAdjust(t, i) {
            this.CalAdjustRotation(t, i), this.PositionAdjustCommon(t, i)
        }
        MoveToTargetLocation(t) {
            var i, s;
            this.IsDebug && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "SplineMove MoveToTargetLocation", [
                "TimeKey", this.SplineTimeKey
            ], ["Current", this.VehicleActorComp.ActorLocationProxy], ["Target", this.TargetLocation], [
                "QuatDelta", this.QuatDelta
            ]), this.TargetLocation.Equals(this.VehicleActorComp.ActorLocationProxy) && this.QuatDelta.Equals(
                Quat_1.Quat.IdentityProxy) || ((i = this.VehicleActorComp?.VehicleOwner
                ?.VehicleMovementComponent) ? (this.TargetLocation.Subtraction(this.ActorComp
                    .ActorLocationProxy, this.TmpVector), this.TmpVector1.FromUeVector(i.GetMotorNormal()),
                (s = this.TmpVector.DotProduct(this.TmpVector1)) < 0 ? this.MoveDelta.DeepCopy(this
                    .TmpVector) : Vector_1.Vector.VectorPlaneProject(this.TmpVector, this.TmpVector1, this
                    .MoveDelta), this.IsDebug && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6,
                    "SplineMove MoveToTargetLocation2", ["dot", s], ["Offset", this.TmpVector], ["Normal",
                        this.TmpVector1
                    ], ["MoveDelta", this.MoveDelta]), i.MoveMotorcycle(this.MoveDelta.ToUeVectorOld(), this
                    .QuatDelta.ToUeQuat(), !0), this.ActorComp?.DebugMovementComp && this.ActorComp
                .DebugMovementComp.MarkDebugRecord("SplineMove.SetActorLocation", 1), this.ActorComp
                .ResetLocationCachedTime()) : (super.MoveToTargetLocation(t), this.ActorComp
                .AddActorWorldRotation(this.QuatDelta.Rotator()
                    .ToUeRotator(), "MotorSplineMove")), this.ActorComp.ResetRotationCachedTime())
        }
        CalAdjustRotation(t, i) {
            var s = this.ActorComp.ActorForwardProxy;
            let h = this.CurrentSplineMoveParams.PredictDist;
            this.IsPositiveMoving || (h *= -1);
            var e = this.CurrentSplineMoveParams.Spline,
                o = e.GetDistanceAlongSplineAtSplineInputKey(this.SplineTimeKey);
            this.TmpVector.FromUeVector(e.D_GetLocationAtDistanceAlongSpline(o + h, 1)), this.TmpVector
                .SubtractionEqual(this.ActorComp.ActorLocationProxy), this.SplineQuat.UnRotateVector(s, this
                    .TmpVector);
            let _ = !1;
            Math.abs(this.TmpVector.Z) > this.CurrentSplineMoveParams.AdjustFacingLimitPitchSin && (this.TmpVector
                .Z = Math.sign(this.TmpVector.Z) * this.CurrentSplineMoveParams.AdjustFacingLimitPitchSin, _ = !
                0);
            e = Math.sqrt(1 - this.TmpVector.Z * this.TmpVector.Z);
            if (MathUtils_1.MathUtils.IsNearlyZero(this.TmpVector.X) && MathUtils_1.MathUtils.IsNearlyZero(this
                    .TmpVector.Y)) this.TmpVector.X = e, this.TmpVector.Y = 0;
            else {
                let t = this.CurrentSplineMoveParams.AdjustFacingLimit * MathUtils_1.MathUtils.DegToRad;
                this.CurrentSplineMoveParams?.AdjustFacingLimitCurve && (this.ActorComp.ActorLocationProxy
                    .Subtraction(this.SplineLocation, this.TmpVector1), this.SplineQuat.UnRotateVector(this
                        .TmpVector1, this.TmpVector1), o = this.TmpVector1.Y / this.CurrentSplineMoveParams
                    .MaxOffsetDist, t *= this.CurrentSplineMoveParams.AdjustFacingLimitCurve.GetFloatValue(Math
                        .abs(o)));
                o = Math.atan2(this.TmpVector.Y, this.TmpVector.X);
                o > t ? (this.TmpVector.X = Math.cos(t), this.TmpVector.Y = Math.sin(t), _ = !0) : o < -t ? (this
                    .TmpVector.X = Math.cos(-t), this.TmpVector.Y = Math.sin(-t), _ = !0) : (this.TmpVector.X =
                    Math.cos(o), this.TmpVector.Y = Math.sin(o)), this.TmpVector.X *= e, this.TmpVector.Y *= e
            }
            _ ? (this.IsDebug && (this.SplineQuat.UnRotateVector(this.ActorComp.ActorForwardProxy, this.TmpVector1),
                Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Test", 6, "Motor SplineMove CalAdjustRotation", [
                "TimeKey", this.SplineTimeKey
            ], ["OnlyForward", this.CurrentSplineMoveParams.OnlyForward], ["Local", this.TmpVector1], [
                "NewLocal", this.TmpVector
            ], ["Limit", this.CurrentSplineMoveParams.AdjustFacingLimit], ["PitchCos", this
                .CurrentSplineMoveParams.AdjustFacingLimitPitchSin
            ]), this.SplineQuat.RotateVector(this.TmpVector, this.TmpVector1), Quat_1.Quat.FindBetween(s,
                this.TmpVector1, this.QuatDelta)) : this.QuatDelta.Reset()
        }
        InputAdjust() {
            var t, i, s;
            this.CurrentSplineMoveParams && (this.CurrentSplineMoveParams.AutopilotRoute ? this.DYm() ? this.KSm(0,
                    0, !0, ROAD_BLOCK_RIGHT_OFFSET, ROAD_BLOCK_NEW_PREDICT_DIST) : this.KSm(0, 0, !0) : 0 <=
                this.CurrentSplineMoveParams.AutoDriveStandbyTime && this.Entity.GetComponent(268)
                .LastInputSeconds + this.CurrentSplineMoveParams.AutoDriveStandbyTime <= Time_1.Time
                .NowSeconds ? this.KSm(0, 0) : (s = this.CurrentSplineMoveParams.InputCorrectionCurve) ? (this
                    .TmpVector.DeepCopy(this.SplineDirection), this.IsPositiveMoving || this.TmpVector
                    .MultiplyEqual(-1), this.ActorComp.ActorLocationProxy.Subtraction(this.SplineLocation, this
                        .TmpVector1), this.SplineQuat.UnRotateVector(this.TmpVector1, this.TmpVector1), this
                    .TmpVector1.X = 0, t = (this.Using3d ? this.TmpVector1.Size() : this.TmpVector1.Y) / this
                    .CurrentSplineMoveParams.MaxOffsetDist, i = s.GetFloatValue(t), s = -s.GetFloatValue(-t),
                    this.KSm(s, i)) : this.KSm(-1, 1))
        }
        KSm(t, i, s = !1, h = 0, e = 0) {
            this.Using3d ? this.FMC(t, i, e) : this.NMC(t, i, s, h, e)
        }
        NMC(t, i, s = !1, h = 0, e = 0) {
            let o = 0 < e ? e : this.CurrentSplineMoveParams.PredictDist;
            this.IsPositiveMoving || (o *= -1);
            var e = this.CurrentSplineMoveParams.Spline,
                _ = e.GetDistanceAlongSplineAtSplineInputKey(this.SplineTimeKey),
                e = (this.TmpVector.FromUeVector(e.D_GetLocationAtDistanceAlongSpline(_ + o, 1)), 0 !== h && (this
                        .SplineQuat.GetRightVector(this.TmpVector1), this.TmpVector1.MultiplyEqual(this
                            .IsPositiveMoving ? h : -h), this.TmpVector.AdditionEqual(this.TmpVector1)), this
                    .IsDebug && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "Motor auto pilot", ["TimeKey",
                            this.SplineTimeKey
                        ], ["location", this.SplineLocation], ["dist", _], ["WithOffset", this.TmpVector]), UE
                        .KismetSystemLibrary.D_DrawDebugArrow(this.ActorComp.Owner, this.ActorComp.ActorLocation,
                            this.TmpVector.ToUeVector(), 5, greenColor, void 0, 10)), this.TmpVector
                    .SubtractionEqual(this.ActorComp.ActorLocationProxy), this.TmpVector.Normalize(), GravityUtils_1
                    .GravityUtils.GetAngleOffsetInGravityForActor(this.ActorComp, this.ActorComp.ActorForwardProxy,
                        this.TmpVector));
            let r = e / this.CurrentSplineMoveParams.InputCorrectionBaseAngle;
            r + i < this.VehicleActorComp.InputDirectProxy.Y ? r += i : r + t > this.VehicleActorComp
                .InputDirectProxy.Y ? r += t : r = this.VehicleActorComp.InputDirectProxy.Y, this.VehicleActorComp
                .SetInputDirectByNumber(this.CurrentSplineMoveParams?.DisableAutoForward ? this.VehicleActorComp
                    .InputDirectProxy.X : 1, MathUtils_1.MathUtils.Clamp(r, -1, 1), 0), s ? (Math.abs(e) > (this
                        .AutopilotBraking ? AUTOPILOT_BRAKING_THRESHOLD_MIN : AUTOPILOT_BRAKING_THRESHOLD_MAX) ?
                    this.AutopilotBraking = !0 : this.AutopilotBraking = !1, this.AutopilotSprint = !this
                    .AutopilotBraking && this.CurrentSplineMoveParams.AutoSprint && MathUtils_1.MathUtils
                    .IsNearlyZero(h) && this.TagComp.HasTag(1909821484)) : (this.AutopilotBraking = !1, this
                    .AutopilotSprint = !1)
        }
        FMC(t, i, s = 0) {
            this.ActorComp.ActorLocationProxy.Subtraction(this.SplineLocation, this.TmpVector1), this.SplineQuat
                .UnRotateVector(this.TmpVector1, this.TmpVector1), this.TmpVector1.Normalize() ? this.TmpVector1
                .MultiplyEqual(-(t + i) / 2) : this.TmpVector1.Reset();
            i = (i - t) / 2;
            let h = 0 < s ? s : this.CurrentSplineMoveParams.PredictDist;
            this.IsPositiveMoving || (h *= -1);
            var t = this.CurrentSplineMoveParams.Spline,
                s = t.GetDistanceAlongSplineAtSplineInputKey(this.SplineTimeKey),
                t = (this.TmpVector.FromUeVector(t.D_GetLocationAtDistanceAlongSpline(s + h, 1)), this.IsDebug && (
                        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "Motor auto pilot", ["TimeKey", this
                            .SplineTimeKey
                        ], ["location", this.SplineLocation], ["dist", s], ["WithOffset", this.TmpVector]), UE
                        .KismetSystemLibrary.D_DrawDebugArrow(this.ActorComp.Owner, this.ActorComp.ActorLocation,
                            this.TmpVector.ToUeVector(), 5, greenColor, void 0, 10), this.SplineDirection.Multiply(
                            this.IsPositiveMoving ? 500 : -500, this.TmpVector), this.TmpVector.AdditionEqual(this
                            .SplineLocation), UE.KismetSystemLibrary.D_DrawDebugArrow(this.ActorComp.Owner, this
                            .SplineLocation.ToUeVector(), this.TmpVector.ToUeVector(), 5, blueColor, void 0, 10)),
                    this.TmpVector.SubtractionEqual(this.ActorComp.ActorLocationProxy), this.TmpVector.Normalize(),
                    this.SplineQuat.UnRotateVector(this.TmpVector, this.TmpVector), (MathCommon_1.MathCommon
                        .RightAngle - Math.acos(this.TmpVector.Z) * MathUtils_1.MathUtils.RadToDeg) / this
                    .CurrentSplineMoveParams.InputCorrectionBaseAngle),
                s = !MathUtils_1.MathUtils.IsNearlyZero(this.TmpVector.X) || !MathUtils_1.MathUtils.IsNearlyZero(
                    this.TmpVector.Y) ? Math.atan2(this.TmpVector.Y, this.TmpVector.X) * MathUtils_1.MathUtils
                .RadToDeg / this.CurrentSplineMoveParams.InputCorrectionBaseAngle : 0,
                e = (this.IsDebug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6,
                        "MotorSplineMove InputAdjust3D Step1", ["TX", t], ["TY", s], ["T1", this.TmpVector1], [
                            "Radius", i
                        ]), t += this.TmpVector1.Z, s += this.TmpVector1.Y, this.SplineQuat.UnRotateVector(this
                        .ActorComp.ActorForwardProxy, this.TmpVector), (MathCommon_1.MathCommon.RightAngle - Math
                        .acos(this.TmpVector.Z) * MathUtils_1.MathUtils.RadToDeg) / this.CurrentSplineMoveParams
                    .InputCorrectionBaseAngle),
                o = !MathUtils_1.MathUtils.IsNearlyZero(this.TmpVector.X) || !MathUtils_1.MathUtils.IsNearlyZero(
                    this.TmpVector.Y) ? Math.atan2(this.TmpVector.Y, this.TmpVector.X) * MathUtils_1.MathUtils
                .RadToDeg / this.CurrentSplineMoveParams.InputCorrectionBaseAngle : 0,
                _ = this.ActorComp,
                r = e + _.AirRotateInputProxy.X,
                a = o + _.AirRotateInputProxy.Y,
                e = (this.IsDebug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6,
                    "MotorSplineMove InputAdjust3D Step2", ["FX", e], ["FY", o], ["Input", _
                        .AirRotateInputProxy]), t - r),
                o = s - a,
                t = Math.sqrt(e * e + o * o);
            t < i || (this.TmpVector.Set((e *= r = (t - i) / t) + _.AirRotateInputProxy.X, (o *= r) + _
                .AirRotateInputProxy.Y, 0), this.IsDebug && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Vehicle", 6, "MotorSplineMove InputAdjust3D Step3", ["offsetSize", t], ["OX", e], ["OY",
                e], ["Final", this.TmpVector]), this.TmpVector.X = MathUtils_1.MathUtils.Clamp(this
                .TmpVector.X, -1, 1), this.TmpVector.Y = MathUtils_1.MathUtils.Clamp(this.TmpVector.Y, -1,
                1), _.SetAirRotateInput(this.TmpVector))
        }
        UpdateSplineLocationAndDirection() {
            this.lFp.Start(), this.Using3d = 5 === this.ActorComp.VehicleMoveComp.GetMotorSubState();
            var t = this.CurrentSplineMoveParams.Spline,
                i = this.CurrentSplineMoveParams.MaxOffsetDist,
                i = MathUtils_1.MathUtils.Clamp(2 * i, PARTITION_SEARCH_RADIUS_MIN, PARTITION_SEARCH_RADIUS_MAX),
                s = t.GetNumberOfSplinePoints() - 1,
                h = void 0 !== this.CurrentSplineMoveParams.AutopilotRoute && this.LastTimeKey !==
                BaseSplineMoveComponent_1.INVALID_TIME_KEY && 5 <= s;
            let e = h ? this.UX0(t, s) : this._Fp(t, i);
            e < 0 && (e = this._Fp(t, PARTITION_SEARCH_RADIUS_MAX)), this.IsDebug && Log_1.Log.CheckWarn() && Log_1
                .Log.Warn("Test", 104, "MotorSplineMove Update (Partition)", ["timeKey", e], ["UseRangeSearch", h]),
                this.SplineTimeKey = e, this.SplineLocation.FromUeVector(t.D_GetLocationAtSplineInputKey(e, 1)),
                this.SplineDirection.DeepCopy(t.GetDirectionAtSplineInputKey(e, 1)), this.CurrentSplineMoveParams
                .OnlyForward || this.CurrentSplineMoveParams.OnlyPositiveMove ? this.IsPositiveMoving = !0 : (s =
                    this.ActorComp.ActorForwardProxy, i = this.SplineDirection.DotProduct(s), this
                    .IsPositiveMoving = 0 <= i), this.IsPlannerMove() && GravityUtils_1.GravityUtils
                .ConvertToPlanarVectorForActor(this.ActorComp, this.SplineDirection), this.SplineDirection
                .Normalize(), this.ActorComp.ActorGravityDirectProxy.UnaryNegation(this.TmpVector), this
                .IsPositiveMoving ? this.TmpVector1.DeepCopy(this.SplineDirection) : this.SplineDirection
                .UnaryNegation(this.TmpVector1), this.Using3d ? MathUtils_1.MathUtils.LookRotationForwardFirst(this
                    .TmpVector1, this.TmpVector, this.SplineQuat) : MathUtils_1.MathUtils.LookRotationUpFirst(this
                    .TmpVector1, this.TmpVector, this.SplineQuat), this.CurrentSplineMoveParams
                .UpdateParamsByTimeKey(this.SplineTimeKey), this.lFp.Stop()
        }
        UX0(t, i) {
            let s = 0,
                h = this.LastTimeKey,
                e = this.LastTimeKey;
            var o, _;
            return e = this.IsPositiveMoving ? (h = this.LastTimeKey - 1, this.LastTimeKey + 3) : (h = this
                    .LastTimeKey - 3, this.LastTimeKey + 1), s = t.IsClosedLoop() ? h < 0 ? (o = t
                    .D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, h + i, i), _ = t
                    .D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, 0, e), this.TmpVector
                    .FromUeVector(t.D_GetLocationAtSplineInputKey(o, 1)), this.TmpVector1.FromUeVector(t
                        .D_GetLocationAtSplineInputKey(_, 1)), Vector_1.Vector.DistSquared(this.ActorComp
                        .ActorLocationProxy, this.TmpVector) < Vector_1.Vector.DistSquared(this.ActorComp
                        .ActorLocationProxy, this.TmpVector1) ? o : _) : e > i ? (o = t
                    .D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, 0, e - i), _ = t
                    .D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, h, i), this.TmpVector
                    .FromUeVector(t.D_GetLocationAtSplineInputKey(o, 1)), this.TmpVector1.FromUeVector(t
                        .D_GetLocationAtSplineInputKey(_, 1)), Vector_1.Vector.DistSquared(this.ActorComp
                        .ActorLocationProxy, this.TmpVector) < Vector_1.Vector.DistSquared(this.ActorComp
                        .ActorLocationProxy, this.TmpVector1) ? o : _) : t
                .D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, h, e) : t
                .D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, h, e)
        }
        _Fp(t, i) {
            return this.CurrentSplineMoveParams.UseSplineGravity || this.Using3d ? t
                .D_FindInputKeyClosestToWorldLocationByPartition(this.ActorComp.ActorLocationProxy.ToUeVector(),
                i) : t.D_FindInputKeyClosestToWorldLocationByPartitionInGravity(this.ActorComp.ActorLocationProxy
                    .ToUeVector(), this.ActorComp.ActorGravityDirectProxy.ToUeVectorOld(), i, this
                    .CurrentSplineMoveParams.LayerVerticalLimit)
        }
        DYm(t = ROAD_BLOCK_DETECT_DIS) {
            let i = t;
            this.IsPositiveMoving || (i *= -1);
            var s = this.CurrentSplineMoveParams.Spline.GetDistanceAlongSplineAtSplineInputKey(this.SplineTimeKey),
                h = s + i;
            let e = this.YQg.GetHeadNode()
                .Next;
            for (; e?.Element && e !== this.YQg.GetHeadNode();) {
                var o = e.Next;
                e.Element.DetectFrame < Time_1.Time.Frame - ROAD_BLOCK_DETECTE_MAX_CACHE_FRAME && this.YQg
                    .RemoveThis(e), e = o
            }
            for (this.JQg(s, h), this.IsDebug && this.zQg(), e = this.YQg.GetHeadNode()
                .Next; e?.Element && e !== this.YQg.GetHeadNode();) {
                var _ = e.Element;
                if (0 <= _.BlockDist && _.StartDist < h && _.EndDist > s) return !0;
                e = e.Next
            }
            return !1
        }
        JQg(h, e) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "MotorSplineMove.DetectRoadBlock 尝试", ["Start",
                h
            ], ["End", e]);
            for (let t = 0; t < MAX_DETECT_TIMES_ONE_FRAME; ++t) {
                let t = this.IsPositiveMoving ? h : -h,
                    i = this.IsPositiveMoving ? e + ROAD_BLOCK_DETECT_ADD_DIST_AT_END : -e -
                    ROAD_BLOCK_DETECT_ADD_DIST_AT_END,
                    s = this.YQg.GetHeadNode()
                    .Next;
                for (; s?.Element && s !== this.YQg.GetHeadNode();) {
                    var o = s.Element;
                    if (o.StartDist >= i) break;
                    if (o.StartDist > t) {
                        i = o.StartDist;
                        break
                    }
                    if (o.EndDist >= i) {
                        t = 0, i = 0;
                        break
                    }
                    t = o.EndDist, s = s.Next
                }
                if (t >= i) {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6,
                        "MotorSplineMove.DetectRoadBlock不需要探测新的");
                    break
                }
                if (t >= e) {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6,
                        "MotorSplineMove.DetectRoadBlock已被之前的冗余探测覆盖");
                    break
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "MotorSplineMove.DetectRoadBlock 补充探测", [
                    "Start", t
                ], ["End", i]), this.ZQg(t, i, s ? s.Pre : void 0)
            }
        }
        ZQg(t, i, s) {
            var h = Math.abs(t),
                i = Math.abs(i),
                e = this.CurrentSplineMoveParams.Spline;
            this.TmpVector.FromUeVector(e.D_GetLocationAtDistanceAlongSpline(h, 1)), this.TmpVector2.FromUeVector(e
                .GetDirectionAtDistanceAlongSpline(h, 1));
            let o = i;
            for (; Math.abs(o - h) > 2 * MIN_DETECT_DIST && (this.TmpVector1.FromUeVector(e
                        .D_GetLocationAtDistanceAlongSpline(o, 1)), this.TmpVector1.SubtractionEqual(this
                    .TmpVector), this.TmpVector1.Normalize()) && !(Vector_1.Vector.DotProduct(this.TmpVector1, this
                    .TmpVector2) > ROAD_BLOCK_DETECT_MAX_ANGLE_COS);) o = .5 * (o + h);
            var _ = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace(),
                r = (_.WorldContextObject = this.ActorComp.Owner, _.Radius = ROAD_BLOCK_DETECT_RADIUS, _
                    .ActorsToIgnore.Empty(), this.PerformComp?.Driver?.GetComponent(1)
                    ?.Owner),
                r = (r && _.ActorsToIgnore.Add(r), this.ActorComp?.MoveComp?.GravityDirect ?? Vector_1.Vector
                    .DownVectorProxy),
                r = (GravityUtils_1.GravityUtils.AddZnInGravity(r, this.TmpVector, ROAD_BLOCK_DETECT_HEIGHT),
                    TraceElementCommon_1.TraceElementCommon.SetStartLocation(_, this.TmpVector), this.TmpVector1
                    .FromUeVector(e.D_GetLocationAtDistanceAlongSpline(o, 1)), GravityUtils_1.GravityUtils
                    .AddZnInGravity(r, this.TmpVector1, ROAD_BLOCK_DETECT_HEIGHT), TraceElementCommon_1
                    .TraceElementCommon.SetEndLocation(_, this.TmpVector1), this.VehicleActorComp.VehicleOwner
                    .CapsuleComponent),
                r = TraceElementCommon_1.TraceElementCommon.ShapeTrace(r, _, PROFILE_KEY, PROFILE_KEY),
                a = new RoadBlockDetectRecord;
            return a.StartDist = t, a.EndDist = Math.sign(i) * o, a.DetectFrame = Time_1.Time.Frame, a.BlockDist =
                r ? _.HitResult.TimeArray.Get(0) * (a.EndDist - a.StartDist) : -1, s ? this.YQg.Insert(a, s) : this
                .YQg.AddTail(a), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6,
                    "MotorSplineMove.DetectRoadBlock 探测结果", ["Start", h], ["End", o], ["Block", a.BlockDist]), r
        }
        zQg() {
            var i = this.CurrentSplineMoveParams.Spline;
            let s = this.YQg.GetHeadNode()
                .Next;
            for (var h = this.ActorComp?.MoveComp?.GravityDirect ?? Vector_1.Vector.DownVectorProxy; s?.Element &&
                s !== this.YQg.GetHeadNode();) {
                var e = s.Element;
                let t = e.StartDist;
                0 <= e.BlockDist && (t += e.BlockDist, this.TmpVector.FromUeVector(i
                            .D_GetLocationAtDistanceAlongSpline(Math.abs(e.StartDist), 1)), GravityUtils_1
                        .GravityUtils.AddZnInGravity(h, this.TmpVector, ROAD_BLOCK_DETECT_HEIGHT), this.TmpVector1
                        .FromUeVector(i.D_GetLocationAtDistanceAlongSpline(Math.abs(t), 1)), GravityUtils_1
                        .GravityUtils.AddZnInGravity(h, this.TmpVector1, ROAD_BLOCK_DETECT_HEIGHT), UE
                        .KismetSystemLibrary.D_DrawDebugLine(this.ActorComp.Owner, this.TmpVector.ToUeVector(), this
                            .TmpVector1.ToUeVector(), redColor, .05, 25)), this.TmpVector.FromUeVector(i
                        .D_GetLocationAtDistanceAlongSpline(Math.abs(t), 1)), GravityUtils_1.GravityUtils
                    .AddZnInGravity(h, this.TmpVector, ROAD_BLOCK_DETECT_HEIGHT), this.TmpVector1.FromUeVector(i
                        .D_GetLocationAtDistanceAlongSpline(Math.abs(e.EndDist), 1)), GravityUtils_1.GravityUtils
                    .AddZnInGravity(h, this.TmpVector1, ROAD_BLOCK_DETECT_HEIGHT), UE.KismetSystemLibrary
                    .D_DrawDebugLine(this.ActorComp.Owner, this.TmpVector.ToUeVector(), this.TmpVector1
                    .ToUeVector(), greenColor, .05, 25), s = s.Next
            }
        }
        OnSelectNextSplineMoveBegin() {
            this.AutopilotBraking = !1, this.AutopilotSprint = !1, super.OnSelectNextSplineMoveBegin()
        }
        OnSelectNextSplineMoveEnd() {
            super.OnSelectNextSplineMoveEnd(), this.Entity.GetComponent(268)
                ?.ForceRefreshBraking(), this.YQg.RemoveAllNodeWithoutHead()
        }
        ForceClearUpdate() {
            this.LastTimeKey = BaseSplineMoveComponent_1.INVALID_TIME_KEY
        }
        UpdateSplineGravity(t) {
            super.UpdateSplineGravity(t), this.IsDebug && this.CurrentSplineMoveParams?.UseSplineGravity && (this
                .TmpVector.DeepCopy(this.VehicleActorComp.VehicleMoveComp.GravityUp), this.TmpVector
                .MultiplyEqual(300), this.TmpVector.AdditionEqual(this.ActorComp.ActorLocationProxy), UE
                .KismetSystemLibrary.D_DrawDebugArrow(this.ActorComp.Owner, this.ActorComp.ActorLocation, this
                    .TmpVector.ToUeVector(), 5, yellowColor, void 0, 10), this.TmpVector.FromUeVector(this
                    .ActorComp.VehicleMoveComp.VehicleMovement.GetMotorNormal()), this.TmpVector.MultiplyEqual(
                    300), this.TmpVector.AdditionEqual(this.ActorComp.ActorLocationProxy), UE
                .KismetSystemLibrary.D_DrawDebugArrow(this.ActorComp.Owner, this.ActorComp.ActorLocation, this
                    .TmpVector.ToUeVector(), 5, blueColor, void 0, 10))
        }
        OnPositiveMovingChanged() {
            this.YQg.RemoveAllNodeWithoutHead()
        }
    };
MotorcycleSplineMoveComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(124)],
    MotorcycleSplineMoveComponent), exports.MotorcycleSplineMoveComponent = MotorcycleSplineMoveComponent;
//# sourceMappingURL=MotorcycleSplineMoveComponent.js.map
