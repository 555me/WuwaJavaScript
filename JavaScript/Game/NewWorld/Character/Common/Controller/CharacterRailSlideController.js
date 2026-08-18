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
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../GlobalData");
ModelManager_1 = require("../../../../Manager/ModelManager");
MS_TO_SECOUND = .001;
CENTIMETER_TO_METER = .01;
GRAVITY_ACCELERATION = 980;
GRAVITY_ACCELERATION_RECIPROCAL = 1 / GRAVITY_ACCELERATION;
FOLLOWER_TOLERANCE_DIST = 20;
SAFE_DISTANCE = 80;
MIN_EFFECTIVE_RADIUS = 1;
DEBUG_DRAW_RADIUS = 20;
DEBUG_DRAW_DURATION = 15;
DEBUG_DRAW_SEGMENTS = 10;
MIN_ENTER_RAIL_DISTANCE = 100;
class RailSlideFollowerParams
{
    constructor(e)
    {
        this.DelayStartFollow = 0;
        this.FollowOnRight = !0;
        this.AutoChangeSide = !1;
        this.DynamicDistance = 0;
        this.FrontDistance = 0;
        this.FollowerLerpSpeed = 0;
        this.FollowSpeedStepRate = 0;
        this.SideDistance = [0, 0];
        this.ToleranceDistance = 0, e && (this.AutoChangeSide = e.AutoChangeSide; this.DelayStartFollow = e.DelayStartFollow; this.DynamicDistance = e.DynamicDistance; this.FollowOnRight = e.FollowOnRight; this.FrontDistance = e.FrontDistance; this.SideDistance = [e.SideDistance.X, e.SideDistance.Y]; this.ToleranceDistance = Math.max(FOLLOWER_TOLERANCE_DIST, e.ToleranceDistance); this.FollowerLerpSpeed = e.FollowerLerpSpeed; this.FollowSpeedStepRate = e.FollowSpeedStepRate)
    }
}
exports.RailSlideFollowerParams = RailSlideFollowerParams;
class CharacterRailSlideController extends ControllerBase_1.ControllerBase
{
    static SetEntityRail(e, t)
    {
        var a = CharacterRailSlideController.vey.get(e);
        void 0 !== a && a !== t && CharacterRailSlideController.yey.get(a) === e && CharacterRailSlideController.yey.delete(a), CharacterRailSlideController.vey.set(e, t), CharacterRailSlideController.yey.set(t, e), CharacterRailSlideController.Sey(t)
    }
    static RemoveEntityRail(e)
    {
        var t = CharacterRailSlideController.vey.get(e);
        CharacterRailSlideController.vey.delete(e), void 0 !== t && CharacterRailSlideController.yey.get(t) === e && CharacterRailSlideController.yey.delete(t)
    }
    static GetEntityRailId(e)
    {
        return CharacterRailSlideController.vey.get(e)
    }
    static AddRailFollower(t, a, r, l)
    {
        var i = this.Eey(r);
        if (i)
        {
            let e = CharacterRailSlideController.Mey.get(a);
            e || (e = [], CharacterRailSlideController.Mey.set(a, e)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] AddRailFollower", ["pbDataId", t], ["railId", a], ["daPath", l], ["followerDaPath", r]);
            r = e.find(e => e.PbDataId === t && e.RailId === a);
            r = (r ? r.Params = i : e.push(
            {
                PbDataId: t,
                Params: i,
                DaPath: l,
                RailId: a
            }), CharacterRailSlideController.Iey(a));
            0 !== r && (i.DelayStartFollow > TimerSystem_1.MIN_TIME ? TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
            {
                CharacterRailSlideController.Sey(a)
            }, MathUtils_1.MathUtils.Clamp(i.DelayStartFollow, TimerSystem_1.MIN_TIME, TimerSystem_1.MAX_TIME)) : CharacterRailSlideController.Sey(a))
        }
    }
    static Iey(e)
    {
        return CharacterRailSlideController.yey.get(e) ?? 0
    }
    static Sey(t)
    {
        var e = CharacterRailSlideController.Mey.get(t);
        if (e && 0 !== e.length)
        {
            e = e.splice(0);
            CharacterRailSlideController.Mey.delete(t);
            for (const r of e)
                if (!CharacterRailSlideController.Tey.has(r.PbDataId))
                {
                    const l = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(r.PbDataId)?.Entity;
                    if (l && !l.IsInit)
                    {
                        const i = () =>
                        {
                            var e;
                            EventSystem_1.EventSystem.RemoveWithTarget(l, EventDefine_1.EEventName.CharBornFinished, i), CharacterRailSlideController.Tey.has(r.PbDataId) || (e = l.GetComponent(40), CharacterRailSlideController.Tey.set(r.PbDataId,
                            {
                                Params: r.Params,
                                LastDist: e?.GetCurrentRailDistance() ?? 0,
                                CurrentSide: r.Params.FollowOnRight,
                                RadVelocity: 0,
                                SmoothedLeaderRad: 0
                            }), e?.StartFollowerRailSlide(t, r.DaPath, !1))
                        };
                        EventSystem_1.EventSystem.AddWithTarget(l, EventDefine_1.EEventName.CharBornFinished, i)
                    }
                    else
                    {
                        var a = l?.GetComponent(40);
                        CharacterRailSlideController.Tey.set(r.PbDataId,
                        {
                            Params: r.Params,
                            LastDist: a?.GetCurrentRailDistance() ?? 0,
                            CurrentSide: r.Params.FollowOnRight,
                            RadVelocity: 0,
                            SmoothedLeaderRad: 0
                        }), a?.StartFollowerRailSlide(t, r.DaPath, !1)
                    }
                }
        }
    }
    static Eey(e)
    {
        var t = ResourceSystem_1.ResourceSystem.Load(e, UE.BP_RailSlideFollowerConfig_C);
        if (t?.IsValid()) return new RailSlideFollowerParams(t);
        Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] 获取Follower参数DA失败", ["DaPath", e])
    }
    static GetRailSlideFollowerDist(e, t, a, r, l)
    {
        var i;
        e = CharacterRailSlideController.Tey.get(e);
        return e && 0 !== (t = CharacterRailSlideController.Iey(t)) && (t = (ModelManager_1.ModelManager.CreatureModel?.GetEntityById(t)?.Entity)?.GetComponent(40)) ? (t = t.GetCurrentRailDistance(); r = (t = Math.min(t + e.Params.FrontDistance, r - 1)) - a; l = l * MS_TO_SECOUND; i = e.Params.FollowerLerpSpeed * l; l = r * (1 - Math.exp(-e.Params.FollowSpeedStepRate * l)); l = Math.sign(r) * Math.min(Math.abs(l), i); i = Math.abs(r) <= Math.max(Math.abs(l), FOLLOWER_TOLERANCE_DIST) ? t : a + l; e.LastDist = i) : a
    }
    static GetFollowerTargetRad(e, t, a, r, l, i)
    {
        e = CharacterRailSlideController.Tey.get(e);
        if (!e || r <= 0) return a;
        var o = e.Params;
        t = CharacterRailSlideController.Iey(t);
        if (0 === t) return a;
        t = (ModelManager_1.ModelManager.CreatureModel?.GetEntityById(t)?.Entity)?.GetComponent(40);
        if (!t) return a;
        var C = t.GetCurrentRad();
        l = l * MS_TO_SECOUND;
        e.SmoothedLeaderRad += (C - e.SmoothedLeaderRad) * (1 - Math.exp(-1 * l));
        let h = e.CurrentSide;
        o.AutoChangeSide && 0 < o.DynamicDistance && Math.abs(C * r) > o.DynamicDistance && 0 < C === h && (h = !h; e.CurrentSide = h);
        var n = (h ? o.SideDistance[1] : o.SideDistance[0]) / r;
        let _ = e.SmoothedLeaderRad + (h ? n : -n);
        var n = Math.abs(e.LastDist - t.GetCurrentRailDistance());
        t = SAFE_DISTANCE;
        s = (n < t && (s = t / r, Math.abs(_ - e.SmoothedLeaderRad) < s) && (_ = e.SmoothedLeaderRad + (h ? s : -s)), i / r);
        let c = CharacterRailSlideController.Rey(a, _, r, l, s, o.ToleranceDistance, e);
        return n < t && (i = t / r; a = c - C, Math.abs(a) < i) && (c = C + (h ? i : -i); e.RadVelocity = 0), c
    }
    static Rey(e, t, a, r, l, i, o)
    {
        var C = t - e;
        a = Math.abs(C) * a;
        h = Math.abs(o.RadVelocity) < .001;
        let n = 0;
        h = (n = h && a < i || !h && a < .5 * i ? 0 : Math.sign(C) * Math.min(l, 3 * Math.abs(C))) - o.RadVelocity;
        a = 5 * l * r;
        return Math.abs(h) > a ? o.RadVelocity += Math.sign(h) * a : o.RadVelocity = n, Math.abs(o.RadVelocity) < .001 ? (o.RadVelocity = 0, e) : (i = o.RadVelocity * r, Math.abs(i) >= Math.abs(C) ? (o.RadVelocity = 0, t) : e + i)
    }
    static RemoveActiveFollower(e)
    {
        CharacterRailSlideController.Tey.delete(e)
    }
    static CalcParabolicHeight(e, t)
    {
        t *= e.Length;
        return e.ProjectileA * t * t + e.ProjectileB * t
    }
    static CalcParabolicCoefficients(e, t, a, r; l = 0)
    {
        var t = Math.max(1, Math.min(r.MaxJumpDistance, t) * CENTIMETER_TO_METER);
        t = Math.log10(t) * r.MaxJumpHeight + r.BaseJumpHeight + Math.max(0, e) - l;
        l = a;
        i = Math.sqrt(t * (t - e));
        o = 2 * (t + i) / l;
        t = -1 * (2 * t + 2 * i - e) / (l * l);
        return {
            Length: a,
            Height0: e,
            AllTime: r.AllTimeForJump * MS_TO_SECOUND,
            ProjectileA: t,
            ProjectileB: o
        }
    }
    static CalcEnterRailDistance(e, t, a, r, l, i, o, C, h)
    {
        C = Vector_1.Vector.PointPlaneDist(i, l, C);
        C = Math.max(C, h);
        h = CharacterRailSlideController.Ley(e, t, C);
        let n = Math.max(MIN_ENTER_RAIL_DISTANCE, h) + a;
        return [n = (n = 0 === a && (e = Vector_1.Vector.PointPlaneDist(l, i, o)) < 0 ? Math.max(n + e, 1) : n) >= r ? r - 1 : n, h]
    }
    static BuildTwoPointSplineCurve(e, t, a)
    {
        var r = new SplineCurve_1.InterpCurvePointVector(a ? 5 : 0);
        e = (r.InVal = 0, r.OutVal.DeepCopy(e), a && (r.ArriveTangent.DeepCopy(a), r.LeaveTangent.DeepCopy(a)), new SplineCurve_1.InterpCurvePointVector(5));
        a = (e.InVal = 1, e.OutVal.DeepCopy(t), new SplineCurve_1.SplineCurve);
        return a.InitPoints([r, e]), a
    }
    static CalcJumpOffsetWithCorrection(e, t, a, r, l, i, o, C)
    {
        var [t, a] = CharacterRailSlideController.wey(e, t, a, o);
        let h = t;
        return [h = (h = 0 === e && (o = Vector_1.Vector.PointPlaneDist(r, l, i)) < 0 ? Math.max(MIN_ENTER_RAIL_DISTANCE, h + o) : h) >= C ? C - 1 : h, a]
    }
    static Ley(e, t, a)
    {
        a = Math.max(0, a), t *= GRAVITY_ACCELERATION_RECIPROCAL;
        return (Math.sqrt(t * t + 2 * a * GRAVITY_ACCELERATION_RECIPROCAL) - t) * e
    }
    static wey(e, t, a, r)
    {
        var l = a.JumpAcceleration;
        i = a.TargetSpeedForJump;
        o = a.JumpBlendTime * MS_TO_SECOUND;
        C = Math.abs((i - t) / l);
        let h = 0;
        n = e;
        return r && (h = o < C ? t * o + l * o * o * .5 : t * C + l * C * C * .5 + i * (o - C), n += h), n += i * a.AllTimeForJump * MS_TO_SECOUND * a.BaseJumpDistanceRate, [Math.max(MIN_ENTER_RAIL_DISTANCE, n), h]
    }
    static CalcSlopeAngle(e, t)
    {
        e = e.DotProduct(t);
        t = Math.max(-1, Math.min(1, e));
        t = Math.acos(t) * MathUtils_1.MathUtils.RadToDeg;
        return [Math.abs(t - 90), e]
    }
    static DecomposeVelocity(e, t, a, r)
    {
        var l = e.IsNearlyZero();
        t = e.DotProduct(t);
        t = 0 < t && !l ? t : r;
        r = e.DotProduct(a);
        e = 0 < r && !l ? r : 0;
        return [t, e, Math.sqrt(t * t + e * e)]
    }
    static CalcSpeedStep(e, t, a, r, l, i)
    {
        i = Math.min(l, i) / i;
        r = r * Math.min(Math.abs(a), Math.abs(t)) * MS_TO_SECOUND * (1 < l ? i : 1);
        a = e - t;
        return Math.abs(a) > r ? e + (0 < a ? -r : r) : t
    }
    static StepDampedOscillator(e, t, a)
    {
        a *= MS_TO_SECOUND;
        t = Math.max(-1, Math.min(1, t));
        let r = 1;
        e.IgnoreMaxAngle || (o = Math.abs(e.Rad) / e.MaxAngle; o = Math.max(0, 1 - o); l = 0 < t * e.Rad; r = l ? o * o : 1);
        var l = t * r * e.InputCoefficient - e.RegressionSpeed * e.Rad - e.Damping * e.AngularVelocity;
        let i = e.AngularVelocity + l * a;
        var o = e.Radius > MIN_EFFECTIVE_RADIUS ? Math.min(e.GetLimitLinearVelocity() / e.Radius, e.MaxAngularVelocity) : e.MaxAngularVelocity;
        i = Math.max(-o, Math.min(o, i));
        let C = e.Rad + i * a;
        e.IgnoreMaxAngle || ((C = Math.max(-e.MaxAngle, Math.min(e.MaxAngle, C))) >= e.MaxAngle && 0 < i || C <= -e.MaxAngle && i < 0) && (i = 0);
        e.Rad = C;
        e.AngularVelocity = i
    }
    static CalcCircularArcOffset(e, t, a, r)
    {
        var l = e.Rad * MathUtils_1.MathUtils.RadToDeg;
        t.DeepCopy(e.ToCenterVector), t.RotateAngleAxis(l, e.SplineForwardVector, t), r.DeepCopy(t), e.InnerArc || r.UnaryNegation(r), MathUtils_1.MathUtils.LookRotationForwardFirst(e.SplineForwardVector, r, a), a.Normalize(a), t.MultiplyEqual(-e.Radius), t.AdditionEqual(e.CenterLocation), r.MultiplyEqual(e.HalfHeight), t.AdditionEqual(r), t.SubtractionEqual(e.DefaultLocation)
    }
    static DebugDrawSphere(e, t, a; r = DEBUG_DRAW_DURATION)
    {
        GlobalData_1.GlobalData.IsPlayInEditor && e && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), DEBUG_DRAW_RADIUS, DEBUG_DRAW_SEGMENTS, a, r)
    }
    static DebugDrawArrow(e, t, a, r)
    {
        GlobalData_1.GlobalData.IsPlayInEditor && e && UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, t.ToUeVector(), a.ToUeVector(), 100, r)
    }
    static DebugDrawCurve(e, t, a, r)
    {
        return
    }
}(exports.CharacterRailSlideController = CharacterRailSlideController).vey = new Map;
CharacterRailSlideController.yey = new Map;
CharacterRailSlideController.Tey = new Map;
CharacterRailSlideController.Mey = new Map;
//# sourceMappingURL=CharacterRailSlideController.js.map
