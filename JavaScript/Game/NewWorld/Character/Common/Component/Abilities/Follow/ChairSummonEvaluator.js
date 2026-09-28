"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChairSummonEvaluator = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../../../../Core/Define/QueryTypeDefine");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
TraceElementCommon_1 = require("../../../../../../../Core/Utils/TraceElementCommon");
GlobalData_1 = require("../../../../../../GlobalData");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ColorUtils_1 = require("../../../../../../Utils/ColorUtils");
SkillBehaviorMisc_1 = require("../../Skill/SkillBehavior/SkillBehaviorMisc");
TRACE_KEY_DOWN_RAY = "ChairSummon.DownRay";
TRACE_KEY_WATER = "ChairSummon.Water";
TRACE_KEY_BLOCK_TRACE_BOX = "ChairSummon.BlockTraceBox";
TRACE_KEY_BLOCK_OBJECT_BOX = "ChairSummon.BlockObjectBox";
WATER_PROBE_END_TOLERANCE = 1;
PERF_TAG_EVALUATE = "ChairSummon.Evaluate";
PERF_TAG_DOWN_RAY = "ChairSummon.Trace.DownRay";
PERF_TAG_WATER = "ChairSummon.Trace.Water";
PERF_TAG_BLOCK_TRACE = "ChairSummon.Trace.BlockTrace";
PERF_TAG_BLOCK_OBJECT = "ChairSummon.Trace.BlockObject";
CHAIR_DEBUG_DRAW_INTERVAL_MS = 100;
CHAIR_DEBUG_DRAW_DURATION_S = .15;
CHAIR_DEBUG_DRAW_THICKNESS = 2;
CHAIR_CORNER_SIGNS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
class ChairSummonEvaluator
{
    constructor()
    {
        this.egS = void 0;
        this.tgS = void 0
    }
    Evaluate(e, _)
    {
        cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_EVALUATE);
        e = this.igS(e, _);
        return cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_EVALUATE), e
    }
    igS(e, _)
    {
        var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        o = r?.GetComponent(3);
        r = r?.GetComponent(196);
        e = e.GetComponent(1)?.Owner;
        return o && r && e ? (r = Vector_1.Vector.Create(r.GravityUp); this.rgS(o, e, r, _)) : ((o = this.ogS()).FailReason = "缺少玩家或椅子的组件(ActorComponent/MoveComponent)", o)
    }
    rgS(e, _, r, o)
    {
        var t;
        a = this.ogS();
        i = (a.Yaw = e.ActorRotationProxy.Yaw - o.ChairFrontYawOffset, Vector_1.Vector.Create(e.ActorLocationProxy)), [E, n] = (0, SkillBehaviorMisc_1.traceGroundWithGravity)(e, i, !1);
        return E && n ? (E = Vector_1.Vector.Create(n), (n = Vector_1.Vector.Create(r)).MultiplyEqual(e.ScaledHalfHeight), E.SubtractionEqual(n), ChairSummonEvaluator.DebugDraw && (a.GroundProbeLine = [Vector_1.Vector.Create(i), Vector_1.Vector.Create(E)]), (t = Vector_1.Vector.Create(e.ActorLocationProxy)).SubtractionEqual(n), (n = Vector_1.Vector.Create(E)).SubtractionEqual(t), (t = n.DotProduct(r)) > o.MaxSummonHeightUp ? a.FailReason = "落点比玩家高出过多(防坐下卡点)" : t < -o.MaxSummonHeightDown ? a.FailReason = "落点比玩家低出过多(悬崖下/深坑)" : (n = this.GyM(e, _, i, E, r, o)) ? a.FailReason = n : (this.ngS(a, e, E, r, o), ChairSummonEvaluator.DebugDraw && this.sgS(a, E, r, o), (t = this.agS(e, r, o, a)) ? a.FailReason = t : this.OyM(e, _, E, r, o) ? a.FailReason = "椅子占用空间被阻挡(TraceType)" : this.qyM(e, _, E, r, o) ? a.FailReason = "椅子占用空间被阻挡(ObjectType)" : (i = Vector_1.Vector.Create(E), (n = Vector_1.Vector.Create(r)).MultiplyEqual(o.SummonHeightOffset), i.AdditionEqual(n), a.FinalLocation.Set(i.X, i.Y, i.Z); a.Success = !0))) : a.FailReason = "地检未命中地面", a
    }
    GyM(_, r, o, t, a, i)
    {
        if (!(i.MaxWaterDepth <= 0))
        {
            cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_WATER);
            var E = ModelManager_1.ModelManager.TraceElementModel.GetTraceTypeElement(UE.TraceLineElement.StaticClass(), QueryTypeDefine_1.KuroTraceTypeQuery.Water, GlobalData_1.GlobalData.World);
            r = (E.ActorsToIgnore.Empty(), E.ActorsToIgnore.Add(_.Actor), E.ActorsToIgnore.Add(r), Vector_1.Vector.Create(a));
            _ = (r.MultiplyEqual(_.ScaledHalfHeight), r.AdditionEqual(o), Vector_1.Vector.Create(a));
            o = (_.MultiplyEqual(-WATER_PROBE_END_TOLERANCE), _.AdditionEqual(t), TraceElementCommon_1.TraceElementCommon.SetStartLocation(E, r), TraceElementCommon_1.TraceElementCommon.SetEndLocation(E, _), TraceElementCommon_1.TraceElementCommon.LineTrace(E, TRACE_KEY_WATER));
            r = E.HitResult;
            let e = void 0;
            return o && r?.bBlockingHit && (_ = Vector_1.Vector.Create(), TraceElementCommon_1.TraceElementCommon.GetHitLocation(r, 0, _), _.SubtractionEqual(t), _.DotProduct(a) > i.MaxWaterDepth) && (e = "水深超过椅子召唤上限"), E.ClearCacheData(), cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_WATER), e
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairSummonEvaluator] MaxWaterDepth 小于等于 0,跳过水深检测", ["MaxWaterDepth", i.MaxWaterDepth])
    }
    ogS()
    {
        return {
            Success: !1,
            FailReason: "",
            FinalLocation: Vector_1.Vector.Create(),
            Yaw: 0,
            GroundProbeLine: void 0,
            HasBox: !1,
            BoxCenter: Vector_1.Vector.Create(),
            BoxHalfExtent: Vector_1.Vector.Create(),
            DownRayLines: []
        }
    }
    lgS(e, _, r)
    {
        _ = Vector_1.Vector.Create(_);
        return _.MultiplyEqual(r.SummonHeightOffset + r.BoxCenterOffsetZ), _.AdditionEqual(e), _
    }
    sgS(e, _, r, o)
    {
        _ = this.lgS(_, r, o);
        e.HasBox = !0, e.BoxCenter.Set(_.X, _.Y, _.Z), e.BoxHalfExtent.Set(o.BoxHalfSizeX, o.BoxHalfSizeY, o.BoxHalfSizeZ)
    }
    ngS(e, _, r, o, t)
    {
        var a, i;
        _ = (_.ActorRotationProxy.Yaw - t.ChairFrontYawOffset) * Math.PI / 180;
        E = Math.cos(_);
        _ = Math.sin(_);
        n = Vector_1.Vector.Create(E, _, 0);
        m = Vector_1.Vector.Create(-_, E, 0);
        C = t.SummonHeightOffset + t.BoxCenterOffsetZ + t.BoxHalfSizeZ;
        l = t.GroundProbeDepth;
        _ = [[0, 0], ...CHAIR_CORNER_SIGNS];
        e.DownRayLines = [];
        for ([a, i] of _)
        {
            var c = Vector_1.Vector.Create(r);
            T = (0 === a && 0 === i || ((T = Vector_1.Vector.Create(n)).MultiplyEqual(a * t.BoxHalfSizeX), (R = Vector_1.Vector.Create(m)).MultiplyEqual(i * t.BoxHalfSizeY), c.AdditionEqual(T), c.AdditionEqual(R)), Vector_1.Vector.Create(o));
            R = (T.MultiplyEqual(C), T.AdditionEqual(c), Vector_1.Vector.Create(o));
            R.MultiplyEqual(-l), R.AdditionEqual(c), e.DownRayLines.push([T, R])
        }
    }
    agS(e, _, r, o)
    {
        cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_DOWN_RAY);
        var t, a;
        i = ModelManager_1.ModelManager.TraceElementModel.GetTraceTypeElement(UE.TraceLineElement.StaticClass(), QueryTypeDefine_1.KuroTraceTypeQuery.AcrossBlock, GlobalData_1.GlobalData.World);
        let E = Number.POSITIVE_INFINITY;
        n = Number.NEGATIVE_INFINITY;
        m = void 0;
        for ([t, a] of o.DownRayLines)
        {
            i.ActorsToIgnore.Empty(), i.ActorsToIgnore.Add(e.Actor), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, a);
            var C = TraceElementCommon_1.TraceElementCommon.LineTrace(i, TRACE_KEY_DOWN_RAY);
            l = i.HitResult;
            if (!C || !l?.bBlockingHit)
            {
                i.ClearCacheData();
                m = "向下五点射线: 存在未命中地面的点(悬空)";
                break
            }
            C = Vector_1.Vector.Create();
            l = (TraceElementCommon_1.TraceElementCommon.GetHitLocation(l, 0, C), C.DotProduct(_));
            l < E && (E = l), l > n && (n = l), i.ClearCacheData()
        }
        return void 0 === m && n - E > r.GroundFlatTolerance && (m = "向下五点射线: 地面不平整(五点高度差过大)"), cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_DOWN_RAY), m
    }
    OyM(e, _, r, o, t)
    {
        if (!t.EnableBlockTraceCheck) return Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairSummonEvaluator] 跳过占用空间TraceType检测"), !1;
        cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_BLOCK_TRACE);
        var a = ModelManager_1.ModelManager.TraceElementModel.GetTraceTypeElement(UE.TraceBoxElement.StaticClass(), t.BlockCheckTraceType, GlobalData_1.GlobalData.World, !1);
        r = (this.FyM(a, e, _, r, o, t); this.NyM(a, e.Actor, _, TRACE_KEY_BLOCK_TRACE_BOX));
        return cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_BLOCK_TRACE), r
    }
    qyM(e, _, r, o, t)
    {
        if (!t.EnableBlockObjectCheck) return Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairSummonEvaluator] 跳过占用空间ObjectType检测"), !1;
        cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_BLOCK_OBJECT);
        var a = ModelManager_1.ModelManager.TraceElementModel.GetObjectTypeElement(UE.TraceBoxElement.StaticClass(), t.BlockCheckObjectType, GlobalData_1.GlobalData.World, !1);
        r = (this.FyM(a, e, _, r, o, t); this.NyM(a, e.Actor, _, TRACE_KEY_BLOCK_OBJECT_BOX));
        return cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_BLOCK_OBJECT), r
    }
    FyM(e, _, r, o, t, a)
    {
        o = this.lgS(o, t, a), e.ActorsToIgnore.Empty(), e.ActorsToIgnore.Add(_.Actor), e.ActorsToIgnore.Add(r);
        e.HalfSizeX = a.BoxHalfSizeX;
        e.HalfSizeY = a.BoxHalfSizeY;
        e.HalfSizeZ = a.BoxHalfSizeZ, TraceElementCommon_1.TraceElementCommon.SetStartLocation(e, o), TraceElementCommon_1.TraceElementCommon.SetEndLocation(e, o);
        t = _.ActorRotationProxy.Yaw - a.ChairFrontYawOffset;
        TraceElementCommon_1.TraceElementCommon.SetBoxOrientation(e, Rotator_1.Rotator.Create(0, t, 0))
    }
    NyM(e, _, r, o)
    {
        var o = TraceElementCommon_1.TraceElementCommon.BoxTrace(e, o);
        t = e.HitResult;
        let a = !1;
        if (o && t?.bBlockingHit)
        {
            var i = t.Actors.Num();
            for (let e = 0; e < i;
                ++e)
            {
                var E = t.Actors.Get(e);
                if (E && E !== _ && E !== r)
                {
                    a = !0;
                    break
                }
            }
        }
        return e.ClearCacheData(), a
    }
    ApplyDebugResult(e)
    {
        this.egS = e;
        this.tgS && this.tgS.Valid() || (this.tgS = TimerSystem_1.TimerSystem.Forever(() =>
        {
            this._gS()
        }, CHAIR_DEBUG_DRAW_INTERVAL_MS))
    }
    StopDebugDraw()
    {
        this.tgS && (TimerSystem_1.TimerSystem.Remove(this.tgS); this.tgS = void 0);
        this.egS = void 0
    }
    _gS()
    {
        var e = this.egS;
        if (e)
        {
            var _, r, o, t;
            a = GlobalData_1.GlobalData.World;
            i = e.Success ? ColorUtils_1.ColorUtils.LinearWhite : ColorUtils_1.ColorUtils.LinearRed;
            e.GroundProbeLine && ([_, r] = e.GroundProbeLine, UE.KismetSystemLibrary.D_DrawDebugLine(a, _.ToUeVector(), r.ToUeVector(), i, CHAIR_DEBUG_DRAW_DURATION_S, CHAIR_DEBUG_DRAW_THICKNESS)), e.HasBox && UE.KismetSystemLibrary.D_DrawDebugBox(a, e.BoxCenter.ToUeVector(), e.BoxHalfExtent.ToUeVector(), i, Rotator_1.Rotator.Create(0, e.Yaw, 0).ToUeRotator(), CHAIR_DEBUG_DRAW_DURATION_S, CHAIR_DEBUG_DRAW_THICKNESS);
            for ([o, t] of e.DownRayLines) UE.KismetSystemLibrary.D_DrawDebugLine(a, o.ToUeVector(), t.ToUeVector(), i, CHAIR_DEBUG_DRAW_DURATION_S, CHAIR_DEBUG_DRAW_THICKNESS)
        }
    }
}(exports.ChairSummonEvaluator = ChairSummonEvaluator).DebugDraw = !1;
//# sourceMappingURL=ChairSummonEvaluator.js.map
