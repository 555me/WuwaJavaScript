"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PlotTextWriterComponent = void 0;
class PlotTextWriterComponent
{

    constructor()
    {

        this.jsi = void 0;
        this.pZ1 = void 0;
        this.kRC = void 0;
        this.sye = !1;
        this.Gjr = !1;
        this.qRC = void 0;
        this.bmp = void 0;
        this.OnTweenComplete = () =>
        {

            this.OnTextWriterAnimComplete()
        }
    }
    Init(t)
    {

        this.pZ1 = t.TextAnimComp;
        this.kRC = t.TweenComp;
        this.jsi = t.TextComponent;
        this.qRC = t.OnAnimCompleteDelegate;
        this.bmp = t.OnStopDelegate;
        this.kRC?.GetPlayTween()?.GetTweener()?.OnCompleteCallBack.Bind(this.OnTweenComplete)
    }
    SetPlayDuration(t)
    {

        var i = this.kRC?.GetPlayTween();
        i && (i.duration = t)
    }
    Play()
    {

        this.pZ1?.SetSelectorOffset(1);
        this.kRC?.Play();
        this.ORC();
        this.sye = !0
    }
    Stop()
    {

        this.sye && (this.GRC(); this.kRC?.Stop(); this.sye = !1; this.Gjr = !1; this.bmp?.())
    }
    Pause()
    {

        this.Gjr || this.sye && (this.kRC?.Pause(); this.Gjr = !0)
    }
    Resume()
    {

        this.Gjr && (this.Gjr = !1; this.kRC?.Resume())
    }
    JumpToEnd()
    {

        this.Stop();
        this.pZ1?.SetSelectorOffset(0)
    }
    Clear()
    {

        this.GRC();
        this.pZ1 = void 0;
        this.kRC = void 0
    }
    ORC()
    {

        this.kRC?.GetPlayTween()?.GetTweener()?.OnCompleteCallBack.Bind(this.OnTweenComplete)
    }
    GRC()
    {

        this.kRC?.GetPlayTween()?.GetTweener()?.OnCompleteCallBack.Unbind()
    }
    OnTextWriterAnimComplete()
    {

        this.sye = !1;
        this.Gjr = !1;
        this.GRC();
        this.qRC?.()
    }
    GetTweenComponent()
    {

        return this.kRC
    }
    GetTextComponent()
    {

        return this.jsi
    }
    GetTextAnimComponent()
    {

        return this.pZ1
    }
    GetIsPlaying()
    {

        return this.sye
    }
    GetIsPaused()
    {

        return this.Gjr
    }
}
exports.PlotTextWriterComponent = PlotTextWriterComponent;
//# sourceMappingURL=PlotTextWriterComponent.js.map
