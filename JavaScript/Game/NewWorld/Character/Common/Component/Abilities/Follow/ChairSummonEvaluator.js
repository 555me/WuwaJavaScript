"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChairSummonEvaluator = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../../../../Core/Define/QueryTypeDefine");
Rotator_1 = require("../../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
TraceElementCommon_1 = require("../../../../../../../Core/Utils/TraceElementCommon");
GlobalData_1 = require("../../../../../../GlobalData");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
SkillBehaviorMisc_1 = require("../../Skill/SkillBehavior/SkillBehaviorMisc");
TRACE_KEY_DOWN_RAY = "ChairSummon.DownRay";
TRACE_KEY_WATER = "ChairSummon.Water";
TRACE_KEY_BLOCK_TRACE_BOX = "ChairSummon.BlockTraceBox";
TRACE_KEY_BLOCK_OBJECT_BOX = "ChairSummon.BlockObjectBox";
TRACE_KEY_BLOCK_PROFILE_BOX = "ChairSummon.BlockProfileBox";
BLOCK_BOX_TRACE_HALF_DISTANCE = .5;
WATER_PROBE_END_TOLERANCE = 1;
PERF_TAG_EVALUATE = "ChairSummon.Evaluate";
PERF_TAG_DOWN_RAY = "ChairSummon.Trace.DownRay";
PERF_TAG_WATER = "ChairSummon.Trace.Water";
PERF_TAG_BLOCK_TRACE = "ChairSummon.Trace.BlockTrace";
PERF_TAG_BLOCK_OBJECT = "ChairSummon.Trace.BlockObject";
PERF_TAG_BLOCK_PROFILE = "ChairSummon.Trace.BlockProfile";
CHAIR_CORNER_SIGNS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
class ChairSummonEvaluator
{
    constructor()
    {
        this.g7M = void 0;
        this.f7M = void 0;
        this.C7M = void 0;
        this.p7M = void 0;
        this.v7M = void 0
    }
    static SetDebugDraw(e; r = 5)
    {
        this.DebugDraw = e;
        this.DebugDrawDuration = e ? r : 0
    }
    Evaluate(e, r)
    {
        cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_EVALUATE);
        e = this.VTS(e, r);
        return cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_EVALUATE), e
    }
    VTS(e, r)
    {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        o = t?.GetComponent(3);
        t = t?.GetComponent(197);
        e = e.GetComponent(1)?.Owner;
        return o && t && e ? (t = Vector_1.Vector.Create(t.GravityUp); this.HTS(o, e, t, r)) : ((o = this.jTS()).FailReason = "缺少玩家或椅子的组件(ActorComponent/MoveComponent)", o)
    }
    HTS(e, r, t, o)
    {
        var _;
        a = this.jTS();
        i = (a.Yaw = e.ActorRotationProxy.Yaw - o.ChairFrontYawOffset, Vector_1.Vector.Create(e.ActorLocationProxy)), [n, E] = (0, SkillBehaviorMisc_1.traceGroundWithGravity)(e, i, !1);
        return n && E ? (n = Vector_1.Vector.Create(E), (E = Vector_1.Vector.Create(t)).MultiplyEqual(e.ScaledHalfHeight), n.SubtractionEqual(E), (_ = Vector_1.Vector.Create(e.ActorLocationProxy)).SubtractionEqual(E), (E = Vector_1.Vector.Create(n)).SubtractionEqual(_), (_ = E.DotProduct(t)) > o.MaxSummonHeightUp ? a.FailReason = "落点比玩家高出过多(防坐下卡点)" : _ < -o.MaxSummonHeightDown ? a.FailReason = "落点比玩家低出过多(悬崖下/深坑)" : (E = this.fFM(e, r, i, n, t, o)) ? a.FailReason = E : (this.$TS(a, e, n, t, o), (_ = this.KTS(e, t, o, a)) ? a.FailReason = _ : this.CFM(e, r, n, t, o) ? a.FailReason = "椅子占用空间被阻挡(TraceType)" : this.pFM(e, r, n, t, o) ? a.FailReason = "椅子占用空间被阻挡(ObjectType)" : this.y7M(e, r, n, t, o) ? a.FailReason = "椅子占用空间被阻挡(Profile)" : (i = Vector_1.Vector.Create(n), (E = Vector_1.Vector.Create(t)).MultiplyEqual(o.SummonHeightOffset), i.AdditionEqual(E), a.FinalLocation.Set(i.X, i.Y, i.Z); a.Success = !0))) : a.FailReason = "地检未命中地面", a
    }
    fFM(r, t, o, _, a, i)
    {
        if (!(i.MaxWaterDepth <= 0))
        {
            cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_WATER);
            var n = this.v7M ??= new UE.TraceLineElement;
            t = (n.WorldContextObject = GlobalData_1.GlobalData.World; n.bIsSingle = !0; n.bIgnoreSelf = !0; n.bIsProfile = !1; n.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Water); this.S7M(n), n.ActorsToIgnore.Empty(), n.ActorsToIgnore.Add(r.Actor), n.ActorsToIgnore.Add(t), Vector_1.Vector.Create(a));
            r = (t.MultiplyEqual(r.ScaledHalfHeight), t.AdditionEqual(o), Vector_1.Vector.Create(a));
            o = (r.MultiplyEqual(-WATER_PROBE_END_TOLERANCE), r.AdditionEqual(_), TraceElementCommon_1.TraceElementCommon.SetStartLocation(n, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(n, r), TraceElementCommon_1.TraceElementCommon.LineTrace(n, TRACE_KEY_WATER));
            t = n.HitResult;
            let e = void 0;
            return o && t?.bBlockingHit && (r = Vector_1.Vector.Create(), TraceElementCommon_1.TraceElementCommon.GetHitLocation(t, 0, r), r.SubtractionEqual(_), r.DotProduct(a) > i.MaxWaterDepth) && (e = "水深超过椅子召唤上限"), n.ClearCacheData(!0), cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_WATER), e
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairSummonEvaluator] MaxWaterDepth 小于等于 0,跳过水深检测", ["MaxWaterDepth", i.MaxWaterDepth])
    }
    jTS()
    {
        return {
            Success: !1,
            FailReason: "",
            FinalLocation: Vector_1.Vector.Create(),
            Yaw: 0,
            DownRayLines: []
        }
    }
    XTS(e, r, t)
    {
        r = Vector_1.Vector.Create(r);
        return r.MultiplyEqual(t.SummonHeightOffset + t.BoxCenterOffsetZ), r.AdditionEqual(e), r
    }
    $TS(e, r, t, o, _)
    {
        var a, i;
        r = (r.ActorRotationProxy.Yaw - _.ChairFrontYawOffset) * Math.PI / 180;
        n = Math.cos(r);
        r = Math.sin(r);
        E = Vector_1.Vector.Create(n, r, 0);
        c = Vector_1.Vector.Create(-r, n, 0);
        l = _.SummonHeightOffset + _.BoxCenterOffsetZ + _.BoxHalfSizeZ;
        C = _.GroundProbeDepth;
        r = [[0, 0], ...CHAIR_CORNER_SIGNS];
        e.DownRayLines = [];
        for ([a, i] of r)
        {
            var m = Vector_1.Vector.Create(t);
            s = (0 === a && 0 === i || ((s = Vector_1.Vector.Create(E)).MultiplyEqual(a * _.BoxHalfSizeX), (h = Vector_1.Vector.Create(c)).MultiplyEqual(i * _.BoxHalfSizeY), m.AdditionEqual(s), m.AdditionEqual(h)), Vector_1.Vector.Create(o));
            h = (s.MultiplyEqual(l), s.AdditionEqual(m), Vector_1.Vector.Create(o));
            h.MultiplyEqual(-C), h.AdditionEqual(m), e.DownRayLines.push([s, h])
        }
    }
    KTS(e, r, t, o)
    {
        cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_DOWN_RAY);
        var _, a;
        i = this.g7M ??= new UE.TraceLineElement;
        i.WorldContextObject = GlobalData_1.GlobalData.World;
        i.bIsSingle = !0;
        i.bIgnoreSelf = !0;
        i.bIsProfile = !1;
        i.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Visible);
        this.S7M(i);
        let n = Number.POSITIVE_INFINITY;
        E = Number.NEGATIVE_INFINITY;
        c = void 0;
        for ([_, a] of o.DownRayLines)
        {
            i.ActorsToIgnore.Empty(), i.ActorsToIgnore.Add(e.Actor), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, _), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, a);
            var l = TraceElementCommon_1.TraceElementCommon.LineTrace(i, TRACE_KEY_DOWN_RAY);
            C = i.HitResult;
            if (!l || !C?.bBlockingHit)
            {
                i.ClearCacheData(!0);
                c = "向下五点射线: 存在未命中地面的点(悬空)";
                break
            }
            l = Vector_1.Vector.Create();
            C = (TraceElementCommon_1.TraceElementCommon.GetHitLocation(C, 0, l), l.DotProduct(r));
            C < n && (n = C), C > E && (E = C)
        }
        return void 0 === c && E - n > t.GroundFlatTolerance && (c = "向下五点射线: 地面不平整(五点高度差过大)"), i.ClearCacheData(!0), cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_DOWN_RAY), c
    }
    CFM(e, r, t, o, _)
    {
        if (!_.EnableBlockTraceCheck) return !1;
        cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_BLOCK_TRACE);
        var a = this.p7M ??= new UE.TraceBoxElement;
        a.WorldContextObject = GlobalData_1.GlobalData.World;
        a.bIsSingle = !0;
        a.bIgnoreSelf = !0;
        a.bIsProfile = !1;
        a.bTraceComplex = !1;
        a.SetTraceTypeQuery(_.BlockCheckTraceType);
        this.S7M(a);
        try
        {
            return this.vFM(a, e, r, t, o, _);
            this.yFM(a, e.Actor, r, TRACE_KEY_BLOCK_TRACE_BOX)
        }
        finally
        {
            a.ClearCacheData(!0), cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_BLOCK_TRACE)
        }
    }
    pFM(e, r, t, o, _)
    {
        if (!_.EnableBlockObjectCheck) return !1;
        if (0 === _.BlockCheckObjectTypes.length) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ChairSummonEvaluator] 已开启ObjectType检测,但BlockCheckObjectTypes为空"), !1;
        cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_BLOCK_OBJECT);
        var a = this.f7M ??= new UE.TraceBoxElement;
        i = (a.WorldContextObject = GlobalData_1.GlobalData.World; a.bIsSingle = !0; a.bIgnoreSelf = !0; a.bIsProfile = !1; a.bTraceComplex = !1, UE.NewArray(UE.BuiltinByte));
        for (const n of _.BlockCheckObjectTypes) i.Add(n);
        a.SetObjectTypesQuery((0, puerts_1.$ref)(i));
        this.S7M(a);
        try
        {
            return this.vFM(a, e, r, t, o, _);
            this.yFM(a, e.Actor, r, TRACE_KEY_BLOCK_OBJECT_BOX)
        }
        finally
        {
            a.ClearCacheData(!0), cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_BLOCK_OBJECT)
        }
    }
    y7M(e, r, t, o, _)
    {
        if (!_.EnableBlockProfileCheck) return !1;
        cpp_1.FKuroPerfSightHelper.BeginExtTag(PERF_TAG_BLOCK_PROFILE);
        var a = this.C7M ??= new UE.TraceBoxElement;
        a.WorldContextObject = GlobalData_1.GlobalData.World;
        a.bIsSingle = !0;
        a.bIgnoreSelf = !0;
        a.bIsProfile = !0;
        a.ProfileName = _.BlockCheckProfileName;
        a.bTraceComplex = !1;
        this.S7M(a);
        try
        {
            return this.vFM(a, e, r, t, o, _);
            this.yFM(a, e.Actor, r, TRACE_KEY_BLOCK_PROFILE_BOX)
        }
        finally
        {
            a.ClearCacheData(!0), cpp_1.FKuroPerfSightHelper.EndExtTag(PERF_TAG_BLOCK_PROFILE)
        }
    }
    vFM(e, r, t, o, _, a)
    {
        o = this.XTS(o, _, a), e.ActorsToIgnore.Empty(), e.ActorsToIgnore.Add(r.Actor), e.ActorsToIgnore.Add(t);
        e.HalfSizeX = a.BoxHalfSizeX;
        e.HalfSizeY = a.BoxHalfSizeY;
        e.HalfSizeZ = a.BoxHalfSizeZ;
        t = Vector_1.Vector.Create(_), t.MultiplyEqual(BLOCK_BOX_TRACE_HALF_DISTANCE);
        _ = Vector_1.Vector.Create(o), _.AdditionEqual(t);
        o = Vector_1.Vector.Create(o), o.SubtractionEqual(t), TraceElementCommon_1.TraceElementCommon.SetStartLocation(e, _), TraceElementCommon_1.TraceElementCommon.SetEndLocation(e, o);
        t = r.ActorRotationProxy.Yaw - a.ChairFrontYawOffset;
        TraceElementCommon_1.TraceElementCommon.SetBoxOrientation(e, Rotator_1.Rotator.Create(0, t, 0))
    }
    yFM(e, r, t, o)
    {
        var _ = TraceElementCommon_1.TraceElementCommon.BoxTrace(e, o);
        a = e.HitResult;
        if (!_ || !a?.bBlockingHit) return !1;
        var i = a.GetHitCount();
        let n = !1;
        for (let e = 0; e < i;
            ++e)
        {
            var E = a.Actors.Get(e);
            if (E && E !== r && E !== t)
            {
                if (n = !0, !ChairSummonEvaluator.DebugDraw) break;
                this.M7M(o, a, e)
            }
        }
        return n
    }
    M7M(e, r, t)
    {
        var o = r.Actors.Get(t);
        _ = r.Components.Get(t);
        if (o && _)
        {
            var a = r.ItemArray.Get(t);
            r = UE.KuroCollisionLibrary.GetBodyInstance(r, t);
            i = [];
            n = [];
            E = [];
            for (let e = 0; e < 33;
                ++e)
            {
                var c = e;
                switch (UE.KuroCollisionLibrary.GetCollisionResponseToChannel(_, c, a))
                {
                    case 2:
                        i.push(e);
                        break;
                    case 1:
                        n.push(e);
                        break;
                    case 0:
                        E.push(e)
                }
            }
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairSummonEvaluator] 椅子占用空间检测命中Actor", ["TraceKey", e], ["Actor", o], ["ActorName";
o.GetName()], ["ActorClass";
o.GetClass().GetName()], ["Component", _], ["ComponentName";
_.GetName()], ["HitItem", a], ["CollisionEnabled", r.CollisionEnabled], ["CollisionObjectType", r.ObjectType], ["BlockChannels", i.join(",")], ["OverlapChannels", n.join(",")], ["IgnoreChannels", E.join(",")])
        }
    }
    StopDebugDraw()
    {
        this.v7M?.SetDrawDebugTrace(0);
        this.g7M?.SetDrawDebugTrace(0);
        this.p7M?.SetDrawDebugTrace(0);
        this.f7M?.SetDrawDebugTrace(0);
        this.C7M?.SetDrawDebugTrace(0)
    }
    S7M(e)
    {
        ChairSummonEvaluator.DebugDraw ? ChairSummonEvaluator.DebugDrawDuration < 0 ? e.SetDrawDebugTrace(3) : (e.DrawTime = ChairSummonEvaluator.DebugDrawDuration; e.SetDrawDebugTrace(2)) : e.SetDrawDebugTrace(0)
    }
    Dispose()
    {
        this.StopDebugDraw();
        this.v7M?.Dispose();
        this.v7M = void 0;
        this.g7M?.Dispose();
        this.g7M = void 0;
        this.p7M?.Dispose();
        this.p7M = void 0;
        this.f7M?.Dispose();
        this.f7M = void 0;
        this.C7M?.Dispose();
        this.C7M = void 0
    }
}(exports.ChairSummonEvaluator = ChairSummonEvaluator).DebugDraw = !1;
ChairSummonEvaluator.DebugDrawDuration = 0;
//# sourceMappingURL=ChairSummonEvaluator.js.map
