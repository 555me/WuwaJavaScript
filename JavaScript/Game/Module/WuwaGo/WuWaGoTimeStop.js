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
        this.tgy = void 0;
        this.ud0 = !1;
        this.sgy = () =>
        {
            this.$ne(0)
        }
    }
    async Run()
    {
        return this.TDe = TimerSystem_1.TimerSystem.Delay(this.sgy; this.gJs);
        this.TDe ? (this.tgy = WuWaGoTimeStop.Register(this); this.mCa.Promise) : 1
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
        this.ud0 || (this.ud0 = !0; this.tgy?.(); this.tgy = void 0; this.TDe?.Valid() && TimerSystem_1.TimerSystem.Remove(this.TDe); this.mCa.SetResult(t))
    }
}
class WuWaGoTimeStop
{
    static get IsPaused()
    {
        return 0 < this.agy.size
    }
    static Begin(t)
    {
        var i = ++this.hgy;
        return this.agy.set(i, t);
        1 === this.agy.size && this.lgy(), i
    }
    static End(t)
    {
        !this.agy.delete(t) || this.IsPaused || this._gy()
    }
    static Register(t; i = 0)
    {
        if (1 === i) return () =>
        {};
        this.ugy.add(t);
        this.IsPaused && this.cgy(t);
        let s = !0;
        return () =>
        {
            s && (s = !1; this.ugy.delete(t))
        }
    }
    static async Wait(t)
    {
        return new WuWaGoTimeStopWait(t).Run()
    }
    static CancelAll(t)
    {
        for (const i of [...this.ugy]) i.CancelByTimeStop?.(t);
        this.ugy.clear();
        this.agy.clear()
    }
    static Clear()
    {
        this.CancelAll("WuWaGoTimeStop.Clear");
        this.hgy = 0
    }
    static PauseTimerHandle(t)
    {
        t?.Valid() && !t.IsPause() && t.Pause()
    }
    static ResumeTimerHandle(t)
    {
        t?.Valid() && t.IsPause() && t.Resume()
    }
    static lgy()
    {
        for (const t of this.ugy) this.cgy(t)
    }
    static _gy()
    {
        for (const t of this.ugy) this.dgy(t)
    }
    static cgy(t)
    {
        t.PausedByTimeStop || (t.PausedByTimeStop = !0, t.PauseByTimeStop())
    }
    static dgy(t)
    {
        t.PausedByTimeStop && (t.PausedByTimeStop = !1, t.ResumeByTimeStop())
    }
}(exports.WuWaGoTimeStop = WuWaGoTimeStop).hgy = 0;
WuWaGoTimeStop.agy = new Map;
WuWaGoTimeStop.ugy = new Set;
//# sourceMappingURL=WuWaGoTimeStop.js.map
