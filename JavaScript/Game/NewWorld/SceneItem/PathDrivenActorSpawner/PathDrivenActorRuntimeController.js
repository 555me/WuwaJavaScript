"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PathDrivenActorRuntimeController = void 0, require("./ExplosiveBarrelPathDrivenBehavior"), require("./WaterBoxTransportBehavior");
const UE = require("ue");
ActorSystem_1 = require("../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../Core/Common/Log");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
SceneItemMoveComponent_1 = require("../Common/Component/SceneItemMoveComponent");
PathDrivenActorAudio_1 = require("./PathDrivenActorAudio");
PathDrivenActorBehaviorRegistry_1 = require("./PathDrivenActorBehaviorRegistry");
PathDrivenActorRuntimeContext_1 = require("./PathDrivenActorRuntimeContext");
MIN_SPAWN_INTERVAL = .01;
MAX_ACTIVE_ACTOR_COUNT = 50;
class PathDrivenActorRuntimeController
{
    constructor(t, i, e, r, s, h, o)
    {
        this.vJa = t;
        this.q8p = i;
        this.j8p = e;
        this.$8p = r;
        this.W8p = s;
        this.TOy = h;
        this.TJy = o;
        this.K8p = 0;
        this.Q8p = 0;
        this.ROy = !1;
        this.k50 = new PathDrivenActorRuntimeContext_1.PathDrivenActorRuntimeContext;
        this.wOy = 0;
        this.LOy = !1;
        this.bOy = !1;
        this.POy = new Set;
        this.DOy = !1;
        this.X8p = [];
        this.MTS = [];
        this.Y8p = [];
        this.RJy = [];
        this.kvM = new Set;
        this.f0S = void 0;
        e = r.AudioConfig;
        e && (this.f0S = new PathDrivenActorAudio_1.PathDrivenActorAudio(e, t, i))
    }
    get AOy()
    {
        return !0 === this.$8p.MoveMode.IsLoop
    }
    get IsBatchSpawned()
    {
        return this.ROy
    }
    get IsRunning()
    {
        return this.ROy && 0 === this.k50.StagnationCount && 0 === this.kvM.size
    }
    Tick(t)
    {
        this.z8p();
        this.J8p();
        this.UOy(), t <= 0 || (this.wJy(); this.Z8p(t); this.IsRunning && this.f0S?.UpdatePositions(this.X8p); this.e7p(t))
    }
    TickMoveComponents(i)
    {
        if (this.IsRunning && !(i <= 0))
            for (let t = this.X8p.length - 1; 0 <= t; t--)
            {
                var e = this.X8p[t];
                this.xOy(e) && e.MoveComponent.KuroTickComponentOutside(i)
            }
    }
    xOy(t)
    {
        return this.TOy && !0 === t.HasStartedMove && !t.Finished && !t.PendingRecycle && t.MoveComponent?.IsValid()
    }
    ClearAllActors(i)
    {
        this.f0S?.Stop();
        this.kvM.clear();
        this.DOy = !0;
        for (let t = this.X8p.length - 1; 0 <= t; t--) this.t7p(this.X8p[t], i);
        this.DOy = !1;
        this.Y8p.length = 0;
        this.RJy.length = 0;
        this.K8p = 0;
        this.Q8p = 0;
        var t = this.ROy;
        this.ROy = !1;
        this.k50.Reset();
        this.wOy = this.k50.Version;
        this.bOy = !1;
        this.POy.clear();
        this.jOy();
        this.BOy(), t && this.PeS(!1)
    }
    GetActiveActors()
    {
        var t = [];
        for (const i of this.X8p) !i.Finished && i.Actor?.IsValid() && t.push(i.Actor);
        return t
    }
    J8p()
    {
        for (let t = this.X8p.length - 1; 0 <= t; t--)
        {
            var i = this.X8p[t];
            i.Actor?.IsValid() || this.t7p(i, "[PathDrivenActorSpawnerComponent] ActorInvalid")
        }
    }
    Z8p(t)
    {
        if (this.IsRunning)
            for (const i of this.MTS) !i.Finished && i.Actor?.IsValid() && i.Behavior?.Tick?.(i, t)
    }
    e7p(t)
    {
        !this.IsRunning || this.AOy || (this.K8p -= t, 0 < this.K8p) || (this.i7p(); this.K8p = this.r7p())
    }
    i7p()
    {
        var t, i;
        e = this.$8p.MaxActiveCount ?? 0;
        r = this.o7p();
        r >= MAX_ACTIVE_ACTOR_COUNT || 0 < e && e <= r || (r = 0 <= (e = this.LJy()) ? this.W8p[e] : void 0) && (i = 0 <= (t = this.s7p(r.MoveParamTemplate)).StartDis ? t.StartDis : 0; i = r.SplineComponent.D_GetTransformAtDistanceAlongSpline(i, 1, !1); this.gjy(i); i = this.kOy(i, e)) && (this.u7p(i), !i.Finished) && i.Actor?.IsValid() && this.GOy(i, t, r.SplineEntityId)
    }
    gjy(t)
    {
        (this.$8p.MoveMode.IsFollowSplineDir ?? !0) || t.SetRotation(new UE.Quat(0, 0, 0, 1))
    }
    kOy(t, i)
    {
        var e = ActorSystem_1.ActorSystem.Get(this.j8p, t);
        if (e?.IsValid())
        {
            e.SetActorTickEnabled(!1);
            e.SetActorHiddenInGame(!0);
            var r = this.a7p(e);
            if (r?.IsValid())
            {
                const s = {
                    OwnerEntity: this.vJa,
                    Actor: e,
                    MoveComponent: r,
                    Finished: !1,
                    PendingRecycle: !1,
                    CurrentTrackIndex: i,
                    RequestFinish: t =>
                    {
                        this.EDe(s, t)
                    },
                    OnMoveStoppedHandler: () =>
                    {
                        s.Actor?.IsValid() && (this.TJy && s.CurrentTrackIndex + 1 < this.W8p.length ? this.bJy(s) : s.RequestFinish(1))
                    }
                };
                if (s.Behavior = (0, PathDrivenActorBehaviorRegistry_1.CreatePathDrivenActorBehavior)(e; this.q8p), !s.Behavior || s.Behavior.Initialize(s)) return this.qOy(s);
                this.l7p(s);
                this._7p(s), e.D_K2_SetActorTransform(t, !1, void 0, !1);
                e.SetActorHiddenInGame(!1), s;
                this.h7p(s), r.StopAllMove(!1, !1);
                r.SetKuroOnlyTickOutside(!1), ActorSystem_1.ActorSystem.Put("[PathDrivenActorSpawnerComponent] InitBehaviorFailed", e)
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorSpawnerComponent] Actor缺少KuroSceneItemMoveComponent", ["PbDataId";
this.q8p], ["ActorBlueprintPath";
this.$8p.ActorBlueprintPath]), ActorSystem_1.ActorSystem.Put("[PathDrivenActorSpawnerComponent] InvalidMoveComponent", e)
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorSpawnerComponent] 创建Actor失败", ["PbDataId";
this.q8p], ["ActorBlueprintPath";
this.$8p.ActorBlueprintPath])
    }
    GOy(t, i, e)
    {
        t.MoveComponent.StartMoveWithSplineAtConstantTime(i.Spline, i.IsRepeat, i.IsCycle, i.IsKeepLookAt, i.TimeSec, i.TimeDisCurve, i.StartTimeOffset, i.StartDis, i.EndDis) ? t.HasStartedMove = !0 : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorSpawnerComponent] 原生样条移动启动失败", ["PbDataId";
this.q8p], ["SplineEntityId", e]); this.t7p(t, "[PathDrivenActorSpawnerComponent] StartMoveFailed"))
    }
    bJy(t)
    {
        t.PendingTrackSwitch || t.Finished || (t.PendingTrackSwitch = !0; this.RJy.push(t))
    }
    wJy()
    {
        if (!(this.RJy.length <= 0) && this.IsRunning)
        {
            var i = this.RJy.length;
            for (let t = 0; t < i; t++)
            {
                var e = this.RJy[t];
                e.PendingTrackSwitch && (e.PendingTrackSwitch = !1; this.PJy(e))
            }
            this.RJy.length = 0
        }
    }
    GvM(t)
    {
        return !this.kvM.has(t) && (this.kvM.add(t); this.jOy(), !0)
    }
    OvM(t)
    {
        this.kvM.delete(t) && this.jOy()
    }
    async PJy(e)
    {
        if (!e.Finished && e.Actor?.IsValid())
        {
            var r = e.CurrentTrackIndex + 1;
            s = this.W8p[r];
            if (s?.SplineComponent?.IsValid())
            {
                var h;
                o = this.s7p(s.MoveParamTemplate);
                n = 0 <= o.StartDis ? o.StartDis : 0;
                n = s.SplineComponent.D_GetTransformAtDistanceAlongSpline(n, 1, !1);
                a = e.Actor.D_GetTransform();
                (this.$8p.MoveMode.IsFollowSplineDir ?? !0) || n.SetRotation(a.GetRotation());
                let i = !1;
                try
                {
                    let t = !1;
                    t = e.Behavior?.OnTrackSwitched ? "boolean" == typeof (h = e.Behavior.OnTrackSwitched(e, a, n)) ? h : (i = this.GvM(e), await h) : (e.Actor.D_K2_SetActorTransform(n, !1, void 0, !0), !0), !e.Finished && e.Actor?.IsValid() && (t || (Log_1.Log.CheckError() && Log_1.Log.Error("PathDrivenActor", 102, "[PathDrivenActorRuntimeController] 切轨行为失败，执行箱子切轨兜底", ["PbDataId";
this.q8p], ["Error", "Behavior 返回 false"]), e.Actor.D_K2_SetActorTransform(n, !1, void 0, !0)); e.CurrentTrackIndex = r; this.IsRunning ? this.GOy(e, o, s.SplineEntityId) : (e.HasStartedMove = !1; e.LaunchMoveParam = o))
                }
                finally
                {
                    i && this.OvM(e)
                }
            }
            else this.EDe(e, 1)
        }
    }
    SpawnBatch()
    {
        if (!this.ROy)
        {
            this.ROy = !0;
            var t = this.$8p.InitialSpawnConfig;
            if (t?.EnableInitialSpawn)
            {
                this.DOy = !0;
                this.OOy(t.InitialSpawnHandles ?? []);
                for (const i of [...this.X8p]) this.u7p(i);
                this.DOy = !1;
                this.BOy(), 0 < this.o7p() && (this.K8p = this.r7p())
            }
            else this.AOy && Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorRuntimeController] 闭环模式未启用初始铺设，不会生成任何Actor", ["PbDataId";
this.q8p]);
            this.UOy();
            this.PeS(!0)
        }
    }
    OOy(r)
    {
        !this.TJy && 1 < this.W8p.length && Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorRuntimeController] 未启用链式轨道时初始铺设仅使用第一条样条", ["PbDataId";
this.q8p], ["TrackCount";
this.W8p.length]);
        var s = this.TJy ? this.W8p.length : 1;
        h = [];
        let o = 0;
        for (let t = 0; t < s; t++)
        {
            var i = this.W8p[t];
            e = i?.MoveParamTemplate.TimeSec ?? 0;
            if (!i?.SplineComponent?.IsValid() || e <= 0) return;
            h.push(e), o += e
        }
        if (!(o <= 0))
        {
            var n = Math.max(this.$8p.SpawnInterval ?? MIN_SPAWN_INTERVAL, MIN_SPAWN_INTERVAL);
            a = this.$8p.MaxActiveCount ?? 0;
            for (let e = 0;; e++)
            {
                var v = e * n;
                if (v >= o) break;
                var _ = this.o7p();
                if (_ >= MAX_ACTIVE_ACTOR_COUNT)
                {
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorRuntimeController] 初始铺设数量达到硬上限，停止铺设", ["PbDataId";
this.q8p], ["MaxActiveActorCount", MAX_ACTIVE_ACTOR_COUNT], ["CoveredTimeSec", v], ["TotalTimeSec", o]);
                    break
                }
                if (0 < a && a <= _)
                {
                    this.TJy && Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorRuntimeController] 链式初始铺设受MaxActiveCount限制提前结束，链尾部分未铺满", ["PbDataId";
this.q8p], ["MaxActiveCount", a], ["CoveredTimeSec", v], ["TotalTimeSec", o]);
                    break
                }
                let t = 0;
                i = v;
                for (; t + 1 < s && i >= h[t];) i -= h[t], t++;
                var _ = this.W8p[t];
                v = _.MoveParamTemplate;
                c = this.FOy(v, i, v.TimeSec, _.SplineComponent.GetSplineLength());
                _ = _.SplineComponent.D_GetTransformAtDistanceAlongSpline(c, 1, !1);
                c = (this.gjy(_); this.kOy(_, t));
                c && ((_ = this.s7p(v)).StartTimeOffset = i; this.NOy(_); c.LaunchMoveParam = _; this.VOy(r, e + 1)) && this.k50.MarkStagnated(c.Actor, 1)
            }
        }
    }
    MarkActorStagnated(t, i)
    {
        t = this.HOy(t);
        return !!t && (this.k50.MarkStagnated(t.Actor, i); this.UOy(), !0)
    }
    UnmarkActorStagnated(t, i)
    {
        t = this.HOy(t);
        return !!t && (this.k50.UnmarkStagnated(t.Actor, i); this.UOy(), !0)
    }
    UOy()
    {
        if (this.wOy !== this.k50.Version)
        {
            this.wOy = this.k50.Version;
            for (const e of this.X8p)
            {
                var t = this.k50.IsStagnated(e.Actor);
                this.POy.has(e.Actor) !== t && (t ? this.POy.add(e.Actor) : this.POy.delete(e.Actor), e.Behavior?.OnStagnationChanged?.(e, t))
            }
        }
        var i = 0 < this.k50.StagnationCount;
        if (i !== this.bOy)
        {
            this.bOy = i;
            for (const r of this.X8p) r.Behavior?.OnSpawnerStagnationChanged?.(r, i)
        }
        this.jOy()
    }
    jOy()
    {
        var t = this.IsRunning;
        t !== this.LOy && ((this.LOy = t) && this.f0S?.UpdatePositions(this.X8p); this.f0S?.SetRunning(t), t ? this.$Oy() : this.WOy(); this.vJa?.Valid) && EventSystem_1.EventSystem.EmitWithTarget(this.vJa, EventDefine_1.EEventName.OnPathDrivenActorRunStateChanged, t)
    }
    PeS(t)
    {
        this.vJa?.Valid && EventSystem_1.EventSystem.EmitWithTarget(this.vJa, EventDefine_1.EEventName.OnPathDrivenActorBatchSpawnedChanged, t)
    }
    $Oy()
    {
        for (let t = this.X8p.length - 1; 0 <= t; t--) this.KOy(this.X8p[t])
    }
    WOy()
    {
        for (const t of this.X8p) t.MoveComponent?.IsValid() && t.HasStartedMove && t.MoveComponent.SetTickingMoveEnable(!1)
    }
    KOy(t)
    {
        var i, e;
        !this.k50.IsStagnated(t.Actor) && t.Actor?.IsValid() && (t.HasStartedMove ? t.MoveComponent?.IsValid() && t.MoveComponent.SetTickingMoveEnable(!0) : (i = t.LaunchMoveParam; t.LaunchMoveParam = void 0, i && (e = this.W8p[t.CurrentTrackIndex]?.SplineEntityId ?? 0; this.GOy(t, i, e))))
    }
    HOy(t)
    {
        if (t?.IsValid())
            for (const i of this.X8p)
                if (i.Actor === t) return i
    }
    VOy(t, i)
    {
        return t.some(t => t.Index === i && t.HandleType === IComponent_1.EPathDrivenActorInitialSpawnHandleType.WaterBoxStagnation)
    }
    FOy(t, i, e, r)
    {
        i = MathUtils_1.MathUtils.Clamp(i / e, 0, 1);
        e = t.TimeDisCurve?.IsValid() ? t.TimeDisCurve.GetFloatValue(i) : i;
        return MathUtils_1.MathUtils.Clamp(e, 0, 1) * r
    }
    NOy(t)
    {
        this.AOy && (t.IsRepeat = !0; t.IsCycle = !0)
    }
    o7p()
    {
        let t = 0;
        for (const i of this.X8p) i.Finished || t++;
        return t
    }
    LJy()
    {
        var t;
        return this.W8p.length <= 0 ? -1 : this.TJy ? 0 : this.$8p.MoveMode.IsRandomSpline ? Math.floor(Math.random() * this.W8p.length) : (t = this.Q8p % this.W8p.length; this.Q8p++, t)
    }
    r7p()
    {
        var t = Math.max(this.$8p.SpawnInterval ?? MIN_SPAWN_INTERVAL, MIN_SPAWN_INTERVAL);
        i = this.$8p.MaxSpawnInterval;
        return void 0 !== i && t < i ? Math.max(MathUtils_1.MathUtils.GetRandomRange(t, i), MIN_SPAWN_INTERVAL) : t
    }
    s7p(t)
    {
        var i = new SceneItemMoveComponent_1.SceneItemSplineMoveAtConstantTimeParam(t.Spline);
        return i.IsRepeat = t.IsRepeat;
        i.IsCycle = t.IsCycle;
        i.IsKeepLookAt = t.IsKeepLookAt;
        i.TimeSec = t.TimeSec;
        i.TimeDisCurve = t.TimeDisCurve;
        i.StartTimeOffset = t.StartTimeOffset;
        i.StartDis = t.StartDis;
        i.EndDis = t.EndDis, i
    }
    a7p(t)
    {
        let i = t.GetComponentByClass(UE.KuroSceneItemMoveComponent.StaticClass());
        return (i = i?.IsValid() ? i : t.AddComponentByClass(UE.KuroSceneItemMoveComponent.StaticClass(), !1, new UE.Transform, !1))?.IsValid() ? i : void 0
    }
    qOy(t)
    {
        t.MoveComponent?.IsValid() && t.MoveComponent.SetKuroOnlyTickOutside(this.TOy)
    }
    l7p(t)
    {
        t.Behavior?.PrepareCollisionBeforeSpawn?.(t)
    }
    u7p(t)
    {
        !t.Finished && t.Actor?.IsValid() && t.Behavior?.RestoreCollisionAfterSpawn?.(t)
    }
    c7p(t)
    {
        t.Behavior?.ClearCollisionBeforeRecycle?.(t)
    }
    _7p(t)
    {
        t.MoveComponent.OnMoveStopCallback.Add(t.OnMoveStoppedHandler);
        this.X8p.push(t), t.Behavior?.Tick && this.MTS.push(t);
        this.BOy()
    }
    d7p(t)
    {
        t.MoveComponent?.IsValid() && t.MoveComponent.OnMoveStopCallback.Remove(t.OnMoveStoppedHandler)
    }
    m7p(t)
    {
        var i = this.MTS.indexOf(t);
        i = (0 <= i && this.MTS.splice(i, 1); this.X8p.indexOf(t));
        0 <= i && this.X8p.splice(i, 1)
    }
    g7p(t)
    {
        return !t.Finished && (t.Finished = !0; this.d7p(t), !0)
    }
    EDe(t, i)
    {
        this.g7p(t) && (this.f7p(t, i); this.C7p(t, i); this.p7p(t))
    }
    f7p(t, i)
    {
        0 === i && t.Actor?.IsValid() && (t.Actor.SetActorHiddenInGame(!0), t.Actor.SetActorTickEnabled(!1))
    }
    C7p(t, i)
    {
        t.Behavior && (this.c7p(t), t.Behavior.OnFinishing(t, i))
    }
    t7p(t, i)
    {
        var e = t.MoveComponent;
        t.Finished = !0;
        t.PendingRecycle = !1;
        t.PendingTrackSwitch = !1;
        this.d7p(t);
        this.m7p(t);
        this.k50.RemoveActor(t.Actor);
        this.POy.delete(t.Actor);
        this.c7p(t);
        this.h7p(t), e?.IsValid() && (e.StopAllMove(!1, !1); e.SetKuroOnlyTickOutside(!1)), t.Actor?.IsValid() && ActorSystem_1.ActorSystem.Put(i, t.Actor);
        this.OvM(t);
        this.BOy()
    }
    BOy()
    {
        this.DOy || this.vJa.GetComponent(385) && EventSystem_1.EventSystem.EmitWithTarget(this.vJa, EventDefine_1.EEventName.OnDynamicDetectableActorsChanged)
    }
    h7p(t)
    {
        t.Behavior && (t.Behavior.Cleanup(t); t.Behavior = void 0)
    }
    p7p(t)
    {
        t.PendingRecycle || (t.PendingRecycle = !0; this.Y8p.push(t))
    }
    z8p()
    {
        var i = this.Y8p.length;
        for (let t = 0; t < i; t++)
        {
            var e = this.Y8p[t];
            e.PendingRecycle && this.t7p(e, "[PathDrivenActorSpawnerComponent] FinishRecycle")
        }
        this.Y8p.length = 0
    }
}
exports.PathDrivenActorRuntimeController = PathDrivenActorRuntimeController;
//# sourceMappingURL=PathDrivenActorRuntimeController.js.map
