"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotTextWriterComponent = void 0;
class PlotTextWriterComponent {
    constructor() {
        this.jsi = void 0, this.pZ1 = void 0, this.jMC = void 0, this.sye = !1, this.Gjr = !1, this.$MC = void 0, this.Fnp = void 0, this.OnTweenComplete = () => {
            this.OnTextWriterAnimComplete()
        }
    }
    Init(t) {
        this.pZ1 = t.TextAnimComp, this.jMC = t.TweenComp, this.jsi = t.TextComponent, this.$MC = t.OnAnimCompleteDelegate, this.Fnp = t.OnStopDelegate, this.jMC?.GetPlayTween()?.GetTweener()?.OnCompleteCallBack.Bind(this.OnTweenComplete)
    }
    SetPlayDuration(t) {
        var i = this.jMC?.GetPlayTween();
        i && (i.duration = t)
    }
    Play() {
        this.pZ1?.SetSelectorOffset(1), this.jMC?.Play(), this.WMC(), this.sye = !0
    }
    Stop() {
        this.sye && (this.KMC(), this.jMC?.Stop(), this.sye = !1, this.Gjr = !1, this.Fnp?.())
    }
    Pause() {
        this.Gjr || this.sye && (this.jMC?.Pause(), this.Gjr = !0)
    }
    Resume() {
        this.Gjr && (this.Gjr = !1, this.jMC?.Resume())
    }
    JumpToEnd() {
        this.Stop(), this.pZ1?.SetSelectorOffset(0)
    }
    Clear() {
        this.KMC(), this.pZ1 = void 0, this.jMC = void 0
    }
    WMC() {
        this.jMC?.GetPlayTween()?.GetTweener()?.OnCompleteCallBack.Bind(this.OnTweenComplete)
    }
    KMC() {
        this.jMC?.GetPlayTween()?.GetTweener()?.OnCompleteCallBack.Unbind()
    }
    OnTextWriterAnimComplete() {
        this.sye = !1, this.Gjr = !1, this.KMC(), this.$MC?.()
    }
    GetTweenComponent() {
        return this.jMC
    }
    GetTextComponent() {
        return this.jsi
    }
    GetTextAnimComponent() {
        return this.pZ1
    }
    GetIsPlaying() {
        return this.sye
    }
    GetIsPaused() {
        return this.Gjr
    }
}
exports.PlotTextWriterComponent = PlotTextWriterComponent;
//# sourceMappingURL=PlotTextWriterComponent.js.map