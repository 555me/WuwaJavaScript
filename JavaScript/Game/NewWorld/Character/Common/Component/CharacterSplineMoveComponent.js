"use strict";
var CharacterSplineMoveComponent_1, __decorate = this && this.__decorate || function (t, i, s, h) {
    var e, a = arguments.length,
        r = a < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, h);
    else
        for (var o = t.length - 1; 0 <= o; o--)(e = t[o]) && (r = (a < 3 ? e(r) : 3 < a ? e(i, s, r) : e(i, s)) ||
            r);
    return 3 < a && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterSplineMoveComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    Quat_1 = require("../../../../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../../Utils/GravityUtils"),
    CharacterNameDefines_1 = require("../../../Character/Common/CharacterNameDefines"),
    CharacterAttributeTypes_1 = require("../../../Character/Common/Component/Abilities/CharacterAttributeTypes"),
    CharacterUnifiedStateTypes_1 = require("../../../Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    BaseSplineMoveComponent_1 = require("../../../Common/Component/BaseSplineMoveComponent"),
    COSINE_45 = .707,
    MAX_INPUT_COS = .707,
    FORWARD_BACKWARD_THRESHOLD = .5,
    FORECAST_DIST = 500,
    DAMPING = .96,
    STANDARD_FPS = 60;
let CharacterSplineMoveComponent = CharacterSplineMoveComponent_1 =
    class CharacterSplineMoveComponent extends BaseSplineMoveComponent_1.BaseSplineMoveComponent {
        constructor() {
            super(...arguments), this.isn = void 0, this.rJo = void 0, this.Gce = void 0, this.oRe = void 0, this
                .osn = void 0, this.LastRightSpeed = 0, this.LastForward = !0, this.MinTurnAngle = 0, this
                .MaxTurnAngle = 0, this.CurMaxWidth = 0, this.CurMaxHeight = 0, this.CurLongLen = 0, this
                .CurShortLen = 0, this.LocalOffset = Vector_1.Vector.Create(), this.LocalQuat = Quat_1.Quat
            .Create(), this.DebugMode = !1, this.I3r = (t, i) => {
                    var s = t.GetComponent(121);
                    if (s?.Active) {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 50, "[CharacterSplineMoveComp] 轨道模式继承",
                            ["LastEntity", t.Id], ["CurEntity", this.Entity.Id]), this.InheritThisFrame = !0;
                        for (const e of s.SplineStack) {
                            var h = s.SplineMoveParamsMap.get(e);
                            h.AllowInherit && this.InheritStartSplineMove(h)
                        }
                        this.LastTimeKey = s.LastTimeKey, this.LastSplineLocation = s.LastSplineLocation, this
                            .LastSplineDirection = s.LastSplineDirection, this.LastLocation = s.LastLocation, this
                            .LastRightSpeed = s.LastRightSpeed, this.LastForward = s.LastForward;
                        for (const a of s.SplineStack) s.SplineMoveParamsMap.get(a)
                            .AllowInherit && s.EndSplineMove(a);
                        this.InheritThisFrame = !1
                    }
                }
        }
        static get SplineMoveConfig() {
            return this.msn || (this.msn = ResourceSystem_1.ResourceSystem.GetLoadedAsset(this.DaPath, UE.Object)),
                this.msn
        }
        OnStart() {
            return super.OnStart(), (0, RegisterComponent_1.isComponentInstance)(this.ActorComp, 3) && (this.isn =
                    this.ActorComp), this.Gce = this.Entity.GetComponent(192), this.oRe = this.Entity.GetComponent(
                    191), this.rJo = this.Entity.GetComponent(189), this.osn = this.Entity.GetComponent(186),
                EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit,
                    this.I3r), !0
        }
        OnEnd() {
            return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                .RoleOnStateInherit, this.I3r), super.OnEnd()
        }
        PositionAdjust(t, i) {
            switch (this.CurrentSplineMoveType) {
                case "RacingTrack":
                    this.B_c(t, i);
                    break;
                case "PathLine":
                case "SlideTrack":
                    this.PositionAdjustCommon(t, i);
                    break;
                case "AirPassage":
                    this.PositionAdjustAirPassage(t, i)
            }
        }
        B_c(t, i) {
            this.TargetLocation.DeepCopy(this.ActorComp.ActorLocationProxy), this.gsn(i), !this
                .CheckAndLimitOnlyForwardMove() && this.LastSplineDirection.Normalize() && (this.k_c(), this.q_c()),
                this.LimitMaxMove(), this.MoveToTargetLocation(i)
        }
        PositionAdjustAirPassage(t, i) {
            this.CurrentSplineMoveParamsInternal.NeedLimitSoarTransform && this.rJo?.MoveState ===
                CharacterUnifiedStateTypes_1.ECharMoveState.Soar && !this.SplineDirection.Equals(Vector_1.Vector
                    .ZeroVectorProxy) && (this.TargetLocation.DeepCopy(this.ActorComp.ActorLocationProxy), this
                    .CheckAndLimitOnlyForwardMove(), this.TargetLocation.Subtraction(this.SplineLocation, this
                        .OffsetVector), this.UpdateCrossSectionParamsAirPassage(), this
                    .RotationAndVelocityAdjustAirPassage(), this.LimitCircleAxisMove(), this.MoveToTargetLocation(i)
                    )
        }
        RotationAndVelocityAdjustAirPassage() {
            var t = this.CurrentSplineMoveParamsInternal,
                i = this.CurrentSplineMoveParamsInternal.EdgeLimitCurve,
                s = this.CurMaxWidth ? i.GetCurrentValue(Math.abs(this.LocalOffset.Y) / this.CurMaxWidth) : 1,
                i = this.CurMaxHeight ? i.GetCurrentValue(Math.abs(this.LocalOffset.Z) / this.CurMaxHeight) : 1;
            let h = -t.InputLimitAngle,
                e = t.InputLimitAngle,
                a = -t.InputLimitAngle,
                r = t.InputLimitAngle;
            this.LocalOffset.Y < 0 ? h *= 1 - s : e *= 1 - s, this.TmpVector1.DeepCopy(this.ActorComp
                .ActorForwardProxy), GravityUtils_1.GravityUtils.GetBaseQuatInGravityForActor(this.ActorComp,
                this.TmpQuat), this.TmpQuat.Inverse(this.TmpQuat1), this.TmpQuat1.RotateVector(this.ActorComp
                .ActorForwardProxy, this.TmpVector1);
            var t = this.TmpVector1.HeadingAngle() * MathUtils_1.MathUtils.RadToDeg,
                o = (this.TmpQuat1.RotateVector(this.SplineDirection, this.TmpVector1), this.TmpVector1
                    .HeadingAngle() * MathUtils_1.MathUtils.RadToDeg),
                n = o + h,
                _ = o + e,
                t = (this.InAngleRange(t, n, _) || (n = this.ClampAngle(t, n, _), _ = this.LerpAngle(t, n, s), _ =
                        MathUtils_1.MathUtils.WrapAngle(_ - t), this.TmpRotator.Set(0, _, 0), this.ActorComp
                        ?.AddActorLocalRotation(this.TmpRotator.ToUeRotator(), "轨道模式修正", !0), this.TmpQuat1
                        .RotateVector(this.isn.ActorVelocityProxy, this.TmpVector1), this.TmpRotator.Quaternion()
                        .RotateVector(this.TmpVector1, this.TmpVector), this.TmpQuat.RotateVector(this.TmpVector,
                            this.TmpVector1), this.ActorComp?.MoveComp?.SetForceSpeed(this.TmpVector1), this
                        .DebugMode && (this.TmpQuat1.RotateVector(this.ActorComp.ActorForwardProxy, this
                            .TmpVector1), l = this.TmpVector1.HeadingAngle() * MathUtils_1.MathUtils.RadToDeg, Log_1
                            .Log.CheckDebug()) && Log_1.Log.Debug("Test", 50, "[CharSplineMoveComp] 修改Yaw", ["cur",
                            t
                        ], ["target", n], ["Spline", o], ["add", _], ["after", l], ["min", h], ["max", e], [
                            "rate", s
                        ])), this.LocalOffset.Z < 0 ? a *= 1 - i : r *= 1 - i, this.isn.ActorVelocityProxy
                    .GetSafeNormal(this.TmpVector1), GravityUtils_1.GravityUtils.GetZnInGravityForActor(this
                        .ActorComp, this.TmpVector1)),
                n = Math.asin(MathUtils_1.MathUtils.Clamp(t, -1, 1)) * MathUtils_1.MathUtils.RadToDeg,
                o = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.ActorComp, this.SplineDirection),
                _ = Math.asin(MathUtils_1.MathUtils.Clamp(o, -1, 1)) * MathUtils_1.MathUtils.RadToDeg,
                l = _ + a,
                s = _ + r;
            this.InAngleRange(n, l, s) || (t = this.ClampAngle(n, l, s), o = this.LerpAngle(n, t, i), l =
                MathUtils_1.MathUtils.WrapAngle(o - n), s = this.isn.ActorVelocityProxy.Size(), this.TmpRotator
                .Set(o, 0, 0), this.ActorComp.ActorQuatProxy.Multiply(this.TmpRotator.Quaternion(), this
                    .TmpQuat1), this.TmpQuat1.GetForwardVector(this.TmpVector1), this.TmpVector1.MultiplyEqual(
                    s), this.ActorComp.MoveComp.SetForceSpeed(this.TmpVector1), this.DebugMode && Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Test", 50, "[CharSplineMoveComp] 修改Pitch", ["cur", n], [
                    "target", t
                ], ["Spline", _], ["add", l], ["after", this.TmpQuat1.Rotator()
                    .Pitch
                ], ["min", a], ["max", r], ["rate", i]))
        }
        UpdateCrossSectionParamsAirPassage() {
            MathUtils_1.MathUtils.LookRotationUpFirst(this.SplineDirection, this.ActorComp.MoveComp.GravityUp, this
                .LocalQuat), this.LocalQuat.GetForwardVector(this.TmpVector), this.TmpVector.Multiply(this
                .OffsetVector.DotProduct(this.TmpVector), this.TmpVector1), this.OffsetVector.SubtractionEqual(
                this.TmpVector1), this.LocalQuat.Inverse(this.TmpQuat1), this.TmpQuat1.RotateVector(this
                .OffsetVector, this.LocalOffset);
            var t, i, s = this.CurrentSplineMoveParamsInternal,
                h = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.ActorComp, this.SplineDirection);
            Math.abs(h) > COSINE_45 ? (this.CurShortLen = 0, this.CurLongLen = 0, this.CurMaxWidth = 0, this
                .CurMaxHeight = 0) : (this.CurShortLen = s.MaxOffsetDist, this.CurLongLen = this.CurShortLen /
                Math.sqrt(1 - h * h), s = this.LocalOffset.Y, h = this.LocalOffset.Z, t = this.CurShortLen, s =
                (i = this.CurLongLen) * i - i * i * s * s / (t * t), this.CurMaxWidth = (h = t * t - t * t * h *
                    h / (i * i)) <= 0 ? 0 : Math.sqrt(h), this.CurMaxHeight = s <= 0 ? 0 : Math.sqrt(s), this
                .DebugMode && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 50,
                    "[CharSplineMoveComp] 椭圆参数", ["a", t], ["b", i], ["MaxX", this.CurMaxWidth], ["MaxY",
                        this.CurMaxHeight
                    ]), this.DrawDebugInfo()))
        }
        LimitCircleAxisMove() {
            var t, i;
            this.IsInEllipseRange(this.LocalOffset.Y, this.LocalOffset.Z, this.CurShortLen, this.CurLongLen) || (
                Math.abs(this.LocalOffset.Y) < 1 ? (t = Math.abs(this.LocalOffset.Z), i = (t = Math.sign(this
                        .LocalOffset.Z) * Math.max(this.CurLongLen, t)) - this.LocalOffset.Z, GravityUtils_1
                    .GravityUtils.SetZnInGravityForActor(this.ActorComp, this.OffsetVector, t), GravityUtils_1
                    .GravityUtils.AddZnInGravityForActor(this.ActorComp, this.TargetLocation, i)) : (t = this
                    .LocalOffset.Z / this.LocalOffset.Y, i = 1 / (1 / ((i = this.CurShortLen) * i) + t * t / ((
                        i = this.CurLongLen) * i)), i = Math.sign(this.LocalOffset.Y) * Math.sqrt(i), this
                    .LocalOffset.Set(0, i, t * i), this.LocalQuat.RotateVector(this.LocalOffset, this
                    .TmpVector), this.TmpVector.Subtraction(this.OffsetVector, this.TmpVector1), this
                    .OffsetVector.DeepCopy(this.TmpVector), this.TargetLocation.AdditionEqual(this.TmpVector1)))
        }
        DrawDebugInfo() {
            UE.KismetSystemLibrary.DrawDebugArrow(this.ActorComp?.Owner, this.SplineLocation.ToUeVectorOld(), this
                    .TargetLocation.ToUeVectorOld(), 10, new UE.LinearColor(0, 0, 1, 1), 1, 5), this.LocalQuat
                .GetRightVector(this.TmpVector), this.TmpVector.MultiplyEqual(this.CurShortLen), this.TmpVector
                .AdditionEqual(this.SplineLocation), UE.KismetSystemLibrary.DrawDebugArrow(this.ActorComp?.Owner,
                    this.SplineLocation.ToUeVectorOld(), this.TmpVector.ToUeVectorOld(), 10, new UE.LinearColor(1,
                        0, 0, 1), 1, 5), this.LocalQuat.GetUpVector(this.TmpVector), this.TmpVector.MultiplyEqual(
                    this.CurLongLen), this.TmpVector.AdditionEqual(this.SplineLocation), UE.KismetSystemLibrary
                .DrawDebugArrow(this.ActorComp?.Owner, this.SplineLocation.ToUeVectorOld(), this.TmpVector
                    .ToUeVectorOld(), 10, new UE.LinearColor(0, 1, 0, 1), 1, 5)
        }
        IsInEllipseRange(t, i, s, h) {
            return !MathUtils_1.MathUtils.IsNearlyZero(s) && !MathUtils_1.MathUtils.IsNearlyZero(h) && t * t / (s *
                s) + i * i / (h * h) <= 1
        }
        PositionAdjustCommon(t, i) {
            this.TargetLocation.DeepCopy(this.ActorComp.ActorLocationProxy), !this.CheckAndLimitOnlyForwardMove() &&
                this.LastSplineDirection.Normalize() && this.k_c(), this.LimitMaxMove(), this.MoveToTargetLocation(
                    i)
        }
        MoveToTargetLocation(t) {
            Vector_1.Vector.DistSquared(this.ActorComp.ActorLocationProxy, this.TargetLocation) <= MathUtils_1
                .MathUtils.SmallNumber || (this.Gce ? (this.TargetLocation.Subtraction(this.ActorComp
                        .ActorLocationProxy, this.OffsetVector), this.Gce.MoveCharacter(this.OffsetVector, t)) :
                    this.ActorComp.SetActorLocation(this.TargetLocation.ToUeVector(), "样条移动", !1))
        }
        k_c() {
            this.isn && (this.TmpVector.DeepCopy(this.isn.ActorVelocityProxy), Quat_1.Quat.FindBetween(this
                .LastSplineDirection, this.SplineDirection, this.TmpQuat), this.TmpQuat.RotateVector(this
                .TmpVector, this.TmpVector), this.isn.SetActorVelocity(this.TmpVector))
        }
        q_c() {
            var t;
            "RacingTrack" === this.CurrentSplineMoveParamsInternal.Type && this.LastSplineDirection.Normalize() && (
                this.TargetLocation.Subtraction(this.LastSplineLocation, this.OffsetVector), this.OffsetVector
                .Z = 0, this.LastSplineDirection.Multiply(this.OffsetVector.DotProduct(this
                    .LastSplineDirection), this.TmpVector), this.OffsetVector.SubtractionEqual(this.TmpVector),
                this.TmpQuat.RotateVector(this.OffsetVector, this.TmpVector), t = this.TargetLocation.Z, this
                .SplineLocation.Addition(this.TmpVector, this.TargetLocation), this.TargetLocation.Z = t)
        }
        gsn(s) {
            if (this.isn && "RacingTrack" === this.CurrentSplineMoveParamsInternal.Type) {
                var h = this.isn.InputDirectProxy;
                this.TmpVector.X = -this.SplineDirection.Y, this.TmpVector.Y = this.SplineDirection.X, this
                    .TmpVector.Z = 0;
                let t = this.TmpVector.DotProduct(h);
                t < -this.CurrentSplineMoveParamsInternal.InputLimitSin ? t = -this.CurrentSplineMoveParamsInternal
                    .InputLimitSin : t > this.CurrentSplineMoveParamsInternal.InputLimitSin && (t = this
                        .CurrentSplineMoveParamsInternal.InputLimitSin);
                var h = this.Gce.CharacterMovement.MaxWalkSpeed * t,
                    e = this.Gce.CharacterMovement.MaxAcceleration,
                    a = h - this.LastRightSpeed,
                    e = e * s;
                let i = 0;
                Math.abs(a) > e ? (i = a * this.LastRightSpeed < 0 ? this.LastRightSpeed * Math.pow(DAMPING, s *
                        STANDARD_FPS) : this.LastRightSpeed, i += Math.sign(a) * e) : i = h, this.TmpVector
                    .MultiplyEqual((this.LastRightSpeed + i) / 2 * s), this.TargetLocation.AdditionEqual(this
                        .TmpVector), this.LastRightSpeed = i
            }
        }
        InputAdjust() {
            this.isn && "AirPassage" !== this.CurrentSplineMoveType && (this.rJo?.PositionState ===
                CharacterUnifiedStateTypes_1.ECharPositionState.Climb ? this.O_c() : this.G_c(this.isn
                    .InputDirectProxy))
        }
        O_c() {
            var t, i = this.isn.InputDirectProxy;
            this.CurrentSplineMoveParams?.IsAdaptiveClimbInput ? (this.TmpVector.Z = i.X, this.TmpVector.Y = i.Y,
                this.TmpVector.X = 0, ModelManager_1.ModelManager.CameraModel.MainModel.CameraRotator
                .Quaternion(this.TmpQuat), this.TmpQuat.RotateVector(this.TmpVector, this.TmpVector), this
                .ActorComp.ActorQuatProxy.UnRotateVector(this.TmpVector, this.TmpVector), MathUtils_1.MathUtils
                .IsNearlyZero(this.TmpVector.Y) && MathUtils_1.MathUtils.IsNearlyZero(this.TmpVector.Z) ? this
                .isn.SetInputDirect(this.TmpVector) : -30 < (t = Math.atan2(this.TmpVector.X, this.TmpVector
                    .Z) * MathUtils_1.MathUtils.RadToDeg) && t < 150 ? this.isn.SetInputDirect(Vector_1.Vector
                    .ForwardVectorProxy) : this.isn.SetInputDirect(Vector_1.Vector.BackwardVectorProxy)) : (
                ModelManager_1.ModelManager.CameraModel.MainModel.CameraRotator.Quaternion(this.TmpQuat), this
                .TmpQuat.RotateVector(i, this.TmpVector), this.isn.SetInputDirect(this.TmpVector), this.G_c(i),
                this.ActorComp.ActorQuatProxy.Inverse(this.TmpQuat), this.TmpQuat.RotateVector(i, this
                    .TmpVector), this.TmpVector.Z = 0, this.isn.SetInputDirect(this.TmpVector))
        }
        G_c(t) {
            switch (this.CurrentSplineMoveParamsInternal.Type) {
                case "RacingTrack":
                    this.F_c(t);
                    break;
                case "PathLine":
                    this.N_c(t);
                    break;
                case "SlideTrack":
                    this.V_c(t)
            }
        }
        V_c(t) {
            var i = this.CurrentSplineMoveParamsInternal,
                s = (this.SplineQuat.Inverse(this.TmpQuat), this.ActorComp.ActorLocationProxy.Subtraction(this
                        .SplineLocation, this.TmpVector), this.TmpQuat.RotateVector(this.TmpVector, this.TmpVector),
                    i.EdgeLimitCurve.GetCurrentValue(Math.abs(this.TmpVector.Y) / i.MaxOffsetDist));
            let h = -i.InputLimitAngle,
                e = i.InputLimitAngle;
            this.TmpVector.Y < 0 ? h *= 1 - s : e *= 1 - s, this.MinTurnAngle = h, this.MaxTurnAngle = e, t
                .IsNearlyZero() ? this.SplineQuat.RotateVector(Vector_1.Vector.ForwardVectorProxy, this.TmpVector) :
                (ModelManager_1.ModelManager.CameraModel.MainModel.CameraRotator.Quaternion(this.TmpQuat), this
                    .TmpQuat.RotateVector(Vector_1.Vector.ForwardVectorProxy, this.TmpVector), GravityUtils_1
                    .GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp, this.TmpVector), this.TmpVector
                    .IsNearlyZero() && this.TmpQuat.RotateVector(Vector_1.Vector.UpVectorProxy, this.TmpVector),
                    this.ActorComp.ActorGravityDirectProxy.UnaryNegation(this.TmpVector1), MathUtils_1.MathUtils
                    .LookRotationUpFirst(this.TmpVector, this.TmpVector1, this.TmpQuat), this.TmpQuat.Inverse(this
                        .TmpQuat), this.TmpQuat.RotateVector(t, this.TmpVector), i = this.TmpVector.HeadingAngle() *
                    MathUtils_1.MathUtils.RadToDeg, s = MathUtils_1.MathUtils.Clamp(i, h, e) * MathUtils_1.MathUtils
                    .DegToRad, this.TmpVector.Set(Math.cos(s), Math.sin(s), 0), this.SplineQuat.RotateVector(this
                        .TmpVector, this.TmpVector)), this.isn.SetInputDirect(this.TmpVector), this.isn
                .SetInputFacing(this.TmpVector, !0)
        }
        N_c(i) {
            var s = this.CurrentSplineMoveParamsInternal;
            if (!i.IsNearlyZero()) {
                var h = i.DotProduct(this.SplineDirection);
                let t = 0;
                if (s.OnlyForward) {
                    if (i.DotProduct(this.SplineDirection) < MAX_INPUT_COS) return this.isn.ClearInput(!0),
                        void this.tEu(s);
                    t = 1
                } else {
                    if (Math.abs(h) < MAX_INPUT_COS) return this.isn.ClearInput(!0), void this.tEu(s);
                    t = Math.sign(h)
                }
                this.SplineDirection.Multiply(t * FORECAST_DIST, this.TmpVector), this.TmpVector.AdditionEqual(this
                        .SplineLocation), this.TmpVector.SubtractionEqual(this.TargetLocation), this.TmpVector.Z =
                    0, this.TmpVector.Normalize(), this.isn.SetInputDirect(this.TmpVector), this.isn.SetInputFacing(
                        this.TmpVector, !0)
            }
            this.tEu(s)
        }
        tEu(t) {
            switch (t.AdjustFacingType) {
                case 0:
                    Math.abs(this.SplineDirection.DotProduct(this.Gce.GravityUp)) < 1 - MathUtils_1.MathUtils
                        .KindaSmallNumber && (MathUtils_1.MathUtils.LookRotationUpFirst(this.SplineDirection, this
                                .Gce.GravityUp, this.TmpQuat), this.TmpVector1.Set(Math.cos(MathUtils_1.MathUtils
                                .DegToRad * t.AdjustFacingLimit), Math.sin(MathUtils_1.MathUtils.DegToRad * t
                                .AdjustFacingLimit), 0), this.TmpQuat.RotateVector(this.TmpVector1, this.TmpVector),
                            this.isn.SetInputFacing(this.TmpVector, !0));
                    break;
                case 1:
                    this.TmpVector.Set(Math.cos(MathUtils_1.MathUtils.DegToRad * t.AdjustFacingLimit), Math.sin(
                        MathUtils_1.MathUtils.DegToRad * t.AdjustFacingLimit), 0), this.isn.SetInputFacing(this
                        .TmpVector, !0)
            }
        }
        F_c(t) {
            var i = this.CurrentSplineMoveParamsInternal;
            this.isn.SetInputFacing(this.SplineDirection, !0), t.IsNearlyZero() || (t = this.SplineDirection
                .DotProduct(t), i.OnlyForward) || t > (this.LastForward ? -FORWARD_BACKWARD_THRESHOLD :
                FORWARD_BACKWARD_THRESHOLD) ? (this.LastForward = !0, this.isn.SetInputDirect(this
                .SplineDirection)) : (this.LastForward = !1, this.SplineDirection.UnaryNegation(this.TmpVector),
                this.isn.SetInputDirect(this.TmpVector))
        }
        NormalizeAngle(t) {
            let i = t % 360;
            return i < 0 && (i += 360), i
        }
        InAngleRange(t, i, s) {
            s = this.NormalizeAngle(s - i);
            return this.NormalizeAngle(t - i) < s
        }
        ClampAngle(t, i, s) {
            return this.InAngleRange(t, i, s) ? MathUtils_1.MathUtils.WrapAngle(t) : Math.abs(MathUtils_1.MathUtils
                    .WrapAngle(t - i)) < Math.abs(MathUtils_1.MathUtils.WrapAngle(t - s)) ? MathUtils_1.MathUtils
                .WrapAngle(i) : MathUtils_1.MathUtils.WrapAngle(s)
        }
        LerpAngle(t, i, s) {
            return MathUtils_1.MathUtils.WrapAngle(t + MathUtils_1.MathUtils.WrapAngle(i - t) * s)
        }
        StartSplineMoveInternal(t) {
            var i = t.Id;
            this.DisableKey && (this.Enable(this.DisableKey, "SplineMoveComponent.StartSplineMoveInternal"), this
                    .DisableKey = void 0, this.OnSplineMoveEnable(i, t)), this.AddSplineMoveParams(i, t), this
                .SelectNextSplineMove(), this.LastRightSpeed = 0, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Movement", 6, "StartSplineMove", ["Spline Id", i], ["Actor", this.ActorComp.Owner.GetName()], [
                        "StackCount", this.SplineStack.length
                    ])
        }
        IsPlannerMove() {
            return "AirPassage" !== this.CurrentSplineMoveType
        }
        ApplySplineMoveDaConfig(t) {
            "PathLine" === t.Type && this.nIm(!0, t)
        }
        ResetSplineMoveDaConfig() {
            this.nIm(!1)
        }
        nIm(i, s = void 0) {
            if (i) {
                let t = void 0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "CharacterSplineMove.UseDaConfig1", [
                        "ConfigDaPath", s?.ConfigDaPath
                    ]), t = (t = s?.ConfigDaPath ? ResourceSystem_1.ResourceSystem.Load(s.ConfigDaPath, UE
                        .BP_SplineMoveConfig_C) : t) || CharacterSplineMoveComponent_1.SplineMoveConfig, this.Gce
                    ?.SetTurnRate(t.TurnRate), this.Gce?.SetAirControl(t.AirControl), this.Gce
                    ?.SetOverrideMaxFallingSpeed(t.MaxFlySpeed), this.TagComp?.AddTag(-451106150), this.osn
                    ?.SetBaseValue(Protocol_1.Aki.Protocol.Vks.jIm, CharacterAttributeTypes_1.PER_TEN_THOUSAND * t
                        .JumpHeightRate);
                i = this.oRe?.MainAnimInstance;
                UE.KuroStaticLibrary.IsObjectClassByName(i, CharacterNameDefines_1.CharacterNameDefines
                    .ABP_BASEROLE) && i.设置跳跃速率(t.JumpTimeScale)
            } else {
                this.Gce?.ResetTurnRate(), this.Gce?.ResetAirControl(), this.Gce?.ResetOverrideMaxFallingSpeed(),
                    this.TagComp?.RemoveTag(-451106150), this.osn?.SetBaseValue(Protocol_1.Aki.Protocol.Vks.jIm,
                        CharacterAttributeTypes_1.PER_TEN_THOUSAND);
                s = this.oRe?.MainAnimInstance;
                UE.KuroStaticLibrary.IsObjectClassByName(s, CharacterNameDefines_1.CharacterNameDefines
                    .ABP_BASEROLE) && s.设置跳跃速率(1)
            }
        }
        OnSplineMoveEnable(t, i) {
            super.OnSplineMoveEnable(t, i), this.ApplySplineMoveDaConfig(i)
        }
        OnSplineMoveDisable() {
            super.OnSplineMoveDisable(), this.ResetSplineMoveDaConfig()
        }
        OnSelectNextSplineMoveEnd() {
            this.InheritThisFrame || (this.isn?.ClearInput(), this.Wzl()), this.Entity.GetComponent(104)
                ?.SetDisableStopAnim(this.CurrentSplineMoveParams?.IsDisableStopAnim ?? !1), this.Entity
                .GetComponent(38)
                ?.SetIsAllowEarlyExitClimb(this.CurrentSplineMoveParams?.IsAllowEarlyExitClimb ?? !1), super
                .OnSelectNextSplineMoveEnd()
        }
        Wzl() {
            this.CurrentSplineMoveParamsInternal && (this.MinTurnAngle = -this.CurrentSplineMoveParamsInternal
                .InputLimitAngle, this.MaxTurnAngle = this.CurrentSplineMoveParamsInternal.InputLimitAngle)
        }
    };
CharacterSplineMoveComponent.DaPath = "/Game/Aki/Data/Fight/DA_SplineMoveConfig.DA_SplineMoveConfig",
    CharacterSplineMoveComponent.msn = void 0, CharacterSplineMoveComponent = CharacterSplineMoveComponent_1 =
    __decorate([(0, RegisterComponent_1.RegisterComponent)(121)], CharacterSplineMoveComponent), exports
    .CharacterSplineMoveComponent = CharacterSplineMoveComponent;
//# sourceMappingURL=CharacterSplineMoveComponent.js.map
