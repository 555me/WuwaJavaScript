"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiControllerLibrary = exports.CylinderRangeEntityInfo = exports.BoxRangeEntityInfo = exports.SphereRangeEntityInfo = exports.RangeEntityInfo = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
GravityUtils_1 = require("../../Utils/GravityUtils");
PI = 3.1416;
MIN_NAVIGATION_FINAL_DIST_SQUARD = 1e4;
MIN_NAVIGATION_FINAL_HEIGHt = 200;
DEFAULT_NAVIGATION_BLOCK_LENGTH = 100;
defaultBlockHalfExtent = new UE.VectorDouble(1, 1, 500);
BUG_FIX_3_5_PATCH_RLG_MAP_ID = 909;
class RangeEntityInfo
{
    constructor(t, n)
    {
        this.Transform = Transform_1.Transform.Create();
        this.Shape = "Box";
        this.NoRotation = !0;
        this.Shape = t.Type;
        this.Transform.SetScale3D(Vector_1.Vector.OneVectorProxy), n && (t = RangeEntityInfo.TmpVector1, RangeEntityInfo.FromVectorInfo(n.Pos, t); this.Transform.SetLocation(t), RangeEntityInfo.FromVectorInfo(n.Rot, t), RangeEntityInfo.TmpRotator.Set(t.X, t.Y, t.Z); this.Transform.SetRotation(RangeEntityInfo.TmpRotator.Quaternion()), RangeEntityInfo.TmpRotator.Equals(Rotator_1.Rotator.ZeroRotatorProxy) || (this.NoRotation = !1))
    }
    static FromVectorInfo(t, n)
    {
        n.X = t?.X ?? 0;
        n.Y = t?.Y ?? 0;
        n.Z = t?.Z ?? 0
    }
    InverseTransformNoScale(t, n)
    {
        t.Subtraction(this.Transform.GetLocation(), n);
        this.NoRotation || (this.Transform.GetRotation().Inverse(RangeEntityInfo.TmpQuat), RangeEntityInfo.TmpQuat.RotateVector(n, n))
    }
    IsInRange(t)
    {
        return !0
    }
}(exports.RangeEntityInfo = RangeEntityInfo).TmpVector1 = Vector_1.Vector.Create();
RangeEntityInfo.TmpVector2 = Vector_1.Vector.Create();
RangeEntityInfo.TmpVector3 = Vector_1.Vector.Create();
RangeEntityInfo.TmpRotator = Rotator_1.Rotator.Create();
RangeEntityInfo.TmpQuat = Quat_1.Quat.Create();
class SphereRangeEntityInfo extends RangeEntityInfo
{
    constructor(t, n)
    {
        super(t, n);
        this.Radius = 0;
        this.Radius = t.Radius;
        var n = RangeEntityInfo.TmpVector1;
        e = RangeEntityInfo.TmpVector2;
        RangeEntityInfo.FromVectorInfo(t.Center, n);
        this.Transform.GetLocation().Addition(n, e);
        this.Transform.SetLocation(e);
        this.NoRotation = !0
    }
    IsInRange(t)
    {
        return this.InverseTransformNoScale(t, RangeEntityInfo.TmpVector3), RangeEntityInfo.TmpVector3.Size() - this.Radius <= 0
    }
}
exports.SphereRangeEntityInfo = SphereRangeEntityInfo;
class BoxRangeEntityInfo extends RangeEntityInfo
{
    constructor(t, n)
    {
        super(t, n);
        this.Bounds = Vector_1.Vector.Create();
        this.Bounds.Set(t.Size.X ?? 0, t.Size.Y ?? 0, t.Size.Z ?? 0);
        var n = RangeEntityInfo.TmpVector1;
        e = RangeEntityInfo.TmpVector2;
        RangeEntityInfo.FromVectorInfo(t.Center, n);
        this.Transform.GetLocation().Addition(n, e);
        this.Transform.SetLocation(e), RangeEntityInfo.FromVectorInfo(t.Rotator, n), RangeEntityInfo.TmpRotator.Set(n.X, n.Y, n.Z), RangeEntityInfo.TmpRotator.AdditionEqual(this.Transform.GetRotation().Rotator());
        this.Transform.SetRotation(RangeEntityInfo.TmpRotator.Quaternion()), RangeEntityInfo.TmpRotator.Equals(Rotator_1.Rotator.ZeroRotatorProxy) || (this.NoRotation = !1)
    }
    IsInRange(t)
    {
        return this.InverseTransformNoScale(t, RangeEntityInfo.TmpVector3), RangeEntityInfo.TmpVector3.GetAbs(RangeEntityInfo.TmpVector1), RangeEntityInfo.TmpVector1.SubtractionEqual(this.Bounds);
        RangeEntityInfo.TmpVector2.X = Math.max(RangeEntityInfo.TmpVector1.X, 0);
        RangeEntityInfo.TmpVector2.Y = Math.max(RangeEntityInfo.TmpVector1.Y, 0);
        RangeEntityInfo.TmpVector2.Z = Math.max(RangeEntityInfo.TmpVector1.Z, 0), RangeEntityInfo.TmpVector2.Size() + Math.min(0, RangeEntityInfo.TmpVector1.GetMax()) <= 0
    }
}
exports.BoxRangeEntityInfo = BoxRangeEntityInfo;
class CylinderRangeEntityInfo extends RangeEntityInfo
{
    constructor(t, n)
    {
        super(t, n);
        this.Radius = 0;
        this.HalfHeight = 0;
        this.Radius = t.Radius;
        this.HalfHeight = t.Height / 2;
        var n = RangeEntityInfo.TmpVector1;
        e = RangeEntityInfo.TmpVector2;
        RangeEntityInfo.FromVectorInfo(t.Center, n);
        this.Transform.GetLocation().Addition(n, e);
        this.Transform.SetLocation(e);
        this.NoRotation = !0
    }
    IsInRange(t)
    {
        return this.InverseTransformNoScale(t, RangeEntityInfo.TmpVector3);
        RangeEntityInfo.TmpVector1.X = RangeEntityInfo.TmpVector3.Size2D() - this.Radius;
        RangeEntityInfo.TmpVector1.Y = Math.abs(RangeEntityInfo.TmpVector3.Z) - this.HalfHeight;
        RangeEntityInfo.TmpVector1.Z = 0;
        RangeEntityInfo.TmpVector2.X = Math.max(RangeEntityInfo.TmpVector1.X, 0);
        RangeEntityInfo.TmpVector2.Y = Math.max(RangeEntityInfo.TmpVector1.Y, 0);
        RangeEntityInfo.TmpVector2.Z = 0, Math.min(RangeEntityInfo.TmpVector1.GetMax(), 0) + RangeEntityInfo.TmpVector2.Size() <= 0
    }
}
exports.CylinderRangeEntityInfo = CylinderRangeEntityInfo;
class AiControllerLibrary
{
    static Dty(t)
    {
        if (10 === Info_1.Info.PlatformType && ModelManager_1.ModelManager.GameModeModel.MapId === BUG_FIX_3_5_PATCH_RLG_MAP_ID)
        {
            var n = t.GetWorld();
            e = UE.NavigationSystemV1.GetNavigationSystem(t);
            i = e ? e.MainNavData : void 0;
            t = (0, puerts_1.$ref)(UE.NewArray(UE.Actor));
            r = (UE.GameplayStatics.GetAllActorsOfClass(n, UE.RecastNavMesh.StaticClass(), t), (0, puerts_1.$unref)(t));
            for (let t = 0; t < r.Num(); t++)
            {
                var a = r.Get(t);
                if ("RecastNavMesh-Default-Mobile" === a.GetName()) return i || (e.MainNavData = a), a
            }
        }
    }
    static NavigationFindPath(t, n, e; i = void 0, r, a)
    {
        if (t.AiController?.CharActorComp?.MoveComp && !t.AiController.CharActorComp.MoveComp.IsStandardGravity) i && (i.push(Vector_1.Vector.Create(n)), i.push(Vector_1.Vector.Create(e)));
        else
        {
            var o = AiControllerLibrary.Dty(t);
            if (!UE.NavigationSystemV1.D_K2_ProjectPointToNavigation(t, n, void 0, o, void 0, defaultBlockHalfExtent, -1)) return i && (i.push(Vector_1.Vector.Create(n)), i.push(Vector_1.Vector.Create(e))), !a;
            var s = UE.NavigationSystemV1.D_FindPathToLocationSynchronously(t, n, e, o);
            if (!s) return !1;
            var h = s.PathPoints.Num();
            if (h < 2) return !1;
            a = s.PathPoints.Get(h - 1);
            if (UE.VectorDouble.DistSquared2D(e, new UE.VectorDouble(a)) > MIN_NAVIGATION_FINAL_DIST_SQUARD || !r && Math.abs(a.Z - e.Z) > MIN_NAVIGATION_FINAL_HEIGHt) return !1;
            if (i)
                for (let t = i.length = 0; t < h;
                    ++t)
                {
                    var I = s.PathPoints.Get(t);
                    i.push(Vector_1.Vector.Create(I))
                }
        }
        return !0
    }
    static GetPathLength(t, n)
    {
        if (0 === n.length) return 0;
        let e = 0;
        this.cz.FromUeVector(t), e += Vector_1.Vector.Dist(this.cz, n[0]);
        for (let t = 1; t < n.length;
            ++t) e += Vector_1.Vector.Dist(n[t - 1], n[t]);
        return e
    }
    static NavigationBlock(t, n, e; i = !0)
    {
        if (t.AiController?.CharActorComp?.MoveComp && !t.AiController.CharActorComp.MoveComp.IsStandardGravity) return !1;
        var r = AiControllerLibrary.Dty(t);
        n = n.ToUeVector();
        if (i && !UE.NavigationSystemV1.D_K2_ProjectPointToNavigation(t, n, void 0, r, void 0, defaultBlockHalfExtent, -1)) return !1;
        return !UE.NavigationSystemV1.D_IsStraightReachable(t, n, e.ToUeVector(), r, void 0, defaultBlockHalfExtent)
    }
    static NavigationBlockDirection(t, n, e; i = DEFAULT_NAVIGATION_BLOCK_LENGTH; r = !0)
    {
        var a = t.Character.CharacterMovement.MovementMode;
        return 1 !== a && 2 !== a || (e.Multiply(i; this.cz); this.cz.AdditionEqual(n); this.NavigationBlock(t, n; this.cz, r))
    }
    static NavigationBlockDirectionE(t, n, e, i; r = DEFAULT_NAVIGATION_BLOCK_LENGTH; a = !0)
    {
        return this.GetDirectionVector(t, e, i; this.fz);
        this.NavigationBlockDirection(t, n; this.fz, r, a)
    }
    static GetDirectionVector(t, n, e, i)
    {
        i.DeepCopy(n);
        var r = t;
        if (r.AiController?.CharActorComp?.MoveComp && !r.AiController.CharActorComp.MoveComp.IsStandardGravity) switch (e)
        {
            case 0:
                break;
            case 1:
                i.UnaryNegation(i);
                break;
            case 2:
                Vector_1.Vector.CrossProduct(r.AiController.CharActorComp.MoveComp.GravityUp, n; this.cz);
                this.cz.Normalize(), i.DeepCopy(this.cz);
                break;
            case 3:
                Vector_1.Vector.CrossProduct(n, r.AiController.CharActorComp.MoveComp.GravityUp; this.cz);
                this.cz.Normalize(), i.DeepCopy(this.cz)
        }
        else switch (e)
        {
            case 0:
                break;
            case 1:
                i.UnaryNegation(i);
                break;
            case 2:
                i.Set(-i.Y, i.X, 0);
                break;
            case 3:
                i.Set(i.Y, -i.X, 0)
        }
    }
    static TurnToTarget(t, n, e; i = !1; r = 0)
    {
        n.Subtraction(t.ActorLocationProxy; this.cz);
        t.SetInputFacing(this.cz, !i), 0 < r ? (n = GravityUtils_1.GravityUtils.GetAngleOffsetFromCurrentToInputAbs(t) / r; t.SetOverrideTurnSpeed(Math.min(n, e))) : t.SetOverrideTurnSpeed(e)
    }
    static TurnToDirect(t, n, e; i = !1; r = 0)
    {
        this.cz.DeepCopy(n);
        t.SetInputFacing(this.cz, !i), 0 < r ? (n = GravityUtils_1.GravityUtils.GetAngleOffsetFromCurrentToInputAbs(t) / r; t.SetOverrideTurnSpeed(Math.min(n, e))) : t.SetOverrideTurnSpeed(e)
    }
    static ClearInput(t)
    {
        t && (t = t.AiController.CharActorComp)?.Valid && t.ClearInput()
    }
    static ClearInputForAiController(t)
    {
        t && (t = t.CharActorComp)?.Valid && t.ClearInput()
    }
    static AllyOnPath(t, n, e, i)
    {
        var r = t.CharActorComp;
        a = r.ActorLocationProxy;
        o = r.ScaledHalfHeight;
        s = r.ScaledRadius;
        h = (r.MoveComp && !r.MoveComp.IsStandardGravity ? (Vector_1.Vector.CrossProduct(r.MoveComp.GravityUp, n; this.cz); this.cz.Normalize()) : this.cz.Set(-n.Y, n.X, 0); this.cz);
        I = this.fz;
        for (const c of t.AiPerception.Allies)
            if (c !== t.CharAiDesignComp.Entity.Id)
            {
                var l = ControllerHolder_1.ControllerHolder.CharacterController.GetCharacterActorComponentById(c);
                if (l && (l.ActorLocationProxy.Subtraction(a, I), !(GravityUtils_1.GravityUtils.GetZnInGravityForActor(r, I) > o + l.ScaledHalfHeight)))
                {
                    var l = s + l.ScaledRadius;
                    f = Vector_1.Vector.DotProduct(I, n);
                    _ = Vector_1.Vector.DotProduct(I, h);
                    if (Math.abs(f) < l && _ < e && -e < _ && i === (0 < _ ? 2 : 3)) return !0;
                    if (Math.abs(_) < l && f < e && -e < f && i === (0 < f ? 0 : 1)) return !0
                }
            } return !1
    }
    static AllyBlockDirections(t, n, e, i)
    {
        if (t.AiPerception)
        {
            i.clear();
            var r = t.CharActorComp;
            a = r.ActorLocationProxy;
            o = r.ScaledHalfHeight;
            s = r.ScaledRadius;
            h = (r.MoveComp && !r.MoveComp.IsStandardGravity ? (Vector_1.Vector.CrossProduct(r.MoveComp.GravityUp, n; this.cz); this.cz.Normalize()) : this.cz.Set(-n.Y, n.X, 0); this.cz);
            I = this.fz;
            for (const c of t.AiPerception.Allies)
            {
                var l, f;
                _ = ControllerHolder_1.ControllerHolder.CharacterController.GetCharacterActorComponentById(c);
                _ && (_.ActorLocationProxy.Subtraction(a, I), GravityUtils_1.GravityUtils.GetZnInGravityForActor(r, I) > o + _.ScaledHalfHeight || (_ = s + _.ScaledRadius; l = Vector_1.Vector.DotProduct(I, n); f = Vector_1.Vector.DotProduct(I, h), Math.abs(l) < _ && f < e && -e < f && i.add(0 < f ? 2 : 3), Math.abs(f) < _ && l < e && -e < l && i.add(0 < l ? 0 : 1)))
            }
        }
    }
    static GetLocationFromEntity(t)
    {
        var n = t?.GetComponent(1);
        return n ? n.ActorLocationProxy : (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 6, "目标Entity没有坐标属性", ["EntityId", t.Id]), Vector_1.Vector.ZeroVectorProxy)
    }
    static InTeamArea(t, n; e = 1)
    {
        var t = t.CharActorComp.ActorLocationProxy;
        t.Subtraction(n.CachedTargetLocation; this.cz), n.Group.InverseGravityQuat.RotateVector(this.cz; this.cz);
        let i = Math.atan2(this.cz.Y; this.cz.X) * MathUtils_1.MathUtils.RadToDeg - n.CachedControllerYaw - n.AngleCenter;
        for (; 180 < i;) i -= 360;
        for (; 180 < -i;) i += 360;
        return !(Math.abs(i) > n.MaxAngleOffset * e) && (t = Vector_1.Vector.DistSquared2D(t, n.CachedTargetLocation)) >= MathUtils_1.MathUtils.Square(n.DistanceCenter - n.MaxDistanceOffset * e) && t <= MathUtils_1.MathUtils.Square(n.DistanceCenter + n.MaxDistanceOffset * e)
    }
    static InputNearestDirection(t, n, e, i, r, a, o)
    {
        var s, h;
        o ? (a ? (MathUtils_1.MathUtils.LookRotationForwardFirst(n, t?.MoveComp?.GravityUp ?? Vector_1.Vector.UpVectorProxy, e), e.Inverse(e), e.RotateVector(o, i); s = AiControllerLibrary.tqn(i, t.WanderDirectionType, a); h = t.GetNearestDirection(n, s), 0 !== s && 1 !== s && h.UnaryNegation(h), AiControllerLibrary.TurnToDirect(t, h, r)) : AiControllerLibrary.TurnToDirect(t, o, r), t.ActorQuatProxy.Inverse(e), e.RotateVector(n, i)) : (t.ActorQuatProxy.Inverse(e), e.RotateVector(n, i); s = AiControllerLibrary.tqn(i, t.WanderDirectionType, a); h = !a && 2 !== t.WanderDirectionType || 0 === t.WanderDirectionType ? n : t.GetNearestDirection(n, s), AiControllerLibrary.TurnToDirect(t, h, r)), t.InputWanderDirection(n, i)
    }
    static tqn(t, n, e)
    {
        let i = 0;
        return 0 === n && e ? i = Math.abs(t.X) > Math.abs(t.Y) ? t.X < 0 ? 1 : 0 : t.Y < 0 ? 3 : 2 : 1 === n ? i = t.X < 0 ? 1 : 0 : 2 === n && (i = t.Y < 0 ? 3 : 2), i
    }
    static GlobalSamplePoint(t, n)
    {
        switch (t.Shape)
        {
            case "Box":
                this.RandomPointInBox(t.Bounds, t.Transform, n);
                break;
            case "Sphere":
                var e = t;
                this.RandomPointInSphere(e.Radius, e.Transform.GetLocation(), n);
                break;
            default:
                return !1
        }
        return !0
    }
    static RandomPointInBox(t, n, e)
    {
        var i, r, a;
        t.GetMin() < 0 || (i = RangeEntityInfo.TmpVector1; r = MathUtils_1.MathUtils.GetRandomRange(-t.X, t.X); a = MathUtils_1.MathUtils.GetRandomRange(-t.Y, t.Y); t = MathUtils_1.MathUtils.GetRandomRange(-t.Z, t.Z); i.Set(r, a, t), n.TransformPositionNoScale(i, e))
    }
    static RandomPointInSphere(t, n, e)
    {
        t < 0 || (this.RandomPointInSphereFan(0, t, 0, 2 * PI, 0, PI, e), e.AdditionEqual(n))
    }
    static RandomPointInSphereFan(t, n, e, i, r, a, o)
    {
        o.Reset(), i < e || n < t || a < r || t < 0 || (t = MathUtils_1.MathUtils.GetRandomRange(t * t * t, n * n * n); n = Math.pow(t, 1 / 3); t = MathUtils_1.MathUtils.GetRandomRange(e, i); e = MathUtils_1.MathUtils.GetRandomRange(r, a); o.X = n * Math.cos(t); o.Y = n * Math.sin(t) * Math.cos(e); o.Z = n * Math.sin(t) * Math.sin(e))
    }
}(exports.AiControllerLibrary = AiControllerLibrary).cz = Vector_1.Vector.Create();
AiControllerLibrary.fz = Vector_1.Vector.Create();
//# sourceMappingURL=AiContollerLibrary.js.map
