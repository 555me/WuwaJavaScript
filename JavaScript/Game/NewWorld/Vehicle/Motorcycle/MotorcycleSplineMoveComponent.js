"use strict";
var __decorate = this && this.__decorate || function(t, i, s, h) {
    var e, o = arguments.length,
        _ = o < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) _ = Reflect.decorate(t, i, s, h);
    else
        for (var r = t.length - 1; 0 <= r; r--)(e = t[r]) && (_ = (o < 3 ? e(_) : 3 < o ? e(i, s, _) : e(i, s)) || _);
    return 3 < o && _ && Object.defineProperty(i, s, _), _
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleSplineMoveComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    DoublyList_1 = require("../../../../Core/Container/DoublyList"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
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
    ROAD_BLOCK_DETECTE_MAX_CACHE_FRAME = 15,
    MIN_DETECT_DIST = ROAD_BLOCK_DETECT_DIS / ROAD_BLOCK_DETECTE_MAX_CACHE_FRAME,
    PROFILE_KEY = "Motor SplineMove RoadBlock";
class RoadBlockDetectRecord {
    constructor() {
        this.StartDist = 0, this.EndDist = 0, this.DetectFrame = -1, this.BlockDist = -1
    }
}
let MotorcycleSplineMoveComponent = class MotorcycleSplineMoveComponent extends VehicleSplineMoveComponent_1.VehicleSplineMoveComponent {
    constructor() {
        super(...arguments), this.QuatDelta = Quat_1.Quat.Create(), this.MoveDelta = Vector_1.Vector.Create(), this.AutopilotBrakingInternal = !1, this.AutopilotSprintInternal = !1, this.uQg = void 0, this.IsDebug = !1
    }
    get AutopilotBraking() {
        return this.AutopilotBrakingInternal
    }
    set AutopilotBraking(t) {
        var i;
        this.AutopilotBrakingInternal !== t && (this.AutopilotBrakingInternal = t, i = this.Entity.GetComponent(266)) && (i.BackBraking = t)
    }
    get AutopilotSprint() {
        return this.AutopilotSprintInternal
    }
    set AutopilotSprint(t) {
        this.AutopilotSprintInternal !== t && ((this.AutopilotSprintInternal = t) ? this.TagComp?.AddTag(-105723823) : this.TagComp?.RemoveTag(-105723823))
    }
    OnInit(t) {
        return this.uQg = new DoublyList_1.default(void 0), super.OnInit(t)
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
        let _ = !1;
        Math.abs(this.TmpVector.Z) > this.CurrentSplineMoveParams.AdjustFacingLimitPitchSin && (this.TmpVector.Z = Math.sign(this.TmpVector.Z) * this.CurrentSplineMoveParams.AdjustFacingLimitPitchSin, _ = !0);
        o = Math.sqrt(1 - this.TmpVector.Z * this.TmpVector.Z);
        if (MathUtils_1.MathUtils.IsNearlyZero(this.TmpVector.X) && MathUtils_1.MathUtils.IsNearlyZero(this.TmpVector.Y)) this.TmpVector.X = o, this.TmpVector.Y = 0;
        else {
            let t = this.CurrentSplineMoveParams.AdjustFacingLimit * MathUtils_1.MathUtils.DegToRad;
            this.CurrentSplineMoveParams?.AdjustFacingLimitCurve && (this.ActorComp.ActorLocationProxy.Subtraction(this.SplineLocation, this.TmpVector1), this.TmpQuat.UnRotateVector(this.TmpVector1, this.TmpVector1), e = this.TmpVector1.Y / this.CurrentSplineMoveParams.MaxOffsetDist, t *= this.CurrentSplineMoveParams.AdjustFacingLimitCurve.GetFloatValue(Math.abs(e)));
            e = Math.atan2(this.TmpVector.Y, this.TmpVector.X);
            e > t ? (this.TmpVector.X = Math.cos(t), this.TmpVector.Y = Math.sin(t), _ = !0) : e < -t ? (this.TmpVector.X = Math.cos(-t), this.TmpVector.Y = Math.sin(-t), _ = !0) : (this.TmpVector.X = Math.cos(e), this.TmpVector.Y = Math.sin(e)), this.TmpVector.X *= o, this.TmpVector.Y *= o
        }
        _ ? (this.IsDebug && (this.TmpQuat.UnRotateVector(this.ActorComp.ActorForwardProxy, this.TmpVector1), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Test", 6, "Motor SplineMove CalAdjustRotation", ["TimeKey", this.SplineTimeKey], ["OnlyForward", this.CurrentSplineMoveParams.OnlyForward], ["Local", this.TmpVector1], ["NewLocal", this.TmpVector], ["Limit", this.CurrentSplineMoveParams.AdjustFacingLimit], ["PitchCos", this.CurrentSplineMoveParams.AdjustFacingLimitPitchSin]), this.TmpQuat.RotateVector(this.TmpVector, this.TmpVector1), Quat_1.Quat.FindBetween(s, this.TmpVector1, this.QuatDelta)) : this.QuatDelta.Reset()
    }
    InputAdjust() {
        var t, i, s;
        this.CurrentSplineMoveParams && (this.CurrentSplineMoveParams.AutopilotRoute ? this.DYm() ? this.KSm(0, 0, !0, ROAD_BLOCK_RIGHT_OFFSET, ROAD_BLOCK_NEW_PREDICT_DIST) : this.KSm(0, 0, !0) : 0 <= this.CurrentSplineMoveParams.AutoDriveStandbyTime && this.Entity.GetComponent(265).LastInputSeconds + this.CurrentSplineMoveParams.AutoDriveStandbyTime <= Time_1.Time.NowSeconds ? this.KSm(0, 0) : (s = this.CurrentSplineMoveParams.InputCorrectionCurve) ? (this.TmpVector.DeepCopy(this.SplineDirection), t = this.ActorComp.ActorForwardProxy, t = this.TmpVector.DotProduct(t), this.CurrentSplineMoveParams.OnlyForward || t < 0 && (t = -t, this.TmpVector.MultiplyEqual(-1)), (t = this.ActorComp?.VehicleMoveComp) ? MathUtils_1.MathUtils.LookRotationUpFirst(this.TmpVector, t.GravityUp, this.TmpQuat) : MathUtils_1.MathUtils.LookRotationUpFirst(this.TmpVector, Vector_1.Vector.UpVectorProxy, this.TmpQuat), this.ActorComp.ActorLocationProxy.Subtraction(this.SplineLocation, this.TmpVector1), this.TmpQuat.UnRotateVector(this.TmpVector1, this.TmpVector1), t = this.TmpVector1.Y / this.CurrentSplineMoveParams.MaxOffsetDist, i = s.GetFloatValue(t), s = -s.GetFloatValue(-t), this.KSm(s, i)) : this.KSm(-1, 1))
    }
    KSm(t, i, s = !1, h = 0, e = 0) {
        let o = 0 < e ? e : this.CurrentSplineMoveParams.PredictDist;
        this.IsPositiveMoving || (o *= -1);
        var e = this.CurrentSplineMoveParams.Spline,
            _ = e.GetDistanceAlongSplineAtSplineInputKey(this.SplineTimeKey),
            e = (this.TmpVector.FromUeVector(e.D_GetLocationAtDistanceAlongSpline(_ + o, 1)), 0 !== h && (MathUtils_1.MathUtils.LookRotationUpFirst(this.SplineDirection, this.ActorComp.VehicleMoveComp.GravityUp, this.TmpQuat), this.TmpQuat.GetRightVector(this.TmpVector1), this.TmpVector1.MultiplyEqual(h), this.TmpVector.AdditionEqual(this.TmpVector1)), this.IsDebug && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "Motor auto pilot", ["TimeKey", this.SplineTimeKey], ["location", this.SplineLocation], ["dist", _], ["WithOffset", this.TmpVector]), UE.KismetSystemLibrary.D_DrawDebugArrow(this.ActorComp.Owner, this.ActorComp.ActorLocation, this.TmpVector.ToUeVector(), 5, greenColor, void 0, 10)), this.TmpVector.SubtractionEqual(this.ActorComp.ActorLocationProxy), this.TmpVector.Normalize(), GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(this.ActorComp, this.ActorComp.ActorForwardProxy, this.TmpVector));
        let r = e / this.CurrentSplineMoveParams.InputCorrectionBaseAngle;
        r + i < this.CharActorComp.InputDirectProxy.Y ? r += i : r + t > this.CharActorComp.InputDirectProxy.Y ? r += t : r = this.CharActorComp.InputDirectProxy.Y, this.ActorComp.SetInputDirectByNumber(1, MathUtils_1.MathUtils.Clamp(r, -1, 1), 0), s ? (Math.abs(e) > (this.AutopilotBraking ? AUTOPILOT_BRAKING_THRESHOLD_MIN : AUTOPILOT_BRAKING_THRESHOLD_MAX) ? this.AutopilotBraking = !0 : this.AutopilotBraking = !1, this.AutopilotSprint = !this.AutopilotBraking && this.CurrentSplineMoveParams.AutoSprint && MathUtils_1.MathUtils.IsNearlyZero(h) && this.TagComp.HasTag(1909821484)) : (this.AutopilotBraking = !1, this.AutopilotSprint = !1)
    }
    UpdateSplineLocationAndDirection() {
        var s = this.CurrentSplineMoveParams.Spline;
        let h = 0;
        var e, o, _ = s.GetNumberOfSplinePoints() - 1;
        if (this.LastTimeKey === BaseSplineMoveComponent_1.INVALID_TIME_KEY || _ < 5) h = this.CurrentSplineMoveParams.UseSplineGravity ? s.D_FindInputKeyClosestToWorldLocation(this.ActorComp.ActorLocationProxy.ToUeVector()) : s.D_FindInputKeyClosestToWorldLocationInGravity(this.ActorComp.ActorLocationProxy.ToUeVector(), this.ActorComp.ActorGravityDirectProxy.ToUeVectorOld(), this.CurrentSplineMoveParams.LayerVerticalLimit), this.IsDebug && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "MotorSplineMove Start", ["ActorLocation", this.ActorComp?.ActorLocationProxy], ["timeKey", h]);
        else {
            let t = this.LastTimeKey,
                i = this.LastTimeKey;
            i = this.IsPositiveMoving ? (t = this.LastTimeKey - 1, this.LastTimeKey + 3) : (t = this.LastTimeKey - 3, this.LastTimeKey + 1), h = s.IsClosedLoop() ? t < 0 ? (o = s.D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, t + _, _), e = s.D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, 0, i), this.TmpVector.FromUeVector(s.D_GetLocationAtSplineInputKey(o, 1)), this.TmpVector1.FromUeVector(s.D_GetLocationAtSplineInputKey(e, 1)), Vector_1.Vector.DistSquared(this.ActorComp.ActorLocationProxy, this.TmpVector) < Vector_1.Vector.DistSquared(this.ActorComp.ActorLocationProxy, this.TmpVector1) ? o : e) : i > _ ? (o = s.D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, 0, i - _), e = s.D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, t, _), this.TmpVector.FromUeVector(s.D_GetLocationAtSplineInputKey(o, 1)), this.TmpVector1.FromUeVector(s.D_GetLocationAtSplineInputKey(e, 1)), Vector_1.Vector.DistSquared(this.ActorComp.ActorLocationProxy, this.TmpVector) < Vector_1.Vector.DistSquared(this.ActorComp.ActorLocationProxy, this.TmpVector1) ? o : e) : s.D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, t, i) : s.D_FindInputKeyClosestToWorldLocationInRange(this.ActorComp.ActorLocation, t, i), this.IsDebug && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "MotorSplineMove Update", ["LastSplineLocation", this.LastSplineLocation], ["LastTimeKey", this.LastTimeKey], ["ActorLocation", this.ActorComp?.ActorLocationProxy], ["timeKey", h], ["Points", s.GetNumberOfSplinePoints()])
        }
        this.SplineTimeKey = h, this.SplineLocation.FromUeVector(s.D_GetLocationAtSplineInputKey(h, 1)), this.SplineDirection.DeepCopy(s.GetDirectionAtSplineInputKey(h, 1)), this.CurrentSplineMoveParams.OnlyForward || this.CurrentSplineMoveParams.OnlyPositiveMove ? this.IsPositiveMoving = !0 : (_ = this.ActorComp.ActorForwardProxy, o = this.SplineDirection.DotProduct(_), this.IsPositiveMoving = 0 <= o), this.IsPlannerMove() && GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp, this.SplineDirection), this.SplineDirection.Normalize(), this.TmpVector.DeepCopy(this.ActorComp.ActorGravityDirectProxy), this.TmpVector.UnaryNegation(this.TmpVector), MathUtils_1.MathUtils.LookRotationUpFirst(this.SplineDirection, this.TmpVector, this.SplineQuat), this.CurrentSplineMoveParams?.UpdateParamsByTimeKey(this.SplineTimeKey)
    }
    DYm(t = ROAD_BLOCK_DETECT_DIS) {
        let i = t;
        this.IsPositiveMoving || (i *= -1);
        var s = this.CurrentSplineMoveParams.Spline.GetDistanceAlongSplineAtSplineInputKey(this.SplineTimeKey),
            h = s + i;
        let e = this.uQg.GetHeadNode().Next;
        for (; e?.Element && e !== this.uQg.GetHeadNode();) {
            var o = e.Next;
            e.Element.DetectFrame < Time_1.Time.Frame - ROAD_BLOCK_DETECTE_MAX_CACHE_FRAME && this.uQg.RemoveThis(e), e = o
        }
        for (this.cQg(s, h), this.IsDebug && this.dQg(), e = this.uQg.GetHeadNode().Next; e?.Element && e !== this.uQg.GetHeadNode();) {
            var _ = e.Element;
            if (0 <= _.BlockDist && _.StartDist < h && _.EndDist > s) return !0;
            e = e.Next
        }
        return !1
    }
    cQg(h, e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "MotorSplineMove.DetectRoadBlock 尝试", ["Start", h], ["End", e]);
        for (let t = 0; t < MAX_DETECT_TIMES_ONE_FRAME; ++t) {
            let t = this.IsPositiveMoving ? h : -h,
                i = this.IsPositiveMoving ? e + ROAD_BLOCK_DETECT_ADD_DIST_AT_END : -e - ROAD_BLOCK_DETECT_ADD_DIST_AT_END,
                s = this.uQg.GetHeadNode().Next;
            for (; s?.Element && s !== this.uQg.GetHeadNode();) {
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
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "MotorSplineMove.DetectRoadBlock不需要探测新的");
                break
            }
            if (t >= e) {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "MotorSplineMove.DetectRoadBlock已被之前的冗余探测覆盖");
                break
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "MotorSplineMove.DetectRoadBlock 补充探测", ["Start", t], ["End", i]), this.mQg(t, i, s ? s.Pre : void 0)
        }
    }
    mQg(t, i, s) {
        var h = Math.abs(t),
            i = Math.abs(i),
            e = this.CurrentSplineMoveParams.Spline;
        this.TmpVector.FromUeVector(e.D_GetLocationAtDistanceAlongSpline(h, 1)), this.TmpVector2.FromUeVector(e.GetDirectionAtDistanceAlongSpline(h, 1));
        let o = i;
        for (; Math.abs(o - h) > 2 * MIN_DETECT_DIST && (this.TmpVector1.FromUeVector(e.D_GetLocationAtDistanceAlongSpline(o, 1)), this.TmpVector1.SubtractionEqual(this.TmpVector), this.TmpVector1.Normalize()) && !(Vector_1.Vector.DotProduct(this.TmpVector1, this.TmpVector2) > ROAD_BLOCK_DETECT_MAX_ANGLE_COS);) o = .5 * (o + h);
        var _ = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace(),
            r = (_.WorldContextObject = this.ActorComp.Owner, _.Radius = ROAD_BLOCK_DETECT_RADIUS, _.ActorsToIgnore.Empty(), this.PerformComp?.Driver?.GetComponent(1)?.Owner),
            r = (r && _.ActorsToIgnore.Add(r), this.ActorComp?.MoveComp?.GravityDirect ?? Vector_1.Vector.DownVectorProxy),
            r = (GravityUtils_1.GravityUtils.AddZnInGravity(r, this.TmpVector, ROAD_BLOCK_DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetStartLocation(_, this.TmpVector), this.TmpVector1.FromUeVector(e.D_GetLocationAtDistanceAlongSpline(o, 1)), GravityUtils_1.GravityUtils.AddZnInGravity(r, this.TmpVector1, ROAD_BLOCK_DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetEndLocation(_, this.TmpVector1), this.ActorComp.Actor.CapsuleComponent),
            r = TraceElementCommon_1.TraceElementCommon.ShapeTrace(r, _, PROFILE_KEY, PROFILE_KEY),
            a = new RoadBlockDetectRecord;
        return a.StartDist = t, a.EndDist = Math.sign(i) * o, a.DetectFrame = Time_1.Time.Frame, a.BlockDist = r ? _.HitResult.TimeArray.Get(0) * (a.EndDist - a.StartDist) : -1, s ? this.uQg.Insert(a, s) : this.uQg.AddTail(a), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "MotorSplineMove.DetectRoadBlock 探测结果", ["Start", h], ["End", o], ["Block", a.BlockDist]), r
    }
    dQg() {
        var i = this.CurrentSplineMoveParams.Spline;
        let s = this.uQg.GetHeadNode().Next;
        for (var h = this.ActorComp?.MoveComp?.GravityDirect ?? Vector_1.Vector.DownVectorProxy; s?.Element && s !== this.uQg.GetHeadNode();) {
            var e = s.Element;
            let t = e.StartDist;
            0 <= e.BlockDist && (t += e.BlockDist, this.TmpVector.FromUeVector(i.D_GetLocationAtDistanceAlongSpline(Math.abs(e.StartDist), 1)), GravityUtils_1.GravityUtils.AddZnInGravity(h, this.TmpVector, ROAD_BLOCK_DETECT_HEIGHT), this.TmpVector1.FromUeVector(i.D_GetLocationAtDistanceAlongSpline(Math.abs(t), 1)), GravityUtils_1.GravityUtils.AddZnInGravity(h, this.TmpVector1, ROAD_BLOCK_DETECT_HEIGHT), UE.KismetSystemLibrary.D_DrawDebugLine(this.ActorComp.Owner, this.TmpVector.ToUeVector(), this.TmpVector1.ToUeVector(), redColor, .05, 25)), this.TmpVector.FromUeVector(i.D_GetLocationAtDistanceAlongSpline(Math.abs(t), 1)), GravityUtils_1.GravityUtils.AddZnInGravity(h, this.TmpVector, ROAD_BLOCK_DETECT_HEIGHT), this.TmpVector1.FromUeVector(i.D_GetLocationAtDistanceAlongSpline(Math.abs(e.EndDist), 1)), GravityUtils_1.GravityUtils.AddZnInGravity(h, this.TmpVector1, ROAD_BLOCK_DETECT_HEIGHT), UE.KismetSystemLibrary.D_DrawDebugLine(this.ActorComp.Owner, this.TmpVector.ToUeVector(), this.TmpVector1.ToUeVector(), greenColor, .05, 25), s = s.Next
        }
    }
    OnSelectNextSplineMoveBegin() {
        this.AutopilotBraking = !1, this.AutopilotSprint = !1, super.OnSelectNextSplineMoveBegin()
    }
    OnSelectNextSplineMoveEnd() {
        super.OnSelectNextSplineMoveEnd(), this.Entity.GetComponent(265)?.ForceRefreshBraking(), this.uQg.RemoveAllNodeWithoutHead()
    }
    ForceClearUpdate() {
        this.LastTimeKey = BaseSplineMoveComponent_1.INVALID_TIME_KEY
    }
    UpdateSplineGravity(t) {
        super.UpdateSplineGravity(t), this.IsDebug && this.CurrentSplineMoveParams?.UseSplineGravity && (this.TmpVector.DeepCopy(this.ActorComp.VehicleMoveComp.GravityUp), this.TmpVector.MultiplyEqual(300), this.TmpVector.AdditionEqual(this.ActorComp.ActorLocationProxy), UE.KismetSystemLibrary.D_DrawDebugArrow(this.ActorComp.Owner, this.ActorComp.ActorLocation, this.TmpVector.ToUeVector(), 5, yellowColor, void 0, 10), this.TmpVector.FromUeVector(this.ActorComp.VehicleMoveComp.VehicleMovement.GetMotorNormal()), this.TmpVector.MultiplyEqual(300), this.TmpVector.AdditionEqual(this.ActorComp.ActorLocationProxy), UE.KismetSystemLibrary.D_DrawDebugArrow(this.ActorComp.Owner, this.ActorComp.ActorLocation, this.TmpVector.ToUeVector(), 5, blueColor, void 0, 10))
    }
    OnPositiveMovingChanged() {
        this.uQg.RemoveAllNodeWithoutHead()
    }
};
MotorcycleSplineMoveComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(121)], MotorcycleSplineMoveComponent), exports.MotorcycleSplineMoveComponent = MotorcycleSplineMoveComponent;
//# sourceMappingURL=MotorcycleSplineMoveComponent.js.map