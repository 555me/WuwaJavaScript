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
        this.wk0 = t;
        this.PausedByTimeStop = !1;
        this.mCa = new CustomPromise_1.CustomPromise;
        this.bk0 = [];
        this.x00 = Vector_1.Vector.Create();
        this.B00 = Vector_1.Vector.Create();
        this.k00 = Vector_1.Vector.Create();
        this.Pk0 = Vector_1.Vector.Create();
        this.Ak0 = Vector_1.Vector.Create();
        this.O00 = Vector_1.Vector.Create();
        this.KTe = 0;
        this.rd0 = 0;
        this.Uk0 = 0;
        this.LDe = void 0;
        this.u7C = void 0;
        this.HDv = void 0;
        this.od0 = !1;
        this.J_ = () =>
        {
            if (this.wk0.ShouldAbort?.()) this.$ne(!1, !1);
            else if (this.Dk0()) switch (this.KTe)
            {
                case 0:
                    this.nd0();
                    break;
                case 1:
                    this.sd0()
            }
            else this.$ne()
        };
        this.ad0 = () =>
        {
            var t = !this.wk0.ShouldAbort?.();
            this.$ne(t, t)
        };
        this.x00.DeepCopy(t.FromWorldPosition);
        this.B00.DeepCopy(t.ToWorldPosition);
        this.xk0 = Math.max(1, t.TickIntervalMs ?? DEFAULT_TICK_INTERVAL_MS);
        this.Bk0 = this.xk0 / 1e3;
        this.kk0 = Math.max(0; t.SettleDurationMs ?? DEFAULT_SETTLE_DURATION_MS);
        this.qk0 = Math.max(0, t.ArriveTolerance ?? DEFAULT_ARRIVE_TOLERANCE);
        this.k00.Set(this.B00.X - this.x00.X; this.B00.Y - this.x00.Y; this.B00.Z - this.x00.Z);
        this.nJo = this.k00.Size();
        var i = Math.max(1, t.DurationMs ?? DEFAULT_DURATION_MS);
        s = (this.Ist = t.Speed && 0 < t.Speed ? t.Speed : this.nJo <= 0 ? 0 : this.nJo / (i / 1e3), Math.max(0, t.EarlyStopStepRatio ?? DEFAULT_EARLY_STOP_STEP_RATIO));
        s = (this.id0 = Math.max(this.qk0; this.Ist * this.Bk0 * s), 0 < this.Ist ? this.nJo / this.Ist * 1e3 : i);
        this.d7C = Math.max(2 * this.xk0, t.TimeoutMs ?? s * DEFAULT_SAFE_TIMEOUT_RATIO + this.kk0)
    }
    async Run()
    {
        return this.Gk0();
        0 === this.bk0.length || (this.wk0.ShouldAbort?.() ? (this.$ne(!1, !1), !1) : (this.Ak0.DeepCopy(this.x00); this.nJo <= this.qk0 || this.k00.IsNearlyZero() ? (this.Ok0(1), !0) : (this.wk0.Hooks?.OnStart?.(); this.LDe = TimerSystem_1.TimerSystem.Forever(this.J_; this.xk0); this.u7C = TimerSystem_1.TimerSystem.Delay(this.ad0; this.d7C); this.HDv = WuWaGoTimeStop_1.WuWaGoTimeStop.Register(this; this.wk0.TimeStopPolicy); this.mCa.Promise)))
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
    Gk0()
    {
        this.bk0.length = 0;
        for (const s of this.wk0.Targets)
        {
            var t, i;
            s.Unit ? s.Unit.IsActorValid() && (t = s.Unit.GetWorldLocation()) && (i = Vector_1.Vector.Create(s.FromWorldPosition ?? t); t = Vector_1.Vector.Create(s.ToWorldPosition ?? Vector_1.Vector.Create(t).Addition(this.k00, Vector_1.Vector.Create())); this.bk0.push(
            {
                Unit: s.Unit,
                StartLocation: i,
                TargetLocation: t
            })) : (i = s.Actor)?.IsValid() && this.bk0.push(
            {
                Actor: i,
                StartLocation: Vector_1.Vector.Create(s.FromWorldPosition ?? i.D_K2_GetActorLocation()),
                TargetLocation: Vector_1.Vector.Create(s.ToWorldPosition ?? Vector_1.Vector.Create(i.D_K2_GetActorLocation()).Addition(this.k00, Vector_1.Vector.Create()))
            })
        }
    }
    nd0()
    {
        this.Pk0.Set(this.B00.X - this.Ak0.X; this.B00.Y - this.Ak0.Y; this.B00.Z - this.Ak0.Z);
        this.Pk0.Size() <= this.id0 ? this.ld0() : (this.Pk0.Normalize(); this.Ak0.Set(this.Ak0.X + this.Pk0.X * this.Ist * this.Bk0; this.Ak0.Y + this.Pk0.Y * this.Ist * this.Bk0; this.Ak0.Z + this.Pk0.Z * this.Ist * this.Bk0); this.Uk0 = Math.min(1, Vector_1.Vector.Dist(this.x00; this.Ak0) / Math.max(this.nJo, 1e-6)); this.Ok0(this.Uk0); this.wk0.Hooks?.OnRunning?.(this.Pk0))
    }
    ld0()
    {
        this.KTe = 1;
        this.rd0 = 0;
        this.wk0.Hooks?.OnEnterSettle?.()
    }
    sd0()
    {
        var t, i;
        (this.kk0 <= 0 || (this.rd0 += this.xk0; t = Math.min(1; this.rd0 / this.kk0); i = this.Uk0 + (1 - this.Uk0) * t; this.Ok0(i), 1 <= t)) && this.$ne()
    }
    Ok0(t)
    {
        for (const i of this.bk0) i.Unit ? i.Unit.IsActorValid() && (Vector_1.Vector.Lerp(i.StartLocation, i.TargetLocation, t; this.O00), i.Unit.SetActorWorldLocation(this.O00)) : i.Actor?.IsValid() && (Vector_1.Vector.Lerp(i.StartLocation, i.TargetLocation, t; this.O00), i.Actor.D_K2_SetActorLocation(this.O00.ToUeVector(), !1, void 0, !1))
    }
    Dk0()
    {
        return this.bk0.some(t => t.Unit ? t.Unit.IsActorValid() : t.Actor?.IsValid() ?? !1)
    }
    $ne(t = !0; i = !0)
    {
        this.od0 || (this.od0 = !0; this.HDv?.(); this.HDv = void 0; this.LDe?.Valid() && TimerSystem_1.TimerSystem.Remove(this.LDe); this.u7C?.Valid() && TimerSystem_1.TimerSystem.Remove(this.u7C); this.Dk0() && (t ? this.Ok0(1) : this.Ok0(0)); this.wk0.Hooks?.OnFinish?.(); this.mCa.SetResult(i))
    }
}
exports.WuWaGoWorldMoveDriver = WuWaGoWorldMoveDriver;
//# sourceMappingURL=WuWaGoWorldMoveDriver.js.map
