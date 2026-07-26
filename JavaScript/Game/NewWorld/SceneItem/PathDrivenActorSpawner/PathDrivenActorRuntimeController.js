"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PathDrivenActorRuntimeController = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../Core/Common/Log");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
SceneItemMoveComponent_1 = require("../Common/Component/SceneItemMoveComponent");
PathDrivenActorBehavior_1 = require("./PathDrivenActorBehavior");
MIN_SPAWN_INTERVAL = .01;
class PathDrivenActorRuntimeController
{
    constructor(t, e, i, r, o)
    {
        this.vJa = t;
        this.q8p = e;
        this.j8p = i;
        this.$8p = r;
        this.W8p = o;
        this.K8p = 0;
        this.Q8p = 0;
        this.X8p = [];
        this.Y8p = []
    }
    Tick(t)
    {
        this.z8p();
        this.J8p(), t <= 0 || (this.Z8p(t); this.e7p(t))
    }
    ClearAllActors(e)
    {
        for (let t = this.X8p.length - 1; 0 <= t; t--) this.t7p(this.X8p[t], e);
        this.Y8p.length = 0;
        this.K8p = 0;
        this.Q8p = 0
    }
    J8p()
    {
        for (let t = this.X8p.length - 1; 0 <= t; t--)
        {
            var e = this.X8p[t];
            e.Actor?.IsValid() || this.t7p(e, "[PathDrivenActorSpawnerComponent] ActorInvalid")
        }
    }
    Z8p(e)
    {
        for (let t = 0; t < this.X8p.length; t++)
        {
            var i = this.X8p[t];
            !i.Finished && i.Actor?.IsValid() && i.Behavior?.Tick(i, e)
        }
    }
    e7p(t)
    {
        this.K8p -= t, 0 < this.K8p || (this.i7p(); this.K8p = this.r7p())
    }
    i7p()
    {
        var t = this.$8p.MaxActiveCount ?? 0;
        if (!(0 < t && this.o7p() >= t))
        {
            t = this.n7p();
            if (t)
            {
                var e = this.s7p(t.MoveParamTemplate);
                i = 0 <= e.StartDis ? e.StartDis : 0;
                i = t.SplineComponent.D_GetTransformAtDistanceAlongSpline(i, 1, !1);
                r = ActorSystem_1.ActorSystem.Get(this.j8p, i);
                if (r?.IsValid())
                {
                    r.SetActorTickEnabled(!1);
                    r.SetActorHiddenInGame(!0);
                    var o = this.a7p(r);
                    if (o?.IsValid())
                    {
                        const n = {
                            OwnerEntity: this.vJa,
                            Actor: r,
                            MoveComponent: o,
                            Finished: !1,
                            PendingRecycle: !1,
                            RequestFinish: t =>
                            {
                                this.EDe(n, t)
                            },
                            OnMoveStoppedHandler: () =>
                            {
                                n.Actor?.IsValid() && n.RequestFinish(1)
                            }
                        };
                        n.Behavior = (0, PathDrivenActorBehavior_1.CreatePathDrivenActorBehavior)(r; this.q8p), n.Behavior && !n.Behavior.Initialize(n) ? (this.h7p(n), o.StopAllMove(!1, !1), ActorSystem_1.ActorSystem.Put("[PathDrivenActorSpawnerComponent] InitBehaviorFailed", r)) : (this.l7p(n); this._7p(n), r.D_K2_SetActorTransform(i, !1, void 0, !1); r.SetActorHiddenInGame(!1); r.SetActorTickEnabled(!0), o.StartMoveWithSplineAtConstantTime(e.Spline, e.IsRepeat, e.IsCycle, e.IsKeepLookAt, e.TimeSec, e.TimeDisCurve, e.StartTimeOffset, e.StartDis, e.EndDis) ? this.u7p(n) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 101, "[PathDrivenActorSpawnerComponent] 原生样条移动启动失败", ["PbDataId";
this.q8p], ["SplineEntityId", t.SplineEntityId]); this.t7p(n, "[PathDrivenActorSpawnerComponent] StartMoveFailed")))
                    }
                    else Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 101, "[PathDrivenActorSpawnerComponent] Actor缺少KuroSceneItemMoveComponent", ["PbDataId";
this.q8p], ["ActorBlueprintPath";
this.$8p.ActorBlueprintPath]), ActorSystem_1.ActorSystem.Put("[PathDrivenActorSpawnerComponent] InvalidMoveComponent", r)
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 101, "[PathDrivenActorSpawnerComponent] 创建Actor失败", ["PbDataId";
this.q8p], ["ActorBlueprintPath";
this.$8p.ActorBlueprintPath])
            }
        }
    }
    o7p()
    {
        let t = 0;
        for (const e of this.X8p) e.Finished || t++;
        return t
    }
    n7p()
    {
        if (!(this.W8p.length <= 0))
        {
            if (this.$8p.MoveMode.IsRandomSpline)
            {
                const t = Math.floor(Math.random() * this.W8p.length);
                return this.W8p[t]
            }
            const t = this.Q8p % this.W8p.length;
            return this.Q8p++;
            this.W8p[t]
        }
    }
    r7p()
    {
        var t = Math.max(this.$8p.SpawnInterval ?? MIN_SPAWN_INTERVAL, MIN_SPAWN_INTERVAL);
        e = this.$8p.MaxSpawnInterval;
        return void 0 !== e && t < e ? Math.max(MathUtils_1.MathUtils.GetRandomRange(t, e), MIN_SPAWN_INTERVAL) : t
    }
    s7p(t)
    {
        var e = new SceneItemMoveComponent_1.SceneItemSplineMoveAtConstantTimeParam(t.Spline);
        return e.IsRepeat = t.IsRepeat;
        e.IsCycle = t.IsCycle;
        e.IsKeepLookAt = t.IsKeepLookAt;
        e.TimeSec = t.TimeSec;
        e.TimeDisCurve = t.TimeDisCurve;
        e.StartTimeOffset = t.StartTimeOffset;
        e.StartDis = t.StartDis;
        e.EndDis = t.EndDis, e
    }
    a7p(t)
    {
        let e = t.GetComponentByClass(UE.KuroSceneItemMoveComponent.StaticClass());
        return (e = e?.IsValid() ? e : t.AddComponentByClass(UE.KuroSceneItemMoveComponent.StaticClass(), !1, new UE.Transform, !1))?.IsValid() ? e : void 0
    }
    l7p(t)
    {
        t.Behavior?.PrepareCollisionBeforeSpawn?.(t)
    }
    u7p(t)
    {
        t.Behavior?.RestoreCollisionAfterSpawn?.(t)
    }
    c7p(t)
    {
        t.Behavior?.ClearCollisionBeforeRecycle?.(t)
    }
    _7p(t)
    {
        t.MoveComponent.OnMoveStopCallback.Add(t.OnMoveStoppedHandler);
        this.X8p.push(t)
    }
    d7p(t)
    {
        t.MoveComponent?.IsValid() && t.MoveComponent.OnMoveStopCallback.Remove(t.OnMoveStoppedHandler)
    }
    m7p(t)
    {
        t = this.X8p.indexOf(t);
        0 <= t && this.X8p.splice(t, 1)
    }
    g7p(t)
    {
        return !t.Finished && (t.Finished = !0; this.d7p(t), !0)
    }
    EDe(t, e)
    {
        this.g7p(t) && (this.f7p(t, e); this.C7p(t, e); this.p7p(t))
    }
    f7p(t, e)
    {
        0 === e && t.Actor?.IsValid() && (t.Actor.SetActorHiddenInGame(!0), t.Actor.SetActorTickEnabled(!1))
    }
    C7p(t, e)
    {
        t.Behavior && (this.c7p(t), t.Behavior.OnFinishing(t, e))
    }
    t7p(t, e)
    {
        var i = t.MoveComponent;
        t.PendingRecycle = !1;
        this.d7p(t);
        this.m7p(t);
        this.c7p(t);
        this.h7p(t), !t.Finished && i?.IsValid() && i.StopAllMove(!1, !1), t.Actor?.IsValid() && ActorSystem_1.ActorSystem.Put(e, t.Actor)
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
        var e = this.Y8p.length;
        for (let t = 0; t < e; t++)
        {
            var i = this.Y8p[t];
            i.PendingRecycle && this.t7p(i, "[PathDrivenActorSpawnerComponent] FinishRecycle")
        }
        this.Y8p.length = 0
    }
}
exports.PathDrivenActorRuntimeController = PathDrivenActorRuntimeController;
//# sourceMappingURL=PathDrivenActorRuntimeController.js.map
