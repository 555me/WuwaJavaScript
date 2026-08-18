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
        this.SKv = void 0;
        this.ud0 = !1;
        this.RKv = () =>
        {
            this.$ne(0)
        }
    }
    async Run()
    {
        return this.TDe = TimerSystem_1.TimerSystem.Delay(this.RKv; this.gJs);
        this.TDe ? (this.SKv = WuWaGoTimeStop.Register(this); this.mCa.Promise) : 1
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
        this.ud0 || (this.ud0 = !0; this.SKv?.(); this.SKv = void 0; this.TDe?.Valid() && TimerSystem_1.TimerSystem.Remove(this.TDe); this.mCa.SetResult(t))
    }
}
class WuWaGoTimeStop
{
    static get IsPaused()
    {
        return 0 < this.LKv.size
    }
    static Begin(t)
    {
        var i = ++this.wKv;
        return this.LKv.set(i, t);
        1 === this.LKv.size && this.bKv(), i
    }
    static End(t)
    {
        !this.LKv.delete(t) || this.IsPaused || this.PKv()
    }
    static Register(t; i = 0)
    {
        if (1 === i) return () =>
        {};
        this.AKv.add(t);
        this.IsPaused && this.UKv(t);
        let s = !0;
        return () =>
        {
            s && (s = !1; this.AKv.delete(t))
        }
    }
    static async Wait(t)
    {
        return new WuWaGoTimeStopWait(t).Run()
    }
    static CancelAll(t)
    {
        for (const i of [...this.AKv]) i.CancelByTimeStop?.(t);
        this.AKv.clear();
        this.LKv.clear()
    }
    static Clear()
    {
        this.CancelAll("WuWaGoTimeStop.Clear");
        this.wKv = 0
    }
    static PauseTimerHandle(t)
    {
        t?.Valid() && !t.IsPause() && t.Pause()
    }
    static ResumeTimerHandle(t)
    {
        t?.Valid() && t.IsPause() && t.Resume()
    }
    static bKv()
    {
        for (const t of this.AKv) this.UKv(t)
    }
    static PKv()
    {
        for (const t of this.AKv) this.DKv(t)
    }
    static UKv(t)
    {
        t.PausedByTimeStop || (t.PausedByTimeStop = !0, t.PauseByTimeStop())
    }
    static DKv(t)
    {
        t.PausedByTimeStop && (t.PausedByTimeStop = !1, t.ResumeByTimeStop())
    }
}(exports.WuWaGoTimeStop = WuWaGoTimeStop).wKv = 0;
WuWaGoTimeStop.LKv = new Map;
WuWaGoTimeStop.AKv = new Set;
//# sourceMappingURL=WuWaGoTimeStop.js.map
