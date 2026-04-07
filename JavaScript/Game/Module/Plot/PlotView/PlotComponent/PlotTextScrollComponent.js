"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotTextScrollComponent = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    SCROLL_ANIM_INTERVAL_TIME = 100;
class PlotTextScrollComponent {
    constructor() {
        this.jsi = void 0, this.wMC = void 0, this.PMC = 0, this.AMC = 0, this.DMC = 0, this.UMC = 0, this.sye = !1, this.Gjr = !1, this.EYa = !1, this.xMC = !1, this.BMC = void 0, this.jbn = void 0, this.kMC = void 0, this.qMC = void 0, this.OMC = () => {
            this.xMC = !1, this.GMC(), this.Play()
        }, this.Xbn = () => {
            this.jsi && this.wMC && (this.UMC = 0, this.kMC = TimerSystem_1.GameplayTimerSystem.Forever(this.FMC, SCROLL_ANIM_INTERVAL_TIME), this.EYa = !0)
        }, this.FMC = t => {
            var i = this.UMC / this.DMC;
            this.wMC?.SetScrollProgress(i), 1 <= i ? this.NMC() : this.UMC += t
        }
    }
    Init(t) {
        this.jsi = t.TextComponent, this.wMC = t.TextScrollView
    }
    SetCharReadSpeed(t) {
        this.AMC = t
    }
    SetDelayCharNum(t) {
        this.PMC = t
    }
    PlayNextFrame() {
        this.xMC || (this.xMC = !0, this.BMC = TimerSystem_1.GameplayTimerSystem.Next(this.OMC))
    }
    Play() {
        if (this.jsi && this.wMC && !this.sye && !this.Gjr) {
            var s = this.jsi.GetTextRenderSize().Y,
                h = this.wMC.GetRootComponent().GetHeight();
            if (!(s <= h)) {
                let t = this.PMC;
                s = this.jsi.GetDisplayCharLength(), h = (t = s <= this.PMC ? this.jsi.GetRenderLineCharNum(0) : t) / this.AMC * 1e3, s = s - t;
                let i = s;
                1 < this.jsi.GetRenderLineNum() && (i = s - this.jsi.GetRenderLineCharNum(0)), this.DMC = i / this.AMC * 1e3, this.jbn = TimerSystem_1.GameplayTimerSystem.Delay(this.Xbn, h), this.sye = !0
            }
        }
    }
    Stop() {
        this.xMC ? (this.xMC = !1, this.GMC()) : this.sye && this.av()
    }
    Pause() {
        this.sye && (this.EYa && this.kMC && TimerSystem_1.GameplayTimerSystem.Has(this.kMC) ? TimerSystem_1.GameplayTimerSystem.Pause(this.kMC) : this.jbn && TimerSystem_1.GameplayTimerSystem.Has(this.jbn) && TimerSystem_1.GameplayTimerSystem.Pause(this.jbn), this.Gjr = !0)
    }
    Resume() {
        this.sye && this.Gjr && (this.EYa && this.kMC && TimerSystem_1.GameplayTimerSystem.Has(this.kMC) ? TimerSystem_1.GameplayTimerSystem.Resume(this.kMC) : this.jbn && TimerSystem_1.GameplayTimerSystem.Has(this.jbn) && TimerSystem_1.GameplayTimerSystem.Resume(this.jbn), this.Gjr = !1)
    }
    JumpToEnd() {
        this.Stop(), this.wMC?.SetScrollProgress(1)
    }
    NMC() {
        this.EYa && (this.av(), this.qMC?.())
    }
    av() {
        this.xMC = !1, this.EYa = !1, this.sye = !1, this.Gjr = !1, this.UMC = 0, this.VMC(), this.HMC(), this.GMC()
    }
    Clear() {
        this.av()
    }
    GMC() {
        this.BMC && TimerSystem_1.GameplayTimerSystem.Has(this.BMC) && TimerSystem_1.GameplayTimerSystem.Remove(this.BMC), this.BMC = void 0
    }
    VMC() {
        this.kMC && TimerSystem_1.GameplayTimerSystem.Has(this.kMC) && TimerSystem_1.GameplayTimerSystem.Remove(this.kMC), this.kMC = void 0
    }
    HMC() {
        this.jbn && TimerSystem_1.GameplayTimerSystem.Has(this.jbn) && TimerSystem_1.GameplayTimerSystem.Remove(this.jbn), this.jbn = void 0
    }
    GetTextWriterAnimDuration() {
        return this.DMC
    }
    GetTextComponent() {
        return this.jsi
    }
    GetTextScrollView() {
        return this.wMC
    }
    GetIsPlaying() {
        return this.sye
    }
    GetIsPaused() {
        return this.Gjr
    }
}
exports.PlotTextScrollComponent = PlotTextScrollComponent;
//# sourceMappingURL=PlotTextScrollComponent.js.map