"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemSplineMoveTaskUtils = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CurveFloatHandle_1 = require("../../../Core/Utils/CurveFloatHandle"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    ModelManager_1 = require("../../Manager/ModelManager");
class SceneItemSplineMoveTaskUtils {
    static ParseOldConfigToSplineMoveParam(e, t, i, a, r, o, n, s) {
        s.IsRepeat = a, s.IsCycle = r, s.IsKeepLookAt = o, s.StartTimeOffset = n, a && r ? this.SetSplineClosedLoop(e, !0) : this.SetSplineClosedLoop(e, !1);
        var l = [],
            v = e.GetNumberOfSplineSegments();
        for (let e = 0; e <= v; e++) l.push({
            Type: 0,
            Speed: MathUtils_1.MathUtils.Clamp(t[e] ?? 0, 0, MathUtils_1.MathUtils.MaxFloat),
            WaitTime: MathUtils_1.MathUtils.Clamp(i[e] ?? 0, 0, MathUtils_1.MathUtils.MaxFloat)
        });
        return this.F51(e, l, void 0, s)
    }
    static CreateDefaultGeneralConfig() {
        return {
            IsLookDir: !1,
            GlobalConfig: void 0,
            PointConfigs: void 0,
            MoveCount: 1,
            IsClosedLoop: !1,
            SplineMoveRange: void 0
        }
    }
    static CreateDefaultGeneralRuntimeData() {
        return {
            DistanceAloneSpline: void 0,
            CurPos: void 0,
            CurRot: void 0
        }
    }
    static ParseProtoSplineMoveConfigToGeneralConfig(e, t, i) {
        var a = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(e),
            a = a ? (0, IComponent_1.getComponent)(a.ComponentsData, "SplineComponent") : void 0;
        return a?.Option ? (this.ParseSplineDataToGeneralConfig(a.Option, i), void 0 !== t?.EAc && (i.IsLookDir = t?.EAc), void 0 !== t?.TAc && (i.IsClosedLoop = t?.TAc), void 0 !== t?.IAc && (i.MoveCount = t.IAc), i.SplineMoveRange = {
            Type: 0,
            StartIndex: t?.SAc ?? -1,
            EndIndex: t?.MAc ?? -1
        }, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "[SceneItemSplineMoveTaskUtils.ParseProtoSplineMoveConfigToGeneralConfig] 找不到样条配置", ["SplineEntityId", e]), !1)
    }
    static ParseProtoSplineMoveRuntimeDataToGeneralRuntimeData(e, t) {
        return t.DistanceAloneSpline = void 0 !== e?.RAc && 0 <= e.RAc ? e.RAc : void 0, t.CurPos = e?.AAc ? Vector_1.Vector.Create(e.AAc) : void 0, t.CurRot = e?.hXu ? Rotator_1.Rotator.Create(e.hXu) : void 0, !0
    }
    static ParseSplineDataToGeneralConfig(t, i) {
        switch (t.Type) {
            case IComponent_1.ESplineType.ContinuesVariableSpeedMovement:
                if (t.EntireTimePathConfig) i.GlobalConfig = {
                    Type: 1,
                    Time: t.EntireTimePathConfig.TotalTime,
                    TimeDisCurve: t.EntireTimePathConfig.TimePathCurve
                }, i.PointConfigs = void 0;
                else {
                    i.GlobalConfig = void 0, i.PointConfigs = [];
                    for (let e = 0; e < t.Points.length; e++) {
                        var a = t.Points[e];
                        a.IntervalTimePathConfig ? i.PointConfigs.push({
                            Type: 1,
                            Time: a.IntervalTimePathConfig.TotalTime,
                            TimeDisCurve: a.IntervalTimePathConfig.TimePathCurve
                        }) : a.KeepSpeed ? i.PointConfigs.push({
                            Type: 0,
                            Speed: a.KeepSpeed
                        }) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39, "[ParseSplineDataToSceneItemSplineMoveConfig] 样条中包含错误配置的点", ["PointIndex", e])
                    }
                }
                void 0 !== t.CircleMode && (i.MoveCount = -1, i.IsClosedLoop = 0 === t.CircleMode);
                break;
            case IComponent_1.ESplineType.Patrol:
                i.GlobalConfig = void 0, i.PointConfigs = [];
                for (const e of t.Points) i.PointConfigs.push({
                    Type: 0,
                    Speed: e.MoveSpeed,
                    WaitTime: e.StayTime
                });
                t.CycleOption?.Type === IComponent_1.EPatrolCycleMode.Loop && (i.MoveCount = -1, i.IsClosedLoop = t.CycleOption.IsCircle);
                break;
            case IComponent_1.ESplineType.Butterfly:
                i.GlobalConfig = void 0, i.PointConfigs = [];
                for (const r of t.Points) i.PointConfigs.push({
                    Type: 0,
                    Speed: r.MoveSpeed,
                    WaitTime: 0
                });
                break;
            default:
                return !1
        }
        return !0
    }
    static ParseGeneralConfigAndRuntimeDataToSplineMoveParam(e, t, i, a, r) {
        if (!e?.IsValid()) return !1;
        r.IsRepeat = t.MoveCount < 0 || 1 < t.MoveCount, r.IsCycle = t.IsClosedLoop, r.StartTimeOffset = 0, r.IsKeepLookAt = t.IsLookDir, (t.MoveCount < 0 || 1 < t.MoveCount) && t.IsClosedLoop ? this.SetSplineClosedLoop(e, !0) : this.SetSplineClosedLoop(e, !1);
        var o = this.N51(t.SplineMoveRange, e);
        if (r.StartDis = o.StartDis, r.EndDis = o.EndDis, t.GlobalConfig) {
            const n = this.V51(e, t.GlobalConfig, a, r);
            if (!n) return !1
        }
        if (t.PointConfigs) {
            const n = this.F51(e, t.PointConfigs, a, r);
            if (!n) return !1
        }
        const n = this.j51(e, i, r);
        return !!n
    }
    static V51(i, a, r, o) {
        var n = i.GetNumberOfSplinePoints(),
            s = i.GetSplineLength(),
            l = i.IsClosedLoop();
        if (0 === a.Type) return o.TimeSec = Math.abs(s / a.Speed), !0;
        if (1 !== a.Type) return !1;
        {
            let e = a.Time;
            r = r?.get(a.TimeDisCurve ?? "");
            let t = r;
            return l && (i = (l = s - (a = i.GetDistanceAlongSplineAtSplinePoint(n - 1))) / (a / e), e += i, r) && i && ((n = new CurveFloatHandle_1.CurveFloatHandle(r)).MapRangeClampedTimeAndValue([0, e / (e - i)], [0, 1], [0, s / (s - l)], [0, 1]), n.AddKey(1, 1, 1), t = n.ToUeCurveFloat()), o.TimeSec = e, o.TimeDisCurve = t, !0
        }
    }
    static F51(r, o, n, e) {
        var s = r.GetNumberOfSplinePoints(),
            l = r.GetNumberOfSplineSegments(),
            t = r.GetSplineLength(),
            v = r.IsClosedLoop(),
            u = new CurveFloatHandle_1.CurveFloatHandle;
        let p = 0;
        for (let a = 0; a <= l; a++) {
            let e = void 0;
            e = a === s && v ? o[a] ?? {
                Type: 1,
                Time: p,
                TimeDisCurve: void 0
            } : o[a];
            var _ = r.GetDistanceAlongSplineAtSplinePoint(a),
                c = e?.WaitTime ?? 0;
            let t = 0;
            if (a < l && (d = r.GetDistanceAlongSplineAtSplinePoint(a + 1), t = d - _), !e || !t && !c) {
                u.AddKey(p, _, 1);
                break
            }
            if (u.AddKey(p, _), !t) {
                u.AddKey(p + c, _, 1), p += c;
                break
            }
            c && u.AddKey(p + c, _);
            let i = 0;
            if (0 === e.Type) i = e.Speed ? Math.abs(t / e.Speed) : 0;
            else if (1 === e.Type) {
                i = e.Time;
                var d = n?.get(e.TimeDisCurve ?? "");
                if (d) {
                    var M = new CurveFloatHandle_1.CurveFloatHandle(d);
                    M.MapRangeClampedTimeAndValue([0, 1], [p + c, p + c + i], [0, 1], [_, _ + t]);
                    for (const C of M.FloatCurveKeys) u.AddKey(C)
                }
            }
            u.AddKey(p + c + i, _ + t, 1), p += c + i
        }
        return u.MapRangeClampedTimeAndValue([0, p], [0, 1], [0, t], [0, 1]), e.TimeSec = p, e.TimeDisCurve = u.ToUeCurveFloat(), !0
    }
    static j51(i, a, r) {
        a = a.DistanceAloneSpline;
        if (a && 0 < a) {
            var o, n, i = i.GetSplineLength();
            let e = r.StartDis / i,
                t = a / i;
            r.TimeDisCurve && (a = (0, puerts_1.$ref)(void 0), i = UE.KuroSceneItemMoveComponent.FindTimeByValueIn01Curve(r.TimeDisCurve, e, a), o = (0, puerts_1.$ref)(void 0), n = UE.KuroSceneItemMoveComponent.FindTimeByValueIn01Curve(r.TimeDisCurve, t, o), i) && n && (e = (0, puerts_1.$unref)(o), t = (0, puerts_1.$unref)(a)), r.StartTimeOffset = MathUtils_1.MathUtils.Clamp((t - e) * r.TimeSec, 0, r.TimeSec)
        }
        return !0
    }
    static SetSplineClosedLoop(e, t) {
        var i, a, r, o, n = e.GetNumberOfSplinePoints(),
            s = e.IsClosedLoop();
        !s && t ? (n = n - 1, a = e.D_GetLocationAtSplinePoint(0, 0), r = e.D_GetLeaveTangentAtSplinePoint(n, 0), i = e.D_GetLeaveTangentAtSplinePoint(0, 0), a = a.op_Subtraction(r).GetSafeNormal(MathUtils_1.MathUtils.SmallNumber), r = e.D_GetArriveTangentAtSplinePoint(n, 0), o = a, e.SetClosedLoop(!0), e.D_SetTangentsAtSplinePoint(0, a, i, 0), e.D_SetTangentsAtSplinePoint(n, r, o, 0)) : s && !t && e.SetClosedLoop(!1)
    }
    static N51(e, t) {
        var i = {
            Type: 1,
            StartDis: -1,
            EndDis: -1
        };
        switch (e?.Type) {
            case 0:
                var a = t.GetNumberOfSplinePoints();
                i.StartDis = e.StartIndex < 0 ? -1 : t.GetDistanceAlongSplineAtSplinePoint(MathUtils_1.MathUtils.Clamp(e.StartIndex, 0, a)), i.EndDis = e.EndIndex < 0 ? -1 : t.GetDistanceAlongSplineAtSplinePoint(MathUtils_1.MathUtils.Clamp(e.EndIndex, 0, a));
                break;
            case 1:
                a = t.GetSplineLength();
                i.StartDis = e.StartDis < 0 ? -1 : MathUtils_1.MathUtils.Clamp(e.StartDis, 0, a), i.EndDis = e.EndDis < 0 ? -1 : MathUtils_1.MathUtils.Clamp(e.EndDis, 0, a);
                break;
            default:
                i.StartDis = -1, i.EndDis = -1
        }
        return i
    }
    static CheckSplineMoveDistanceNearlyEqual(e, t, i = MathUtils_1.MathUtils.SmallNumber) {
        return MathUtils_1.MathUtils.IsNearlyEqual(e, t, i)
    }
    static CheckSplineMoveLocationNearlyEqual(e, t, i = MathUtils_1.MathUtils.SmallNumber) {
        return Vector_1.Vector.Distance(e, t) <= i
    }
    static CheckSplineMoveRotatorNearlyEqual(e, t, i = MathUtils_1.MathUtils.SmallNumber) {
        e.Quaternion(this.tMn), t.Quaternion(this.k6r);
        e = this.tMn.ToUeQuat(), t = this.k6r.ToUeQuat();
        return e.AngularDistance(t) <= i
    }
    static CheckSplineMoveQuatNearlyEqual(e, t, i = MathUtils_1.MathUtils.SmallNumber) {
        return e.ToUeQuat().AngularDistance(t.ToUeQuat()) <= i
    }
}(exports.SceneItemSplineMoveTaskUtils = SceneItemSplineMoveTaskUtils).tMn = Quat_1.Quat.Create(), SceneItemSplineMoveTaskUtils.k6r = Quat_1.Quat.Create();
//# sourceMappingURL=SceneItemSplineMoveTaskUtils.js.map