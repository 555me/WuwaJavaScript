"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.AiControllerLibrary = exports.CylinderRangeEntityInfo = exports.BoxRangeEntityInfo = exports
    .SphereRangeEntityInfo = exports.RangeEntityInfo = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    GravityUtils_1 = require("../../Utils/GravityUtils"),
    PI = 3.1416,
    MIN_NAVIGATION_FINAL_DIST_SQUARD = 1e4,
    MIN_NAVIGATION_FINAL_HEIGHt = 200,
    DEFAULT_NAVIGATION_BLOCK_LENGTH = 100,
    defaultBlockHalfExtent = new UE.VectorDouble(1, 1, 500);
class RangeEntityInfo {
    constructor(t, n) {
        this.Transform = Transform_1.Transform.Create(), this.Shape = "Box", this.NoRotation = !0, this.Shape = t
            .Type, this.Transform.SetScale3D(Vector_1.Vector.OneVectorProxy), n && (t = RangeEntityInfo.TmpVector1,
                RangeEntityInfo.FromVectorInfo(n.Pos, t), this.Transform.SetLocation(t), RangeEntityInfo
                .FromVectorInfo(n.Rot, t), RangeEntityInfo.TmpRotator.Set(t.X, t.Y, t.Z), this.Transform
                .SetRotation(RangeEntityInfo.TmpRotator.Quaternion()), RangeEntityInfo.TmpRotator.Equals(Rotator_1
                    .Rotator.ZeroRotatorProxy) || (this.NoRotation = !1))
    }
    static FromVectorInfo(t, n) {
        n.X = t?.X ?? 0, n.Y = t?.Y ?? 0, n.Z = t?.Z ?? 0
    }
    InverseTransformNoScale(t, n) {
        t.Subtraction(this.Transform.GetLocation(), n), this.NoRotation || (this.Transform.GetRotation()
            .Inverse(RangeEntityInfo.TmpQuat), RangeEntityInfo.TmpQuat.RotateVector(n, n))
    }
    IsInRange(t) {
        return !0
    }
}(exports.RangeEntityInfo = RangeEntityInfo)
.TmpVector1 = Vector_1.Vector.Create(), RangeEntityInfo.TmpVector2 = Vector_1.Vector.Create(), RangeEntityInfo
    .TmpVector3 = Vector_1.Vector.Create(), RangeEntityInfo.TmpRotator = Rotator_1.Rotator.Create(), RangeEntityInfo
    .TmpQuat = Quat_1.Quat.Create();
class SphereRangeEntityInfo extends RangeEntityInfo {
    constructor(t, n) {
        super(t, n), this.Radius = 0, this.Radius = t.Radius;
        var n = RangeEntityInfo.TmpVector1,
            i = RangeEntityInfo.TmpVector2;
        RangeEntityInfo.FromVectorInfo(t.Center, n), this.Transform.GetLocation()
            .Addition(n, i), this.Transform.SetLocation(i), this.NoRotation = !0
    }
    IsInRange(t) {
        return this.InverseTransformNoScale(t, RangeEntityInfo.TmpVector3), RangeEntityInfo.TmpVector3.Size() - this
            .Radius <= 0
    }
}
exports.SphereRangeEntityInfo = SphereRangeEntityInfo;
class BoxRangeEntityInfo extends RangeEntityInfo {
    constructor(t, n) {
        super(t, n), this.Bounds = Vector_1.Vector.Create(), this.Bounds.Set(t.Size.X ?? 0, t.Size.Y ?? 0, t.Size
            .Z ?? 0);
        var n = RangeEntityInfo.TmpVector1,
            i = RangeEntityInfo.TmpVector2;
        RangeEntityInfo.FromVectorInfo(t.Center, n), this.Transform.GetLocation()
            .Addition(n, i), this.Transform.SetLocation(i), RangeEntityInfo.FromVectorInfo(t.Rotator, n),
            RangeEntityInfo.TmpRotator.Set(n.X, n.Y, n.Z), RangeEntityInfo.TmpRotator.AdditionEqual(this.Transform
                .GetRotation()
                .Rotator()), this.Transform.SetRotation(RangeEntityInfo.TmpRotator.Quaternion()), RangeEntityInfo
            .TmpRotator.Equals(Rotator_1.Rotator.ZeroRotatorProxy) || (this.NoRotation = !1)
    }
    IsInRange(t) {
        return this.InverseTransformNoScale(t, RangeEntityInfo.TmpVector3), RangeEntityInfo.TmpVector3.GetAbs(
                RangeEntityInfo.TmpVector1), RangeEntityInfo.TmpVector1.SubtractionEqual(this.Bounds),
            RangeEntityInfo.TmpVector2.X = Math.max(RangeEntityInfo.TmpVector1.X, 0), RangeEntityInfo.TmpVector2.Y =
            Math.max(RangeEntityInfo.TmpVector1.Y, 0), RangeEntityInfo.TmpVector2.Z = Math.max(RangeEntityInfo
                .TmpVector1.Z, 0), RangeEntityInfo.TmpVector2.Size() + Math.min(0, RangeEntityInfo.TmpVector1
                .GetMax()) <= 0
    }
}
exports.BoxRangeEntityInfo = BoxRangeEntityInfo;
class CylinderRangeEntityInfo extends RangeEntityInfo {
    constructor(t, n) {
        super(t, n), this.Radius = 0, this.HalfHeight = 0, this.Radius = t.Radius, this.HalfHeight = t.Height / 2;
        var n = RangeEntityInfo.TmpVector1,
            i = RangeEntityInfo.TmpVector2;
        RangeEntityInfo.FromVectorInfo(t.Center, n), this.Transform.GetLocation()
            .Addition(n, i), this.Transform.SetLocation(i), this.NoRotation = !0
    }
    IsInRange(t) {
        return this.InverseTransformNoScale(t, RangeEntityInfo.TmpVector3), RangeEntityInfo.TmpVector1.X =
            RangeEntityInfo.TmpVector3.Size2D() - this.Radius, RangeEntityInfo.TmpVector1.Y = Math.abs(
                RangeEntityInfo.TmpVector3.Z) - this.HalfHeight, RangeEntityInfo.TmpVector1.Z = 0, RangeEntityInfo
            .TmpVector2.X = Math.max(RangeEntityInfo.TmpVector1.X, 0), RangeEntityInfo.TmpVector2.Y = Math.max(
                RangeEntityInfo.TmpVector1.Y, 0), RangeEntityInfo.TmpVector2.Z = 0, Math.min(RangeEntityInfo
                .TmpVector1.GetMax(), 0) + RangeEntityInfo.TmpVector2.Size() <= 0
    }
}
exports.CylinderRangeEntityInfo = CylinderRangeEntityInfo;
class AiControllerLibrary {
    static NavigationFindPath(t, n, i, e = void 0, r, a) {
        if (t.AiController?.CharActorComp?.MoveComp && !t.AiController.CharActorComp.MoveComp.IsStandardGravity)
            e && (e.push(Vector_1.Vector.Create(n)), e.push(Vector_1.Vector.Create(i)));
        else {
            if (!UE.NavigationSystemV1.D_K2_ProjectPointToNavigation(t, n, void 0, void 0, void 0,
                    defaultBlockHalfExtent, -1)) return e && (e.push(Vector_1.Vector.Create(n)), e.push(Vector_1
                .Vector.Create(i))), !a;
            var o = UE.NavigationSystemV1.D_FindPathToLocationSynchronously(t, n, i);
            if (!o) return !1;
            var s = o.PathPoints.Num();
            if (s < 2) return !1;
            a = o.PathPoints.Get(s - 1);
            if (UE.VectorDouble.DistSquared2D(i, new UE.VectorDouble(a)) > MIN_NAVIGATION_FINAL_DIST_SQUARD || !r &&
                Math.abs(a.Z - i.Z) > MIN_NAVIGATION_FINAL_HEIGHt) return !1;
            if (e)
                for (let t = e.length = 0; t < s; ++t) {
                    var h = o.PathPoints.Get(t);
                    e.push(Vector_1.Vector.Create(h))
                }
        }
        return !0
    }
    static GetPathLength(t, n) {
        if (0 === n.length) return 0;
        let i = 0;
        this.cz.FromUeVector(t), i += Vector_1.Vector.Dist(this.cz, n[0]);
        for (let t = 1; t < n.length; ++t) i += Vector_1.Vector.Dist(n[t - 1], n[t]);
        return i
    }
    static NavigationBlock(t, n, i, e = !0) {
        if (t.AiController?.CharActorComp?.MoveComp && !t.AiController.CharActorComp.MoveComp.IsStandardGravity)
            return !1;
        n = n.ToUeVector();
        if (e && !UE.NavigationSystemV1.D_K2_ProjectPointToNavigation(t, n, void 0, void 0, void 0,
                defaultBlockHalfExtent, -1)) return !1;
        return !UE.NavigationSystemV1.D_IsStraightReachable(t, n, i.ToUeVector(), void 0, void 0,
            defaultBlockHalfExtent)
    }
    static NavigationBlockDirection(t, n, i, e = DEFAULT_NAVIGATION_BLOCK_LENGTH, r = !0) {
        var a = t.Character.CharacterMovement.MovementMode;
        return 1 !== a && 2 !== a || (i.Multiply(e, this.cz), this.cz.AdditionEqual(n), this.NavigationBlock(t, n,
            this.cz, r))
    }
    static NavigationBlockDirectionE(t, n, i, e, r = DEFAULT_NAVIGATION_BLOCK_LENGTH, a = !0) {
        return this.GetDirectionVector(t, i, e, this.fz), this.NavigationBlockDirection(t, n, this.fz, r, a)
    }
    static GetDirectionVector(t, n, i, e) {
        e.DeepCopy(n);
        var r = t;
        if (r.AiController?.CharActorComp?.MoveComp && !r.AiController.CharActorComp.MoveComp.IsStandardGravity)
            switch (i) {
                case 0:
                    break;
                case 1:
                    e.UnaryNegation(e);
                    break;
                case 2:
                    Vector_1.Vector.CrossProduct(r.AiController.CharActorComp.MoveComp.GravityUp, n, this.cz), this
                        .cz.Normalize(), e.DeepCopy(this.cz);
                    break;
                case 3:
                    Vector_1.Vector.CrossProduct(n, r.AiController.CharActorComp.MoveComp.GravityUp, this.cz), this
                        .cz.Normalize(), e.DeepCopy(this.cz)
            } else switch (i) {
                case 0:
                    break;
                case 1:
                    e.UnaryNegation(e);
                    break;
                case 2:
                    e.Set(-e.Y, e.X, 0);
                    break;
                case 3:
                    e.Set(e.Y, -e.X, 0)
            }
    }
    static TurnToTarget(t, n, i, e = !1, r = 0) {
        n.Subtraction(t.ActorLocationProxy, this.cz), t.SetInputFacing(this.cz, !e), 0 < r ? (n = GravityUtils_1
                .GravityUtils.GetAngleOffsetFromCurrentToInputAbs(t) / r, t.SetOverrideTurnSpeed(Math.min(n, i))) :
            t.SetOverrideTurnSpeed(i)
    }
    static TurnToDirect(t, n, i, e = !1, r = 0) {
        this.cz.DeepCopy(n), t.SetInputFacing(this.cz, !e), 0 < r ? (n = GravityUtils_1.GravityUtils
                .GetAngleOffsetFromCurrentToInputAbs(t) / r, t.SetOverrideTurnSpeed(Math.min(n, i))) : t
            .SetOverrideTurnSpeed(i)
    }
    static ClearInput(t) {
        t && (t = t.AiController.CharActorComp)
            ?.Valid && t.ClearInput()
    }
    static ClearInputForAiController(t) {
        t && (t = t.CharActorComp)
            ?.Valid && t.ClearInput()
    }
    static AllyOnPath(t, n, i, e) {
        var r = t.CharActorComp,
            a = r.ActorLocationProxy,
            o = r.ScaledHalfHeight,
            s = r.ScaledRadius,
            h = (r.MoveComp && !r.MoveComp.IsStandardGravity ? (Vector_1.Vector.CrossProduct(r.MoveComp.GravityUp,
                n, this.cz), this.cz.Normalize()) : this.cz.Set(-n.Y, n.X, 0), this.cz),
            I = this.fz;
        for (const E of t.AiPerception.Allies)
            if (E !== t.CharAiDesignComp.Entity.Id) {
                var f = ControllerHolder_1.ControllerHolder.CharacterController.GetCharacterActorComponentById(E);
                if (f && (f.ActorLocationProxy.Subtraction(a, I), !(GravityUtils_1.GravityUtils
                        .GetZnInGravityForActor(r, I) > o + f.ScaledHalfHeight))) {
                    var f = s + f.ScaledRadius,
                        l = Vector_1.Vector.DotProduct(I, n),
                        c = Vector_1.Vector.DotProduct(I, h);
                    if (Math.abs(l) < f && c < i && -i < c && e === (0 < c ? 2 : 3)) return !0;
                    if (Math.abs(c) < f && l < i && -i < l && e === (0 < l ? 0 : 1)) return !0
                }
            } return !1
    }
    static AllyBlockDirections(t, n, i, e) {
        if (t.AiPerception) {
            e.clear();
            var r = t.CharActorComp,
                a = r.ActorLocationProxy,
                o = r.ScaledHalfHeight,
                s = r.ScaledRadius,
                h = (r.MoveComp && !r.MoveComp.IsStandardGravity ? (Vector_1.Vector.CrossProduct(r.MoveComp
                    .GravityUp, n, this.cz), this.cz.Normalize()) : this.cz.Set(-n.Y, n.X, 0), this.cz),
                I = this.fz;
            for (const E of t.AiPerception.Allies) {
                var f, l, c = ControllerHolder_1.ControllerHolder.CharacterController
                    .GetCharacterActorComponentById(E);
                c && (c.ActorLocationProxy.Subtraction(a, I), GravityUtils_1.GravityUtils.GetZnInGravityForActor(r,
                    I) > o + c.ScaledHalfHeight || (c = s + c.ScaledRadius, f = Vector_1.Vector.DotProduct(
                        I, n), l = Vector_1.Vector.DotProduct(I, h), Math.abs(f) < c && l < i && -i < l && e
                    .add(0 < l ? 2 : 3), Math.abs(l) < c && f < i && -i < f && e.add(0 < f ? 0 : 1)))
            }
        }
    }
    static GetLocationFromEntity(t) {
        var n = t?.GetComponent(1);
        return n ? n.ActorLocationProxy : (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 6, "目标Entity没有坐标属性", [
            "EntityId", t.Id
        ]), Vector_1.Vector.ZeroVectorProxy)
    }
    static InTeamArea(t, n, i = 1) {
        var t = t.CharActorComp.ActorLocationProxy;
        t.Subtraction(n.CachedTargetLocation, this.cz), n.Group.InverseGravityQuat.RotateVector(this.cz, this.cz);
        let e = Math.atan2(this.cz.Y, this.cz.X) * MathUtils_1.MathUtils.RadToDeg - n.CachedControllerYaw - n
            .AngleCenter;
        for (; 180 < e;) e -= 360;
        for (; 180 < -e;) e += 360;
        return !(Math.abs(e) > n.MaxAngleOffset * i) && (t = Vector_1.Vector.DistSquared2D(t, n
                .CachedTargetLocation)) >= MathUtils_1.MathUtils.Square(n.DistanceCenter - n.MaxDistanceOffset *
            i) && t <= MathUtils_1.MathUtils.Square(n.DistanceCenter + n.MaxDistanceOffset * i)
    }
    static InputNearestDirection(t, n, i, e, r, a, o) {
        var s, h;
        o ? (a ? (MathUtils_1.MathUtils.LookRotationForwardFirst(n, t?.MoveComp?.GravityUp ?? Vector_1.Vector
                    .UpVectorProxy, i), i.Inverse(i), i.RotateVector(o, e), s = AiControllerLibrary.tqn(e, t
                    .WanderDirectionType, a), h = t.GetNearestDirection(n, s), 0 !== s && 1 !== s && h
                .UnaryNegation(h), AiControllerLibrary.TurnToDirect(t, h, r)) : AiControllerLibrary
            .TurnToDirect(t, o, r), t.ActorQuatProxy.Inverse(i), i.RotateVector(n, e)) : (t.ActorQuatProxy
            .Inverse(i), i.RotateVector(n, e), s = AiControllerLibrary.tqn(e, t.WanderDirectionType, a), h = !
            a && 2 !== t.WanderDirectionType || 0 === t.WanderDirectionType ? n : t.GetNearestDirection(n, s),
            AiControllerLibrary.TurnToDirect(t, h, r)), t.InputWanderDirection(n, e)
    }
    static tqn(t, n, i) {
        let e = 0;
        return 0 === n && i ? e = Math.abs(t.X) > Math.abs(t.Y) ? t.X < 0 ? 1 : 0 : t.Y < 0 ? 3 : 2 : 1 === n ? e =
            t.X < 0 ? 1 : 0 : 2 === n && (e = t.Y < 0 ? 3 : 2), e
    }
    static GlobalSamplePoint(t, n) {
        switch (t.Shape) {
            case "Box":
                this.RandomPointInBox(t.Bounds, t.Transform, n);
                break;
            case "Sphere":
                var i = t;
                this.RandomPointInSphere(i.Radius, i.Transform.GetLocation(), n);
                break;
            default:
                return !1
        }
        return !0
    }
    static RandomPointInBox(t, n, i) {
        var e, r, a;
        t.GetMin() < 0 || (e = RangeEntityInfo.TmpVector1, r = MathUtils_1.MathUtils.GetRandomRange(-t.X, t.X), a =
            MathUtils_1.MathUtils.GetRandomRange(-t.Y, t.Y), t = MathUtils_1.MathUtils.GetRandomRange(-t.Z, t
            .Z), e.Set(r, a, t), n.TransformPositionNoScale(e, i))
    }
    static RandomPointInSphere(t, n, i) {
        t < 0 || (this.RandomPointInSphereFan(0, t, 0, 2 * PI, 0, PI, i), i.AdditionEqual(n))
    }
    static RandomPointInSphereFan(t, n, i, e, r, a, o) {
        o.Reset(), e < i || n < t || a < r || t < 0 || (t = MathUtils_1.MathUtils.GetRandomRange(t * t * t, n * n *
                n), n = Math.pow(t, 1 / 3), t = MathUtils_1.MathUtils.GetRandomRange(i, e), i = MathUtils_1
            .MathUtils.GetRandomRange(r, a), o.X = n * Math.cos(t), o.Y = n * Math.sin(t) * Math.cos(i), o.Z =
            n * Math.sin(t) * Math.sin(i))
    }
}(exports.AiControllerLibrary = AiControllerLibrary)
.cz = Vector_1.Vector.Create(), AiControllerLibrary.fz = Vector_1.Vector.Create();
//# sourceMappingURL=AiContollerLibrary.js.map
