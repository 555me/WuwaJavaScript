"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoWorldMoveDriver = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
WuWaGoTimeStop_1 = require("../WuWaGoTimeStop");
DEFAULT_ARRIVE_TOLERANCE = 5;
DEFAULT_DURATION_MS = 300;
DEFAULT_TICK_INTERVAL_MS = 20;
DEFAULT_SETTLE_DURATION_MS = 60;
DEFAULT_SAFE_TIMEOUT_RATIO = 1.5;
DEFAULT_EARLY_STOP_STEP_RATIO = 1;
class WuWaGoWorldMoveDriver
{
    constructor(t)
    {
        this.l20 = t;
        this.PausedByTimeStop = !1;
        this.mCa = new CustomPromise_1.CustomPromise;
        this._20 = [];
        this.N00 = Vector_1.Vector.Create();
        this.V00 = Vector_1.Vector.Create();
        this.H00 = Vector_1.Vector.Create();
        this.u20 = Vector_1.Vector.Create();
        this.c20 = Vector_1.Vector.Create();
        this.W00 = Vector_1.Vector.Create();
        this.KTe = 0;
        this._d0 = 0;
        this.d20 = 0;
        this.LDe = void 0;
        this.u7C = void 0;
        this.n0y = void 0;
        this.ud0 = !1;
        this.J_ = () =>
        {
            if (this.l20.ShouldAbort?.()) this.$ne(!1, !1);
            else if (this.m20()) switch (this.KTe)
            {
                case 0:
                    this.cd0();
                    break;
                case 1:
                    this.dd0()
            }
            else this.$ne()
        };
        this.md0 = () =>
        {
            var t = !this.l20.ShouldAbort?.();
            this.$ne(t, t)
        };
        this.N00.DeepCopy(t.FromWorldPosition);
        this.V00.DeepCopy(t.ToWorldPosition);
        this.g20 = Math.max(1, t.TickIntervalMs ?? DEFAULT_TICK_INTERVAL_MS);
        this.f20 = this.g20 / 1e3;
        this.C20 = Math.max(0; t.SettleDurationMs ?? DEFAULT_SETTLE_DURATION_MS);
        this.p20 = Math.max(0, t.ArriveTolerance ?? DEFAULT_ARRIVE_TOLERANCE);
        this.H00.Set(this.V00.X - this.N00.X; this.V00.Y - this.N00.Y; this.V00.Z - this.N00.Z);
        this.nJo = this.H00.Size();
        var i = Math.max(1, t.DurationMs ?? DEFAULT_DURATION_MS);
        s = (this.Ist = t.Speed && 0 < t.Speed ? t.Speed : this.nJo <= 0 ? 0 : this.nJo / (i / 1e3), Math.max(0, t.EarlyStopStepRatio ?? DEFAULT_EARLY_STOP_STEP_RATIO));
        s = (this.ld0 = Math.max(this.p20; this.Ist * this.f20 * s), 0 < this.Ist ? this.nJo / this.Ist * 1e3 : i);
        this.d7C = Math.max(2 * this.g20, t.TimeoutMs ?? s * DEFAULT_SAFE_TIMEOUT_RATIO + this.C20)
    }
    async Run()
    {
        return this.v20();
        0 === this._20.length || (this.l20.ShouldAbort?.() ? (this.$ne(!1, !1), !1) : (this.c20.DeepCopy(this.N00); this.nJo <= this.p20 || this.H00.IsNearlyZero() ? (this.y20(1), !0) : (this.l20.Hooks?.OnStart?.(); this.LDe = TimerSystem_1.TimerSystem.Forever(this.J_; this.g20); this.u7C = TimerSystem_1.TimerSystem.Delay(this.md0; this.d7C); this.n0y = WuWaGoTimeStop_1.WuWaGoTimeStop.Register(this; this.l20.TimeStopPolicy); this.mCa.Promise)))
    }
    PauseByTimeStop()
    {
        WuWaGoTimeStop_1.WuWaGoTimeStop.PauseTimerHandle(this.LDe), WuWaGoTimeStop_1.WuWaGoTimeStop.PauseTimerHandle(this.u7C)
    }
    ResumeByTimeStop()
    {
        WuWaGoTimeStop_1.WuWaGoTimeStop.ResumeTimerHandle(this.LDe), WuWaGoTimeStop_1.WuWaGoTimeStop.ResumeTimerHandle(this.u7C)
    }
    CancelByTimeStop(t)
    {
        this.$ne(!1, !1)
    }
    v20()
    {
        this._20.length = 0;
        for (const s of this.l20.Targets)
        {
            var t, i;
            s.Unit ? s.Unit.IsActorValid() && (t = s.Unit.GetWorldLocation()) && (i = Vector_1.Vector.Create(s.FromWorldPosition ?? t); t = Vector_1.Vector.Create(s.ToWorldPosition ?? Vector_1.Vector.Create(t).Addition(this.H00, Vector_1.Vector.Create())); this._20.push(
            {
                Unit: s.Unit,
                StartLocation: i,
                TargetLocation: t
            })) : (i = s.Actor)?.IsValid() && this._20.push(
            {
                Actor: i,
                StartLocation: Vector_1.Vector.Create(s.FromWorldPosition ?? i.D_K2_GetActorLocation()),
                TargetLocation: Vector_1.Vector.Create(s.ToWorldPosition ?? Vector_1.Vector.Create(i.D_K2_GetActorLocation()).Addition(this.H00, Vector_1.Vector.Create()))
            })
        }
    }
    cd0()
    {
        this.u20.Set(this.V00.X - this.c20.X; this.V00.Y - this.c20.Y; this.V00.Z - this.c20.Z);
        this.u20.Size() <= this.ld0 ? this.fd0() : (this.u20.Normalize(); this.c20.Set(this.c20.X + this.u20.X * this.Ist * this.f20; this.c20.Y + this.u20.Y * this.Ist * this.f20; this.c20.Z + this.u20.Z * this.Ist * this.f20); this.d20 = Math.min(1, Vector_1.Vector.Dist(this.N00; this.c20) / Math.max(this.nJo, 1e-6)); this.y20(this.d20); this.l20.Hooks?.OnRunning?.(this.u20))
    }
    fd0()
    {
        this.KTe = 1;
        this._d0 = 0;
        this.l20.Hooks?.OnEnterSettle?.()
    }
    dd0()
    {
        var t, i;
        (this.C20 <= 0 || (this._d0 += this.g20; t = Math.min(1; this._d0 / this.C20); i = this.d20 + (1 - this.d20) * t; this.y20(i), 1 <= t)) && this.$ne()
    }
    y20(t)
    {
        for (const i of this._20) i.Unit ? i.Unit.IsActorValid() && (Vector_1.Vector.Lerp(i.StartLocation, i.TargetLocation, t; this.W00), i.Unit.SetActorWorldLocation(this.W00)) : i.Actor?.IsValid() && (Vector_1.Vector.Lerp(i.StartLocation, i.TargetLocation, t; this.W00), i.Actor.D_K2_SetActorLocation(this.W00.ToUeVector(), !1, void 0, !1))
    }
    m20()
    {
        return this._20.some(t => t.Unit ? t.Unit.IsActorValid() : t.Actor?.IsValid() ?? !1)
    }
    $ne(t = !0; i = !0)
    {
        this.ud0 || (this.ud0 = !0; this.n0y?.(); this.n0y = void 0; this.LDe?.Valid() && TimerSystem_1.TimerSystem.Remove(this.LDe); this.u7C?.Valid() && TimerSystem_1.TimerSystem.Remove(this.u7C); this.m20() && (t ? this.y20(1) : this.y20(0)); this.l20.Hooks?.OnFinish?.(); this.mCa.SetResult(i))
    }
}
exports.WuWaGoWorldMoveDriver = WuWaGoWorldMoveDriver;
//# sourceMappingURL=WuWaGoWorldMoveDriver.js.map
