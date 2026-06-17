"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PathDrivenActorRuntimeController = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    SceneItemMoveComponent_1 = require("../Common/Component/SceneItemMoveComponent"),
    PathDrivenActorBehavior_1 = require("./PathDrivenActorBehavior"),
    MIN_SPAWN_INTERVAL = .01;
class PathDrivenActorRuntimeController {
    constructor(t, e, i, r, o) {
        this.vJa = t, this.A8p = e, this.O8p = i, this.F8p = r, this.N8p = o, this.V8p = 0, this.H8p = 0, this
            .j8p = [], this.$8p = []
    }
    Tick(t) {
        this.W8p(), this.K8p(), t <= 0 || (this.Q8p(t), this.X8p(t))
    }
    ClearAllActors(e) {
        for (let t = this.j8p.length - 1; 0 <= t; t--) this.Y8p(this.j8p[t], e);
        this.$8p.length = 0, this.V8p = 0, this.H8p = 0
    }
    K8p() {
        for (let t = this.j8p.length - 1; 0 <= t; t--) {
            var e = this.j8p[t];
            e.Actor?.IsValid() || this.Y8p(e, "[PathDrivenActorSpawnerComponent] ActorInvalid")
        }
    }
    Q8p(e) {
        for (let t = 0; t < this.j8p.length; t++) {
            var i = this.j8p[t];
            !i.Finished && i.Actor?.IsValid() && i.Behavior?.Tick(i, e)
        }
    }
    X8p(t) {
        this.V8p -= t, 0 < this.V8p || (this.z8p(), this.V8p = this.J8p())
    }
    z8p() {
        var t = this.F8p.MaxActiveCount ?? 0;
        if (!(0 < t && this.Z8p() >= t)) {
            t = this.e7p();
            if (t) {
                var e = this.t7p(t.MoveParamTemplate),
                    i = 0 <= e.StartDis ? e.StartDis : 0,
                    i = t.SplineComponent.D_GetTransformAtDistanceAlongSpline(i, 1, !1),
                    r = ActorSystem_1.ActorSystem.Get(this.O8p, i);
                if (r?.IsValid()) {
                    r.SetActorTickEnabled(!1), r.SetActorHiddenInGame(!0);
                    var o = this.i7p(r);
                    if (o?.IsValid()) {
                        const n = {
                            OwnerEntity: this.vJa,
                            Actor: r,
                            MoveComponent: o,
                            Finished: !1,
                            PendingRecycle: !1,
                            RequestFinish: t => {
                                this.EDe(n, t)
                            },
                            OnMoveStoppedHandler: () => {
                                n.Actor?.IsValid() && n.RequestFinish(1)
                            }
                        };
                        n.Behavior = (0, PathDrivenActorBehavior_1.CreatePathDrivenActorBehavior)(r, this.A8p), n
                            .Behavior && !n.Behavior.Initialize(n) ? (this.r7p(n), o.StopAllMove(!1, !1),
                                ActorSystem_1.ActorSystem.Put(
                                    "[PathDrivenActorSpawnerComponent] InitBehaviorFailed", r)) : (this.o7p(n), this
                                .n7p(n), r.D_K2_SetActorTransform(i, !1, void 0, !1), r.SetActorHiddenInGame(!1), r
                                .SetActorTickEnabled(!0), o.StartMoveWithSplineAtConstantTime(e.Spline, e.IsRepeat,
                                    e.IsCycle, e.IsKeepLookAt, e.TimeSec, e.TimeDisCurve, e.StartTimeOffset, e
                                    .StartDis, e.EndDis) ? this.s7p(n) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                                    "PathDrivenActor", 100, "[PathDrivenActorSpawnerComponent] 原生样条移动启动失败", [
                                        "PbDataId", this.A8p
                                    ], ["SplineEntityId", t.SplineEntityId]), this.Y8p(n,
                                    "[PathDrivenActorSpawnerComponent] StartMoveFailed")))
                    } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
                        "[PathDrivenActorSpawnerComponent] Actor缺少KuroSceneItemMoveComponent", ["PbDataId", this
                            .A8p
                        ], ["ActorBlueprintPath", this.F8p.ActorBlueprintPath]), ActorSystem_1.ActorSystem.Put(
                        "[PathDrivenActorSpawnerComponent] InvalidMoveComponent", r)
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
                    "[PathDrivenActorSpawnerComponent] 创建Actor失败", ["PbDataId", this.A8p], [
                        "ActorBlueprintPath", this.F8p.ActorBlueprintPath
                    ])
            }
        }
    }
    Z8p() {
        let t = 0;
        for (const e of this.j8p) e.Finished || t++;
        return t
    }
    e7p() {
        if (!(this.N8p.length <= 0)) {
            if (this.F8p.MoveMode.IsRandomSpline) {
                const t = Math.floor(Math.random() * this.N8p.length);
                return this.N8p[t]
            }
            const t = this.H8p % this.N8p.length;
            return this.H8p++, this.N8p[t]
        }
    }
    J8p() {
        var t = Math.max(this.F8p.SpawnInterval ?? MIN_SPAWN_INTERVAL, MIN_SPAWN_INTERVAL),
            e = this.F8p.MaxSpawnInterval;
        return void 0 !== e && t < e ? Math.max(MathUtils_1.MathUtils.GetRandomRange(t, e), MIN_SPAWN_INTERVAL) : t
    }
    t7p(t) {
        var e = new SceneItemMoveComponent_1.SceneItemSplineMoveAtConstantTimeParam(t.Spline);
        return e.IsRepeat = t.IsRepeat, e.IsCycle = t.IsCycle, e.IsKeepLookAt = t.IsKeepLookAt, e.TimeSec = t
            .TimeSec, e.TimeDisCurve = t.TimeDisCurve, e.StartTimeOffset = t.StartTimeOffset, e.StartDis = t
            .StartDis, e.EndDis = t.EndDis, e
    }
    i7p(t) {
        let e = t.GetComponentByClass(UE.KuroSceneItemMoveComponent.StaticClass());
        return (e = e?.IsValid() ? e : t.AddComponentByClass(UE.KuroSceneItemMoveComponent.StaticClass(), !1, new UE
                .Transform, !1))
            ?.IsValid() ? e : void 0
    }
    o7p(t) {
        t.Behavior?.PrepareCollisionBeforeSpawn?.(t)
    }
    s7p(t) {
        t.Behavior?.RestoreCollisionAfterSpawn?.(t)
    }
    a7p(t) {
        t.Behavior?.ClearCollisionBeforeRecycle?.(t)
    }
    n7p(t) {
        t.MoveComponent.OnMoveStopCallback.Add(t.OnMoveStoppedHandler), this.j8p.push(t)
    }
    h7p(t) {
        t.MoveComponent?.IsValid() && t.MoveComponent.OnMoveStopCallback.Remove(t.OnMoveStoppedHandler)
    }
    l7p(t) {
        t = this.j8p.indexOf(t);
        0 <= t && this.j8p.splice(t, 1)
    }
    _7p(t) {
        return !t.Finished && (t.Finished = !0, this.h7p(t), !0)
    }
    EDe(t, e) {
        this._7p(t) && (this.u7p(t, e), this.c7p(t, e), this.d7p(t))
    }
    u7p(t, e) {
        0 === e && t.Actor?.IsValid() && (t.Actor.SetActorHiddenInGame(!0), t.Actor.SetActorTickEnabled(!1))
    }
    c7p(t, e) {
        t.Behavior && (this.a7p(t), t.Behavior.OnFinishing(t, e))
    }
    Y8p(t, e) {
        var i = t.MoveComponent;
        t.PendingRecycle = !1, this.h7p(t), this.l7p(t), this.a7p(t), this.r7p(t), !t.Finished && i?.IsValid() && i
            .StopAllMove(!1, !1), t.Actor?.IsValid() && ActorSystem_1.ActorSystem.Put(e, t.Actor)
    }
    r7p(t) {
        t.Behavior && (t.Behavior.Cleanup(t), t.Behavior = void 0)
    }
    d7p(t) {
        t.PendingRecycle || (t.PendingRecycle = !0, this.$8p.push(t))
    }
    W8p() {
        var e = this.$8p.length;
        for (let t = 0; t < e; t++) {
            var i = this.$8p[t];
            i.PendingRecycle && this.Y8p(i, "[PathDrivenActorSpawnerComponent] FinishRecycle")
        }
        this.$8p.length = 0
    }
}
exports.PathDrivenActorRuntimeController = PathDrivenActorRuntimeController;
//# sourceMappingURL=PathDrivenActorRuntimeController.js.map
