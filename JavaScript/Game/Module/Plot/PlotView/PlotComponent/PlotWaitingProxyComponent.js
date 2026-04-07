"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotWaitingProxyComponent = void 0;
class PlotWaitingProxyComponent {
    constructor() {
        this.QMC = !1, this.XMC = 0, this.H6 = 0, this.Gjr = !1, this.YMC = void 0, this.zMC = void 0, this.JMC = void 0, this.FSC = () => {
            this.QMC = !1, this.Gjr = !1, this.H6 = 0, this.zMC?.()
        }
    }
    Init(t) {
        this.zMC = t.OnWaitingCompleteDelegate, this.JMC = t.OnWaitingCancelDelegate, this.YMC = t.OnWaitingStartDelegate
    }
    Wait(t) {
        this.QMC || (this.XMC = t, this.H6 = 0, this.QMC = !0, this.Gjr = !1, this.YMC?.())
    }
    Cancel() {
        this.QMC && (this.JMC?.(), this.QMC = !1, this.Gjr = !1, this.H6 = 0)
    }
    Pause() {
        this.QMC && (this.Gjr = !0)
    }
    Resume() {
        this.QMC && (this.Gjr = !1)
    }
    OnTick(t) {
        this.QMC && !this.Gjr && (this.H6 += t, this.H6 >= this.XMC) && this.FSC()
    }
    Clear() {
        this.QMC = !1, this.Gjr = !1, this.H6 = 0
    }
    GetIsWaiting() {
        return this.QMC
    }
    GetWaitDuration() {
        return this.XMC
    }
    GetIsPaused() {
        return this.Gjr
    }
}
exports.PlotWaitingProxyComponent = PlotWaitingProxyComponent;
//# sourceMappingURL=PlotWaitingProxyComponent.js.map