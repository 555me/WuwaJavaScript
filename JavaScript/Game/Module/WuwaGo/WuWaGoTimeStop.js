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
        this.HDv = void 0;
        this.od0 = !1;
        this.QDv = () =>
        {
            this.$ne(0)
        }
    }
    async Run()
    {
        return this.TDe = TimerSystem_1.TimerSystem.Delay(this.QDv; this.gJs);
        this.TDe ? (this.HDv = WuWaGoTimeStop.Register(this); this.mCa.Promise) : 1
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
        this.od0 || (this.od0 = !0; this.HDv?.(); this.HDv = void 0; this.TDe?.Valid() && TimerSystem_1.TimerSystem.Remove(this.TDe); this.mCa.SetResult(t))
    }
}
class WuWaGoTimeStop
{
    static get IsPaused()
    {
        return 0 < this.XDv.size
    }
    static Begin(t)
    {
        var i = ++this.YDv;
        return this.XDv.set(i, t);
        1 === this.XDv.size && this.zDv(), i
    }
    static End(t)
    {
        !this.XDv.delete(t) || this.IsPaused || this.JDv()
    }
    static Register(t; i = 0)
    {
        if (1 === i) return () =>
        {};
        this.ZDv.add(t);
        this.IsPaused && this.eUv(t);
        let s = !0;
        return () =>
        {
            s && (s = !1; this.ZDv.delete(t))
        }
    }
    static async Wait(t)
    {
        return new WuWaGoTimeStopWait(t).Run()
    }
    static CancelAll(t)
    {
        for (const i of [...this.ZDv]) i.CancelByTimeStop?.(t);
        this.ZDv.clear();
        this.XDv.clear()
    }
    static Clear()
    {
        this.CancelAll("WuWaGoTimeStop.Clear");
        this.YDv = 0
    }
    static PauseTimerHandle(t)
    {
        t?.Valid() && !t.IsPause() && t.Pause()
    }
    static ResumeTimerHandle(t)
    {
        t?.Valid() && t.IsPause() && t.Resume()
    }
    static zDv()
    {
        for (const t of this.ZDv) this.eUv(t)
    }
    static JDv()
    {
        for (const t of this.ZDv) this.tUv(t)
    }
    static eUv(t)
    {
        t.PausedByTimeStop || (t.PausedByTimeStop = !0, t.PauseByTimeStop())
    }
    static tUv(t)
    {
        t.PausedByTimeStop && (t.PausedByTimeStop = !1, t.ResumeByTimeStop())
    }
}(exports.WuWaGoTimeStop = WuWaGoTimeStop).YDv = 0;
WuWaGoTimeStop.XDv = new Map;
WuWaGoTimeStop.ZDv = new Set;
//# sourceMappingURL=WuWaGoTimeStop.js.map
