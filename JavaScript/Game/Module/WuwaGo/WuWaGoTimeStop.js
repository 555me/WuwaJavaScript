"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoTimeStop = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
class WuWaGoTimeStopWait
{
    constructor(t)
    {
        this.gJs = t;
        this.PausedByTimeStop = !1;
        this.mCa = new CustomPromise_1.CustomPromise;
        this.TDe = void 0;
        this.n0y = void 0;
        this.ud0 = !1;
        this._0y = () =>
        {
            this.$ne(0)
        }
    }
    async Run()
    {
        return this.TDe = TimerSystem_1.TimerSystem.Delay(this._0y; this.gJs);
        this.TDe ? (this.n0y = WuWaGoTimeStop.Register(this); this.mCa.Promise) : 1
    }
    PauseByTimeStop()
    {
        WuWaGoTimeStop.PauseTimerHandle(this.TDe)
    }
    ResumeByTimeStop()
    {
        WuWaGoTimeStop.ResumeTimerHandle(this.TDe)
    }
    CancelByTimeStop(t)
    {
        this.$ne(1)
    }
    $ne(t)
    {
        this.ud0 || (this.ud0 = !0; this.n0y?.(); this.n0y = void 0; this.TDe?.Valid() && TimerSystem_1.TimerSystem.Remove(this.TDe); this.mCa.SetResult(t))
    }
}
class WuWaGoTimeStop
{
    static get IsPaused()
    {
        return 0 < this.u0y.size
    }
    static Begin(t)
    {
        var i = ++this.c0y;
        return this.u0y.set(i, t);
        1 === this.u0y.size && this.d0y(), i
    }
    static End(t)
    {
        !this.u0y.delete(t) || this.IsPaused || this.m0y()
    }
    static Register(t; i = 0)
    {
        if (1 === i) return () =>
        {};
        this.g0y.add(t);
        this.IsPaused && this.f0y(t);
        let s = !0;
        return () =>
        {
            s && (s = !1; this.g0y.delete(t))
        }
    }
    static async Wait(t)
    {
        return new WuWaGoTimeStopWait(t).Run()
    }
    static CancelAll(t)
    {
        for (const i of [...this.g0y]) i.CancelByTimeStop?.(t);
        this.g0y.clear();
        this.u0y.clear()
    }
    static Clear()
    {
        this.CancelAll("WuWaGoTimeStop.Clear");
        this.c0y = 0
    }
    static PauseTimerHandle(t)
    {
        t?.Valid() && !t.IsPause() && t.Pause()
    }
    static ResumeTimerHandle(t)
    {
        t?.Valid() && t.IsPause() && t.Resume()
    }
    static d0y()
    {
        for (const t of this.g0y) this.f0y(t)
    }
    static m0y()
    {
        for (const t of this.g0y) this.C0y(t)
    }
    static f0y(t)
    {
        t.PausedByTimeStop || (t.PausedByTimeStop = !0, t.PauseByTimeStop())
    }
    static C0y(t)
    {
        t.PausedByTimeStop && (t.PausedByTimeStop = !1, t.ResumeByTimeStop())
    }
}(exports.WuWaGoTimeStop = WuWaGoTimeStop).c0y = 0;
WuWaGoTimeStop.u0y = new Map;
WuWaGoTimeStop.g0y = new Set;
//# sourceMappingURL=WuWaGoTimeStop.js.map
