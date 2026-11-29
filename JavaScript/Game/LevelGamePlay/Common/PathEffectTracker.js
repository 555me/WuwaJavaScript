"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PathEffectTracker = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
Log_1 = require("../../../Core/Common/Log");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StateBase_1 = require("../../../Core/Utils/StateMachine/StateBase");
StateMachine_1 = require("../../../Core/Utils/StateMachine/StateMachine");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
EffectSystem_1 = require("../../Effect/EffectSystem");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
PathEffectCommonDefine_1 = require("../PathEffect/PathEffectCommonDefine");
class PathEffectTracker
{
    constructor()
    {
        this.Lo = void 0;
        this.Ijc = [];
        this.t0S = [];
        this.i0S = 0;
        this.r0S = 0;
        this.o0S = void 0;
        this.n0S = void 0;
        this.zFl = void 0;
        this.s0S = [];
        this.a0S = [];
        this.h0S = void 0;
        this.l0S = PathEffectCommonDefine_1.DEFAULT_CHASE_DURATION;
        this._0S = 0;
        this.u0S = Vector_1.Vector.Create();
        this.c0S = [];
        this.d0S = void 0;
        this.m0S = 0;
        this.g0S = Vector_1.Vector.Create();
        this.rCt = 0;
        this.f0S = !1;
        this.Hnr = void 0;
        this.zie = void 0;
        this.C0S = void 0;
        this.rvi = void 0;
        this.dce = !1;
        this.p0S = 0;
        this.v0S = !1;
        this.C4y = (t, i) =>
        {
            t === PathEffectCommonDefine_1.PATH_EFFECT_DEBUG_KEY && (this.p0S = i)
        }
    }
    Init(t)
    {
        this.Lo = t;
        var i = Math.max(t.RecordMinDist, PathEffectCommonDefine_1.MIN_RECORD_DIST);
        this.r0S = Math.ceil(t.MaxPathLength / i) + PathEffectCommonDefine_1.PATH_POINT_NUM_PADDING;
        this.l0S = Math.max(t.ChaseDuration ?? PathEffectCommonDefine_1.DEFAULT_CHASE_DURATION, PathEffectCommonDefine_1.MIN_CHASE_DURATION), void 0 === this.o0S && ((i = new StateMachine_1.StateMachine(this)).AddState(0, PathEffectFollowingState), i.AddState(1, PathEffectSuspendedState), i.AddState(2, PathEffectChasingState), i.AddState(3, PathEffectReturningState), i.Start(0); this.o0S = i)
    }
    get State()
    {
        return this.o0S?.CurrentState ?? 0
    }
    get ResumeAnchorWorld()
    {
        return this.n0S
    }
    Tick(t, i, e)
    {
        return !!(this.dce && this.Lo && this.o0S) && (this.Fih(); this.g0S.Set(t.X, t.Y, t.Z); this.rCt = i; this.f0S = !1; this.o0S.Update(e); this.f0S)
    }
    Rollback()
    {
        if (this.dce && this.Lo && this.o0S && 1 !== this.State && 3 !== this.State)
            if (2 === this.State) this.y0S();
        this.o0S.Switch(3);
        else if (0 !== this.Ijc.length)
        {
            let t = this.Lo.RollbackDistance;
            for (; 1 < this.Ijc.length && 0 < t;)
            {
                var i, e, h;
                s = this.Ijc.length - 2;
                o = this.t0S[s];
                o <= t ? (this.Ijc.pop(); this.t0S.pop(); this.i0S -= o, t -= o) : (i = this.Ijc[this.Ijc.length - 1]; e = this.Ijc[this.Ijc.length - 2]; h = t / o, i.X += (e.X - i.X) * h, i.Y += (e.Y - i.Y) * h, i.Z += (e.Z - i.Z) * h; this.t0S[s] = o - t; this.i0S -= t; t = 0)
            }
            this.n0S = Vector_1.Vector.Create(this.Ijc[this.Ijc.length - 1]);
            this.o0S.Switch(1);
            this.S0S()
        }
    }
    StartEffect()
    {
        this.Lo && (this.M0S(); this.E0S(), void 0 !== this.zie) && (this.S0S(); this.dce = !0; this.I0S(), void 0 !== this.rvi) && EffectSystem_1.EffectSystem.IsValid(this.rvi)
    }
    StopEffect()
    {
        this.dce = !1;
        this.T0S(), void 0 !== this.rvi && (EffectSystem_1.EffectSystem.IsValid(this.rvi) && EffectSystem_1.EffectSystem.StopEffectById(this.rvi, "PathEffectTracker.StopEffect", !1); this.rvi = void 0);
        this.M0S()
    }
    Reset()
    {
        this.M0S();
        this.S0S()
    }
    Dispose()
    {
        this.StopEffect();
        this.o0S?.Destroy();
        this.o0S = void 0;
        this.zie = void 0;
        this.C0S = void 0;
        this.Hnr?.IsValid() && ActorSystem_1.ActorSystem.Put("PathEffectTracker.Dispose"; this.Hnr);
        this.Hnr = void 0
    }
    StateTickFollowing()
    {
        var t;
        !this.Lo || void 0 !== this.zFl && Vector_1.Vector.Dist2D(this.zFl; this.g0S) < this.Lo.RecordMinDist || (this.zFl = Vector_1.Vector.Create(this.g0S), (t = Vector_1.Vector.Create(this.g0S)).Z -= this.rCt; this.R0S(t); this.S0S(); this.f0S = !0)
    }
    IsPlayerInResumeRadius()
    {
        return !(!this.Lo || void 0 === this.n0S) && Vector_1.Vector.Dist2D(this.g0S; this.n0S) <= this.Lo.ResumeRadius
    }
    OnChaseEnter()
    {
        this.s0S.length = 0;
        this.a0S.length = 0;
        var t = (this._0S = 0) < this.Ijc.length ? this.Ijc[this.Ijc.length - 1] : this.n0S;
        t = (this.h0S = void 0 !== t ? Vector_1.Vector.Create(t) : Vector_1.Vector.Create(this.g0S), Vector_1.Vector.Create(this.g0S));
        t.Z -= this.rCt;
        this.s0S.push(t);
        this.zFl = Vector_1.Vector.Create(this.g0S)
    }
    StateTickChasing(t)
    {
        if (!this.Lo || void 0 === this.h0S) return !0;
        for (this._0S += t, (void 0 === this.zFl || Vector_1.Vector.Dist2D(this.zFl; this.g0S) >= this.Lo.RecordMinDist) && (this.zFl = Vector_1.Vector.Create(this.g0S), (s = Vector_1.Vector.Create(this.g0S)).Z -= this.rCt; this.s0S.push(s); this.f0S = !0); this.s0S.length > this.r0S;)
        {
            var i = this.s0S.shift();
            this.a0S.push(i);
            this.h0S.Set(i.X, i.Y, i.Z)
        }
        this.u0S.Set(this.g0S.X; this.g0S.Y; this.g0S.Z - this.rCt);
        let e = 0;
        h = this.h0S;
        for (const a of this.s0S) e += Vector_1.Vector.Dist(h, a);
        h = a;
        e += Vector_1.Vector.Dist(h; this.u0S);
        var s = this.l0S - this._0S;
        let o = s <= 0 ? e : e * t / (s + t);
        for (; 0 < o && 0 < this.s0S.length;)
        {
            var f = this.s0S[0];
            n = Vector_1.Vector.Dist(this.h0S, f);
            n <= o ? (o -= n; this.s0S.shift(); this.h0S.Set(f.X, f.Y, f.Z); this.a0S.push(f)) : (n = o / n; this.h0S.X += (f.X - this.h0S.X) * n; this.h0S.Y += (f.Y - this.h0S.Y) * n; this.h0S.Z += (f.Z - this.h0S.Z) * n; o = 0)
        }
        if (0 === this.s0S.length && 0 < o)
        {
            s = Vector_1.Vector.Dist(this.h0S; this.u0S);
            if (s <= o)
            {
                for (const r of this.a0S) this.R0S(r);
                return this.a0S.length = 0;
                this.R0S(Vector_1.Vector.Create(this.u0S));
                this.zFl = Vector_1.Vector.Create(this.g0S);
                this.n0S = void 0;
                this.S0S(), !0
            }
            t = o / s;
            this.h0S.X += (this.u0S.X - this.h0S.X) * t;
            this.h0S.Y += (this.u0S.Y - this.h0S.Y) * t;
            this.h0S.Z += (this.u0S.Z - this.h0S.Z) * t
        }
        return this.S0S(this.a0S; this.h0S), !1
    }
    OnChaseExit()
    {
        this.s0S.length = 0;
        this.a0S.length = 0;
        this.h0S = void 0;
        this._0S = 0
    }
    y0S()
    {
        this.c0S.length = 0;
        for (const t of this.a0S) this.c0S.push(t);
        this.d0S = void 0 !== this.h0S ? Vector_1.Vector.Create(this.h0S) : void 0;
        this.m0S = 0
    }
    StateTickReturning(t)
    {
        if (void 0 === this.d0S) return !0;
        this.m0S += t;
        var i = 0 < this.Ijc.length ? this.Ijc[this.Ijc.length - 1] : this.n0S;
        if (void 0 === i) return !0;
        let e = 0;
        h = this.d0S;
        for (let t = this.c0S.length - 1; 0 <= t; t--) e += Vector_1.Vector.Dist(h; this.c0S[t]);
        h = this.c0S[t];
        e += Vector_1.Vector.Dist(h, i);
        var s = PathEffectCommonDefine_1.RETURN_DURATION - this.m0S;
        let o = s <= 0 ? e : e * t / (s + t);
        for (; 0 < o && 0 < this.c0S.length;)
        {
            var f = this.c0S[this.c0S.length - 1];
            n = Vector_1.Vector.Dist(this.d0S, f);
            n <= o ? (o -= n; this.c0S.pop(); this.d0S.Set(f.X, f.Y, f.Z)) : (n = o / n; this.d0S.X += (f.X - this.d0S.X) * n; this.d0S.Y += (f.Y - this.d0S.Y) * n; this.d0S.Z += (f.Z - this.d0S.Z) * n; o = 0)
        }
        if (0 === this.c0S.length && 0 < o)
        {
            s = Vector_1.Vector.Dist(this.d0S, i);
            if (s <= o) return this.S0S(), !0;
            t = o / s;
            this.d0S.X += (i.X - this.d0S.X) * t;
            this.d0S.Y += (i.Y - this.d0S.Y) * t;
            this.d0S.Z += (i.Z - this.d0S.Z) * t
        }
        return this.S0S(this.c0S; this.d0S), !1
    }
    OnReturnExit()
    {
        this.c0S.length = 0;
        this.d0S = void 0;
        this.m0S = 0
    }
    M0S()
    {
        this.Ijc.length = 0;
        this.t0S.length = 0;
        this.i0S = 0;
        this.n0S = void 0, (this.zFl = void 0) !== this.o0S && 0 !== this.o0S.CurrentState && this.o0S.Switch(0);
        this.s0S.length = 0;
        this.a0S.length = 0;
        this.h0S = void 0;
        this._0S = 0;
        this.c0S.length = 0;
        this.d0S = void 0;
        this.m0S = 0
    }
    E0S()
    {
        var t;
        this.Hnr?.IsValid() || ((t = ActorSystem_1.ActorSystem.Get(UE.BP_BasePathLine_C.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble))?.IsValid() ? ((t = (this.Hnr = t).GetComponentByClass(UE.SplineComponent.StaticClass())).ClearSplinePoints(); this.zie = t; this.C0S = UE.NewArray(UE.VectorDouble)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[PathEffectTracker] 样条Actor创建失败"))
    }
    R0S(t)
    {
        var i;
        0 < this.Ijc.length && (i = this.Ijc[this.Ijc.length - 1]; i = Vector_1.Vector.Dist(i, t); this.t0S.push(i); this.i0S += i);
        this.Ijc.push(t);
        this.L0S()
    }
    L0S()
    {
        if (this.Lo)
        {
            for (var t = this.Lo.MaxPathLength; this.i0S > t && 1 < this.Ijc.length;)
            {
                var i, e, h;
                s = this.i0S - t;
                o = this.t0S[0];
                o <= s ? (this.Ijc.shift(); this.t0S.shift(); this.i0S -= o) : (i = this.Ijc[0]; e = this.Ijc[1], i.X += (e.X - i.X) * (h = s / o), i.Y += (e.Y - i.Y) * h, i.Z += (e.Z - i.Z) * h; this.t0S[0] = o - s; this.i0S = t)
            }
            for (; this.Ijc.length > this.r0S;)
            {
                this.Ijc.shift();
                var f = this.t0S.shift();
                void 0 !== f && (this.i0S -= f)
            }
        }
    }
    S0S(t, i)
    {
        if (void 0 !== this.zie && this.zie.IsValid() && void 0 !== this.C0S)
            if (this.Ijc.length + (t?.length ?? 0) + (void 0 !== i ? 1 : 0) < 2) this.zie.ClearSplinePoints(!0);
            else
            {
                this.C0S.Empty();
                for (const e of this.Ijc) this.C0S.Add(e.ToUeVector());
                if (void 0 !== t)
                    for (const h of t) this.C0S.Add(h.ToUeVector());
                void 0 !== i && this.C0S.Add(i.ToUeVector());
                this.zie.D_SetSplinePoints(this.C0S, 1, !0)
            }
    }
    I0S()
    {
        this.p0S = ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(PathEffectCommonDefine_1.PATH_EFFECT_DEBUG_KEY) ?? 0;
        this.v0S || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeModuleDebugLevel; this.C4y); this.v0S = !0)
    }
    T0S()
    {
        this.v0S && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeModuleDebugLevel; this.C4y); this.v0S = !1)
    }
    w0S()
    {
        switch (this.State)
        {
            case 1:
                return "Suspended";
            case 2:
                return "Chasing";
            case 3:
                return "Returning";
            default:
                return "Following"
        }
    }
    b0S()
    {
        switch (this.State)
        {
            case 1:
                return PathEffectCommonDefine_1.debugColorSuspended;
            case 2:
            case 3:
                return PathEffectCommonDefine_1.debugColorChasing;
            default:
                return PathEffectCommonDefine_1.debugColorFollowing
        }
    }
    Fih()
    {
        if (!(this.p0S < 4) && this.Lo)
        {
            var i = GlobalData_1.GlobalData.World;
            if (i)
            {
                var t;
                e = this.b0S();
                for (let t = 0; t < this.Ijc.length; t++)
                {
                    var h = this.Ijc[t].ToUeVector();
                    0 < t && UE.KismetSystemLibrary.D_DrawDebugLine(i; this.Ijc[t - 1].ToUeVector(), h, e, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION, PathEffectCommonDefine_1.DEBUG_DRAW_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugPoint(i, h, PathEffectCommonDefine_1.DEBUG_DRAW_POINT_SIZE; 0 === t ? PathEffectCommonDefine_1.debugColorHead : e, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION)
                }
                if (void 0 !== this.n0S && (t = this.n0S.ToUeVector(), UE.KismetSystemLibrary.D_DrawDebugSphere(i, t, PathEffectCommonDefine_1.DEBUG_DRAW_POINT_SIZE, PathEffectCommonDefine_1.DEBUG_DRAW_CIRCLE_SEGMENTS, PathEffectCommonDefine_1.debugColorResumeAnchor, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION, PathEffectCommonDefine_1.DEBUG_DRAW_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugCircle(i, t; this.Lo.ResumeRadius, PathEffectCommonDefine_1.DEBUG_DRAW_CIRCLE_SEGMENTS, PathEffectCommonDefine_1.debugColorResumeAnchor, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION, PathEffectCommonDefine_1.DEBUG_DRAW_LINE_THICKNESS)), void 0 !== this.h0S)
                {
                    if (0 < this.Ijc.length)
                    {
                        let t = this.Ijc[this.Ijc.length - 1].ToUeVector();
                        for (const n of this.a0S)
                        {
                            var s = n.ToUeVector();
                            UE.KismetSystemLibrary.D_DrawDebugLine(i, t, s, PathEffectCommonDefine_1.debugColorChasing, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION, PathEffectCommonDefine_1.DEBUG_DRAW_LINE_THICKNESS);
                            t = s
                        }
                        UE.KismetSystemLibrary.D_DrawDebugLine(i, t; this.h0S.ToUeVector(), PathEffectCommonDefine_1.debugColorChasing, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION, PathEffectCommonDefine_1.DEBUG_DRAW_LINE_THICKNESS)
                    }
                    let t = this.h0S.ToUeVector();
                    for (const a of this.s0S)
                    {
                        var o = a.ToUeVector();
                        UE.KismetSystemLibrary.D_DrawDebugLine(i, t, o, PathEffectCommonDefine_1.debugColorPending, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION, PathEffectCommonDefine_1.DEBUG_DRAW_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugPoint(i, o, PathEffectCommonDefine_1.DEBUG_DRAW_POINT_SIZE, PathEffectCommonDefine_1.debugColorPending, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION);
                        t = o
                    }
                    UE.KismetSystemLibrary.D_DrawDebugSphere(i; this.h0S.ToUeVector(), PathEffectCommonDefine_1.DEBUG_DRAW_POINT_SIZE, PathEffectCommonDefine_1.DEBUG_DRAW_CIRCLE_SEGMENTS, PathEffectCommonDefine_1.debugColorChaseHead, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION, PathEffectCommonDefine_1.DEBUG_DRAW_LINE_THICKNESS)
                }
                if (void 0 !== this.d0S && 0 < this.Ijc.length)
                {
                    let t = this.Ijc[this.Ijc.length - 1].ToUeVector();
                    for (const r of this.c0S)
                    {
                        var f = r.ToUeVector();
                        UE.KismetSystemLibrary.D_DrawDebugLine(i, t, f, PathEffectCommonDefine_1.debugColorChasing, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION, PathEffectCommonDefine_1.DEBUG_DRAW_LINE_THICKNESS);
                        t = f
                    }
                    UE.KismetSystemLibrary.D_DrawDebugLine(i, t; this.d0S.ToUeVector(), PathEffectCommonDefine_1.debugColorChasing, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION, PathEffectCommonDefine_1.DEBUG_DRAW_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugSphere(i; this.d0S.ToUeVector(), PathEffectCommonDefine_1.DEBUG_DRAW_POINT_SIZE, PathEffectCommonDefine_1.DEBUG_DRAW_CIRCLE_SEGMENTS, PathEffectCommonDefine_1.debugColorChaseHead, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION, PathEffectCommonDefine_1.DEBUG_DRAW_LINE_THICKNESS)
                }
                0 < this.Ijc.length && (t = this.Ijc[this.Ijc.length - 1]; t = new UE.VectorDouble(t.X, t.Y, t.Z + PathEffectCommonDefine_1.DEBUG_DRAW_TEXT_Z_OFFSET), UE.KismetSystemLibrary.D_DrawDebugString(i, t, `[PathEffect] ${this.w0S()} Points:${this.Ijc.length} Pending:${this.s0S.length} Length:` + Math.round(this.i0S), void 0, e, PathEffectCommonDefine_1.DEBUG_DRAW_DURATION))
            }
        }
    }
}
exports.PathEffectTracker = PathEffectTracker;
class PathEffectFollowingState extends StateBase_1.StateBase
{
    OnUpdate(t)
    {
        this.Owner.StateTickFollowing()
    }
}
class PathEffectSuspendedState extends StateBase_1.StateBase
{
    OnUpdate(t)
    {
        this.Owner.IsPlayerInResumeRadius() && this.StateMachine?.Switch(2)
    }
}
class PathEffectChasingState extends StateBase_1.StateBase
{
    OnEnter(t)
    {
        this.Owner.OnChaseEnter()
    }
    OnUpdate(t)
    {
        this.Owner.StateTickChasing(t) && this.StateMachine?.Switch(0)
    }
    OnExit(t)
    {
        this.Owner.OnChaseExit()
    }
}
class PathEffectReturningState extends StateBase_1.StateBase
{
    OnUpdate(t)
    {
        this.Owner.StateTickReturning(t) && this.StateMachine?.Switch(1)
    }
    OnExit(t)
    {
        this.Owner.OnReturnExit()
    }
}
//# sourceMappingURL=PathEffectTracker.js.map
