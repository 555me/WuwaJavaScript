"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PlotWaitingProxyComponent = void 0;
class PlotWaitingProxyComponent
{

    constructor()
    {

        this.FRC = !1;
        this.NRC = 0;
        this.H6 = 0;
        this.Gjr = !1;
        this.VRC = void 0;
        this.HRC = void 0;
        this.jRC = void 0;
        this.ATC = () =>
        {

            this.FRC = !1;
            this.Gjr = !1;
            this.H6 = 0;
            this.HRC?.()
        }
    }
    Init(t)
    {

        this.HRC = t.OnWaitingCompleteDelegate;
        this.jRC = t.OnWaitingCancelDelegate;
        this.VRC = t.OnWaitingStartDelegate
    }
    Wait(t)
    {

        this.FRC || (this.NRC = t; this.H6 = 0; this.FRC = !0; this.Gjr = !1; this.VRC?.())
    }
    Cancel()
    {

        this.FRC && (this.jRC?.(); this.FRC = !1; this.Gjr = !1; this.H6 = 0)
    }
    Pause()
    {

        this.FRC && (this.Gjr = !0)
    }
    Resume()
    {

        this.FRC && (this.Gjr = !1)
    }
    OnTick(t)
    {

        this.FRC && !this.Gjr && (this.H6 += t; this.H6 >= this.NRC) && this.ATC()
    }
    Clear()
    {

        this.FRC = !1;
        this.Gjr = !1;
        this.H6 = 0
    }
    GetIsWaiting()
    {

        return this.FRC
    }
    GetWaitDuration()
    {

        return this.NRC
    }
    GetIsPaused()
    {

        return this.Gjr
    }
}
exports.PlotWaitingProxyComponent = PlotWaitingProxyComponent;
//# sourceMappingURL=PlotWaitingProxyComponent.js.map
