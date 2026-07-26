"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterRailSlideController = exports.RailSlideFollowerParams = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
ControllerBase_1 = require("../../../../../Core/Framework/ControllerBase");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
SplineCurve_1 = require("../../../../../Core/Utils/Curve/SplineCurve");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../GlobalData");
ModelManager_1 = require("../../../../Manager/ModelManager");
MS_TO_SECOUND = .001;
CENTIMETER_TO_METER = .01;
GRAVITY_ACCELERATION = 980;
GRAVITY_ACCELERATION_RECIPROCAL = 1 / GRAVITY_ACCELERATION;
FOLLOWER_TOLERANCE_DIST = 20;
SAFE_DISTANCE = 80;
DEBUG_DRAW_RADIUS = 20;
DEBUG_DRAW_DURATION = 15;
DEBUG_DRAW_SEGMENTS = 10;
MIN_ENTER_RAIL_DISTANCE = 100;
class RailSlideFollowerParams
{
    constructor(t)
    {
        this.DelayStartFollow = 0;
        this.FollowOnRight = !0;
        this.AutoChangeSide = !1;
        this.DynamicDistance = 0;
        this.FrontDistance = 0;
        this.FollowerLerpSpeed = 0;
        this.FollowSpeedStepRate = 0;
        this.SideDistance = [0, 0];
        this.ToleranceDistance = 0, t && (this.AutoChangeSide = t.AutoChangeSide; this.DelayStartFollow = t.DelayStartFollow; this.DynamicDistance = t.DynamicDistance; this.FollowOnRight = t.FollowOnRight; this.FrontDistance = t.FrontDistance; this.SideDistance = [t.SideDistance.X, t.SideDistance.Y]; this.ToleranceDistance = Math.max(FOLLOWER_TOLERANCE_DIST, t.ToleranceDistance); this.FollowerLerpSpeed = t.FollowerLerpSpeed; this.FollowSpeedStepRate = t.FollowSpeedStepRate)
    }
}
exports.RailSlideFollowerParams = RailSlideFollowerParams;
class CharacterRailSlideController extends ControllerBase_1.ControllerBase
{
    static SetEntityRail(t, a)
    {
        CharacterRailSlideController.vey.set(t, a), CharacterRailSlideController.yey.set(a, t), CharacterRailSlideController.Sey(a)
    }
    static RemoveEntityRail(t)
    {
        var a = CharacterRailSlideController.vey.get(t);
        CharacterRailSlideController.vey.delete(t), void 0 !== a && CharacterRailSlideController.yey.get(a) === t && CharacterRailSlideController.yey.delete(a)
    }
    static GetEntityRailId(t)
    {
        return CharacterRailSlideController.vey.get(t)
    }
    static AddRailFollower(a, e, t, r)
    {
        let l = CharacterRailSlideController.Mey.get(e);
        l || (l = [], CharacterRailSlideController.Mey.set(e, l));
        var i = this.Eey(t);
        i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] AddRailFollower", ["pbDataId", a], ["railId", e], ["daPath", r], ["followerDaPath", t]), (t = l.find(t => t.PbDataId === a && t.RailId === e)) ? t.Params = i : l.push(
        {
            PbDataId: a,
            Params: i,
            DaPath: r,
            RailId: e
        }), 0 !== CharacterRailSlideController.Iey(e)) && (i.DelayStartFollow > TimerSystem_1.MIN_TIME ? TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            CharacterRailSlideController.Sey(e)
        }, MathUtils_1.MathUtils.Clamp(i.DelayStartFollow, TimerSystem_1.MIN_TIME, TimerSystem_1.MAX_TIME)) : CharacterRailSlideController.Sey(e))
    }
    static Iey(t)
    {
        return CharacterRailSlideController.yey.get(t) ?? 0
    }
    static Sey(t)
    {
        var a = CharacterRailSlideController.Mey.get(t);
        if (a && 0 !== a.length)
        {
            var e;
            a = a.splice(0);
            CharacterRailSlideController.Mey.delete(t);
            for (const r of a) CharacterRailSlideController.Tey.has(r.PbDataId) || (e = (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(r.PbDataId)?.Entity)?.GetComponent(40), CharacterRailSlideController.Tey.set(r.PbDataId,
            {
                Params: r.Params,
                LastDist: e?.GetCurrentRailDistance() ?? 0,
                CurrentSide: r.Params.FollowOnRight,
                RadVelocity: 0,
                SmoothedLeaderRad: 0
            }), e?.StartFollowerRailSlide(t, r.DaPath, !1))
        }
    }
    static Eey(t)
    {
        var a = ResourceSystem_1.ResourceSystem.Load(t, UE.BP_RailSlideFollowerConfig_C);
        if (a?.IsValid()) return new RailSlideFollowerParams(a);
        Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] 获取Follower参数DA失败", ["DaPath", t])
    }
    static GetRailSlideFollowerDist(t, a, e, r, l)
    {
        var i;
        t = CharacterRailSlideController.Tey.get(t);
        return t && 0 !== (a = CharacterRailSlideController.Iey(a)) && (a = (ModelManager_1.ModelManager.CreatureModel?.GetEntityById(a)?.Entity)?.GetComponent(40)) ? (a = a.GetCurrentRailDistance(); r = (a = Math.min(a + t.Params.FrontDistance, r - 1)) - e; l = l * MS_TO_SECOUND; i = t.Params.FollowerLerpSpeed * l; l = r * (1 - Math.exp(-t.Params.FollowSpeedStepRate * l)); l = Math.sign(r) * Math.min(Math.abs(l), i); i = Math.abs(r) <= Math.max(Math.abs(l), FOLLOWER_TOLERANCE_DIST) ? a : e + l; t.LastDist = i) : e
    }
    static GetFollowerTargetRad(t, a, e, r, l, i)
    {
        t = CharacterRailSlideController.Tey.get(t);
        if (!t || r <= 0) return e;
        var o = t.Params;
        a = CharacterRailSlideController.Iey(a);
        if (0 === a) return e;
        a = (ModelManager_1.ModelManager.CreatureModel?.GetEntityById(a)?.Entity)?.GetComponent(40);
        if (!a) return e;
        var C = a.GetCurrentRad();
        l = l * MS_TO_SECOUND;
        t.SmoothedLeaderRad += (C - t.SmoothedLeaderRad) * (1 - Math.exp(-1 * l));
        let h = t.CurrentSide;
        o.AutoChangeSide && 0 < o.DynamicDistance && Math.abs(C * r) > o.DynamicDistance && 0 < C === h && (h = !h; t.CurrentSide = h);
        var _ = (h ? o.SideDistance[1] : o.SideDistance[0]) / r;
        let s = t.SmoothedLeaderRad + (h ? _ : -_);
        var _ = Math.abs(t.LastDist - a.GetCurrentRailDistance());
        a = SAFE_DISTANCE;
        c = (_ < a && (c = a / r, Math.abs(s - t.SmoothedLeaderRad) < c) && (s = t.SmoothedLeaderRad + (h ? c : -c)), i / r);
        let n = CharacterRailSlideController.Rey(e, s, r, l, c, o.ToleranceDistance, t);
        return _ < a && (i = a / r; e = n - C, Math.abs(e) < i) && (n = C + (h ? i : -i); t.RadVelocity = 0), n
    }
    static Rey(t, a, e, r, l, i, o)
    {
        var C = a - t;
        e = Math.abs(C) * e;
        h = Math.abs(o.RadVelocity) < .001;
        let _ = 0;
        h = (_ = h && e < i || !h && e < .5 * i ? 0 : Math.sign(C) * Math.min(l, 3 * Math.abs(C))) - o.RadVelocity;
        e = 5 * l * r;
        return Math.abs(h) > e ? o.RadVelocity += Math.sign(h) * e : o.RadVelocity = _, Math.abs(o.RadVelocity) < .001 ? (o.RadVelocity = 0, t) : (i = o.RadVelocity * r, Math.abs(i) >= Math.abs(C) ? (o.RadVelocity = 0, a) : t + i)
    }
    static RemoveActiveFollower(t)
    {
        CharacterRailSlideController.Tey.delete(t)
    }
    static CalcParabolicHeight(t, a)
    {
        a *= t.Length;
        return t.ProjectileA * a * a + t.ProjectileB * a
    }
    static CalcParabolicCoefficients(t, a, e, r; l = 0)
    {
        var a = Math.max(1, Math.min(r.MaxJumpDistance, a) * CENTIMETER_TO_METER);
        a = Math.log10(a) * r.MaxJumpHeight + r.BaseJumpHeight + Math.max(0, t) - l;
        l = e;
        i = Math.sqrt(a * (a - t));
        o = 2 * (a + i) / l;
        a = -1 * (2 * a + 2 * i - t) / (l * l);
        return {
            Length: e,
            Height0: t,
            AllTime: r.AllTimeForJump * MS_TO_SECOUND,
            ProjectileA: a,
            ProjectileB: o
        }
    }
    static CalcEnterRailDistance(t, a, e, r, l, i, o, C, h)
    {
        C = Vector_1.Vector.PointPlaneDist(i, l, C);
        C = Math.max(C, h);
        h = CharacterRailSlideController.Ley(t, a, C);
        let _ = Math.max(MIN_ENTER_RAIL_DISTANCE, h) + e;
        return [_ = (_ = 0 === e && (t = Vector_1.Vector.PointPlaneDist(l, i, o)) < 0 ? Math.max(_ + t, 1) : _) >= r ? r - 1 : _, h]
    }
    static BuildTwoPointSplineCurve(t, a, e)
    {
        var r = new SplineCurve_1.InterpCurvePointVector(e ? 5 : 0);
        t = (r.InVal = 0, r.OutVal.DeepCopy(t), e && (r.ArriveTangent.DeepCopy(e), r.LeaveTangent.DeepCopy(e)), new SplineCurve_1.InterpCurvePointVector(5));
        e = (t.InVal = 1, t.OutVal.DeepCopy(a), new SplineCurve_1.SplineCurve);
        return e.InitPoints([r, t]), e
    }
    static CalcJumpOffsetWithCorrection(t, a, e, r, l, i, o, C)
    {
        var [a, e] = CharacterRailSlideController.wey(t, a, e, o);
        let h = a;
        return [h = (h = 0 === t && (o = Vector_1.Vector.PointPlaneDist(r, l, i)) < 0 ? Math.max(MIN_ENTER_RAIL_DISTANCE, h + o) : h) >= C ? C - 1 : h, e]
    }
    static Ley(t, a, e)
    {
        e = Math.max(0, e), a *= GRAVITY_ACCELERATION_RECIPROCAL;
        return (Math.sqrt(a * a + 2 * e * GRAVITY_ACCELERATION_RECIPROCAL) - a) * t
    }
    static wey(t, a, e, r)
    {
        var l = e.JumpAcceleration;
        i = e.TargetSpeedForJump;
        o = e.JumpBlendTime * MS_TO_SECOUND;
        C = Math.abs((i - a) / l);
        let h = 0;
        _ = t;
        return r && (h = o < C ? a * o + l * o * o * .5 : a * C + l * C * C * .5 + i * (o - C), _ += h), _ += i * e.AllTimeForJump * MS_TO_SECOUND * e.BaseJumpDistanceRate, [Math.max(MIN_ENTER_RAIL_DISTANCE, _), h]
    }
    static CalcSlopeAngle(t, a)
    {
        t = t.DotProduct(a);
        a = Math.max(-1, Math.min(1, t));
        a = Math.acos(a) * MathUtils_1.MathUtils.RadToDeg;
        return [Math.abs(a - 90), t]
    }
    static DecomposeVelocity(t, a, e, r)
    {
        var l = t.IsNearlyZero();
        a = t.DotProduct(a);
        a = 0 < a && !l ? a : r;
        r = t.DotProduct(e);
        t = 0 < r && !l ? r : 0;
        return [a, t, Math.sqrt(a * a + t * t)]
    }
    static CalcSpeedStep(t, a, e, r, l, i)
    {
        i = Math.min(l, i) / i;
        r = r * Math.min(Math.abs(e), Math.abs(a)) * MS_TO_SECOUND * (1 < l ? i : 1);
        e = t - a;
        return Math.abs(e) > r ? t + (0 < e ? -r : r) : a
    }
    static StepDampedOscillator(t, a, e)
    {
        e *= MS_TO_SECOUND;
        a = Math.max(-1, Math.min(1, a));
        let r = 1;
        t.IgnoreMaxAngle || (o = Math.abs(t.Rad) / t.MaxAngle; o = Math.max(0, 1 - o); l = 0 < a * t.Rad; r = l ? o * o : 1);
        var l = a * r * t.InputCoefficient - t.RegressionSpeed * t.Rad - t.Damping * t.AngularVelocity;
        let i = t.AngularVelocity + l * e;
        var o = t.GetLimitLinearVelocity() / t.Radius;
        i = Math.max(-o, Math.min(o, i));
        let C = t.Rad + i * e;
        t.IgnoreMaxAngle || ((C = Math.max(-t.MaxAngle, Math.min(t.MaxAngle, C))) >= t.MaxAngle && 0 < i || C <= -t.MaxAngle && i < 0) && (i = 0);
        t.Rad = C;
        t.AngularVelocity = i
    }
    static CalcCircularArcOffset(t, a, e, r)
    {
        var l = t.Rad * MathUtils_1.MathUtils.RadToDeg;
        a.DeepCopy(t.ToCenterVector), a.RotateAngleAxis(l, t.SplineForwardVector, a), r.DeepCopy(a), t.InnerArc || r.UnaryNegation(r), MathUtils_1.MathUtils.LookRotationForwardFirst(t.SplineForwardVector, r, e), e.Normalize(e), a.MultiplyEqual(-t.Radius), a.AdditionEqual(t.CenterLocation), r.MultiplyEqual(t.HalfHeight), a.AdditionEqual(r), a.SubtractionEqual(t.DefaultLocation)
    }
    static DebugDrawSphere(t, a, e; r = DEBUG_DRAW_DURATION)
    {
        GlobalData_1.GlobalData.IsPlayInEditor && t && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, a.ToUeVector(), DEBUG_DRAW_RADIUS, DEBUG_DRAW_SEGMENTS, e, r)
    }
    static DebugDrawArrow(t, a, e, r)
    {
        GlobalData_1.GlobalData.IsPlayInEditor && t && UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, a.ToUeVector(), e.ToUeVector(), 100, r)
    }
    static DebugDrawCurve(t, a, e, r)
    {
        return
    }
}(exports.CharacterRailSlideController = CharacterRailSlideController).vey = new Map;
CharacterRailSlideController.yey = new Map;
CharacterRailSlideController.Tey = new Map;
CharacterRailSlideController.Mey = new Map;
//# sourceMappingURL=CharacterRailSlideController.js.map
