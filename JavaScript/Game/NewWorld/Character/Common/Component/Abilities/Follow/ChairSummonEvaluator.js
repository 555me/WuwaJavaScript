"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChairSummonEvaluator = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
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
TRACE_KEY_BOX = "ChairSummon.Box";
PERF_TAG_EVALUATE = "ChairSummon.Evaluate";
PERF_TAG_DOWN_RAY = "ChairSummon.Trace.DownRay";
PERF_TAG_BOX = "ChairSummon.Trace.Box";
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
    Evaluate(e, r)
    {
        cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_EVALUATE);
        e = this.igS(e, r);
        return cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_EVALUATE), e
    }
    igS(e, r)
    {
        var _ = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        o = _?.GetComponent(3);
        _ = _?.GetComponent(196);
        e = e.GetComponent(1);
        return o && _ && e ? (e = Vector_1.Vector.Create(_.GravityUp); this.rgS(o, e, r)) : ((_ = this.ogS()).FailReason = "缺少玩家或椅子的组件(ActorComponent/MoveComponent)", _)
    }
    rgS(e, r, _)
    {
        var o = this.ogS();
        t = (o.Yaw = e.ActorRotationProxy.Yaw - _.ChairFrontYawOffset, Vector_1.Vector.Create(e.ActorLocationProxy)), [a, i] = (0, SkillBehaviorMisc_1.traceGroundWithGravity)(e, t, !1);
        return a && i ? (a = Vector_1.Vector.Create(i), (i = Vector_1.Vector.Create(r)).MultiplyEqual(e.ScaledHalfHeight), a.SubtractionEqual(i), ChairSummonEvaluator.DebugDraw && (o.GroundProbeLine = [Vector_1.Vector.Create(t), Vector_1.Vector.Create(a)]), (t = Vector_1.Vector.Create(e.ActorLocationProxy)).SubtractionEqual(i), (i = Vector_1.Vector.Create(a)).SubtractionEqual(t), (t = i.DotProduct(r)) > _.MaxSummonHeightUp ? o.FailReason = "落点比玩家高出过多(防坐下卡点)" : t < -_.MaxSummonHeightDown ? o.FailReason = "落点比玩家低出过多(悬崖下/深坑)" : (this.ngS(o, e, a, r, _), ChairSummonEvaluator.DebugDraw && this.sgS(o, a, r, _), (i = this.agS(e, r, _, o)) ? o.FailReason = i : this.hgS(e, a, r, _) ? o.FailReason = "椅子占用空间被阻挡(嵌墙/卡实体)" : (t = Vector_1.Vector.Create(a), (i = Vector_1.Vector.Create(r)).MultiplyEqual(_.SummonHeightOffset), t.AdditionEqual(i), o.FinalLocation.Set(t.X, t.Y, t.Z); o.Success = !0))) : o.FailReason = "地检未命中地面", o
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
    lgS(e, r, _)
    {
        r = Vector_1.Vector.Create(r);
        return r.MultiplyEqual(_.SummonHeightOffset + _.BoxCenterOffsetZ), r.AdditionEqual(e), r
    }
    sgS(e, r, _, o)
    {
        r = this.lgS(r, _, o);
        e.HasBox = !0, e.BoxCenter.Set(r.X, r.Y, r.Z), e.BoxHalfExtent.Set(o.BoxHalfSizeX, o.BoxHalfSizeY, o.BoxHalfSizeZ)
    }
    ngS(e, r, _, o, t)
    {
        var a, i;
        r = (r.ActorRotationProxy.Yaw - t.ChairFrontYawOffset) * Math.PI / 180;
        l = Math.cos(r);
        r = Math.sin(r);
        n = Vector_1.Vector.Create(l, r, 0);
        m = Vector_1.Vector.Create(-r, l, 0);
        E = t.SummonHeightOffset + t.BoxCenterOffsetZ + t.BoxHalfSizeZ;
        R = t.GroundProbeDepth;
        r = [[0, 0], ...CHAIR_CORNER_SIGNS];
        e.DownRayLines = [];
        for ([a, i] of r)
        {
            var c = Vector_1.Vector.Create(_);
            s = (0 === a && 0 === i || ((s = Vector_1.Vector.Create(n)).MultiplyEqual(a * t.BoxHalfSizeX), (u = Vector_1.Vector.Create(m)).MultiplyEqual(i * t.BoxHalfSizeY), c.AdditionEqual(s), c.AdditionEqual(u)), Vector_1.Vector.Create(o));
            u = (s.MultiplyEqual(E), s.AdditionEqual(c), Vector_1.Vector.Create(o));
            u.MultiplyEqual(-R), u.AdditionEqual(c), e.DownRayLines.push([s, u])
        }
    }
    agS(e, r, _, o)
    {
        cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_DOWN_RAY);
        var t, a;
        i = ModelManager_1.ModelManager.TraceElementModel.GetTraceTypeElement(UE.TraceLineElement.StaticClass(), QueryTypeDefine_1.KuroTraceTypeQuery.AcrossBlock, GlobalData_1.GlobalData.World);
        let l = Number.POSITIVE_INFINITY;
        n = Number.NEGATIVE_INFINITY;
        m = void 0;
        for ([t, a] of o.DownRayLines)
        {
            i.ActorsToIgnore.Empty(), i.ActorsToIgnore.Add(e.Actor), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, a);
            var E = TraceElementCommon_1.TraceElementCommon.LineTrace(i, TRACE_KEY_DOWN_RAY);
            R = i.HitResult;
            if (!E || !R?.bBlockingHit)
            {
                i.ClearCacheData();
                m = "向下五点射线: 存在未命中地面的点(悬空)";
                break
            }
            E = Vector_1.Vector.Create();
            R = (TraceElementCommon_1.TraceElementCommon.GetHitLocation(R, 0, E), E.DotProduct(r));
            R < l && (l = R), R > n && (n = R), i.ClearCacheData()
        }
        return void 0 === m && n - l > _.GroundFlatTolerance && (m = "向下五点射线: 地面不平整(五点高度差过大)"), cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_DOWN_RAY), m
    }
    hgS(r, e, _, o)
    {
        cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_BOX);
        var e = this.lgS(e, _, o);
        _ = ModelManager_1.ModelManager.TraceElementModel.GetTraceTypeElement(UE.TraceBoxElement.StaticClass(), QueryTypeDefine_1.KuroTraceTypeQuery.AcrossBlock, GlobalData_1.GlobalData.World, !1);
        e = (_.ActorsToIgnore.Empty(), _.ActorsToIgnore.Add(r.Actor); _.HalfSizeX = o.BoxHalfSizeX; _.HalfSizeY = o.BoxHalfSizeY; _.HalfSizeZ = o.BoxHalfSizeZ, TraceElementCommon_1.TraceElementCommon.SetStartLocation(_, e), TraceElementCommon_1.TraceElementCommon.SetEndLocation(_, e), r.ActorRotationProxy.Yaw - o.ChairFrontYawOffset);
        o = (TraceElementCommon_1.TraceElementCommon.SetBoxOrientation(_, Rotator_1.Rotator.Create(0, e, 0)), TraceElementCommon_1.TraceElementCommon.BoxTrace(_, TRACE_KEY_BOX));
        t = _.HitResult;
        let a = !1;
        if (o && t?.bBlockingHit)
        {
            var i = t.Actors.Num();
            for (let e = 0; e < i;
                ++e)
            {
                var l = t.Actors.Get(e);
                if (l && l !== r.Actor)
                {
                    a = !0;
                    break
                }
            }
        }
        return _.ClearCacheData(), cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_BOX), a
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
            var r, _, o, t;
            a = GlobalData_1.GlobalData.World;
            i = e.Success ? ColorUtils_1.ColorUtils.LinearWhite : ColorUtils_1.ColorUtils.LinearRed;
            e.GroundProbeLine && ([r, _] = e.GroundProbeLine, UE.KismetSystemLibrary.D_DrawDebugLine(a, r.ToUeVector(), _.ToUeVector(), i, CHAIR_DEBUG_DRAW_DURATION_S, CHAIR_DEBUG_DRAW_THICKNESS)), e.HasBox && UE.KismetSystemLibrary.D_DrawDebugBox(a, e.BoxCenter.ToUeVector(), e.BoxHalfExtent.ToUeVector(), i, Rotator_1.Rotator.Create(0, e.Yaw, 0).ToUeRotator(), CHAIR_DEBUG_DRAW_DURATION_S, CHAIR_DEBUG_DRAW_THICKNESS);
            for ([o, t] of e.DownRayLines) UE.KismetSystemLibrary.D_DrawDebugLine(a, o.ToUeVector(), t.ToUeVector(), i, CHAIR_DEBUG_DRAW_DURATION_S, CHAIR_DEBUG_DRAW_THICKNESS)
        }
    }
}(exports.ChairSummonEvaluator = ChairSummonEvaluator).DebugDraw = !1;
//# sourceMappingURL=ChairSummonEvaluator.js.map
