"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PlotTextScrollComponent = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
SCROLL_ANIM_INTERVAL_TIME = 100;
class PlotTextScrollComponent
{

    constructor()
    {

        this.jsi = void 0;
        this.SRC = void 0;
        this.MRC = 0;
        this.ERC = 0;
        this.IRC = 0;
        this.TRC = 0;
        this.sye = !1;
        this.Gjr = !1;
        this.EYa = !1;
        this.RRC = !1;
        this.LRC = void 0;
        this.jbn = void 0;
        this.bRC = void 0;
        this.wRC = void 0;
        this.PRC = () =>
        {

            this.RRC = !1;
            this.ARC();
            this.Play()
        };
        this.Xbn = () =>
        {

            this.jsi && this.SRC && (this.TRC = 0; this.bRC = TimerSystem_1.GameplayTimerSystem.Forever(this.DRC, SCROLL_ANIM_INTERVAL_TIME); this.EYa = !0)
        };
        this.DRC = t =>
        {

            var i = this.TRC / this.IRC;
            this.SRC?.SetScrollProgress(i), 1 <= i ? this.URC() : this.TRC += t
        }
    }
    Init(t)
    {

        this.jsi = t.TextComponent;
        this.SRC = t.TextScrollView
    }
    SetCharReadSpeed(t)
    {

        this.ERC = t
    }
    SetDelayCharNum(t)
    {

        this.MRC = t
    }
    PlayNextFrame()
    {

        this.RRC || (this.RRC = !0; this.LRC = TimerSystem_1.GameplayTimerSystem.Next(this.PRC))
    }
    Play()
    {

        if (this.jsi && this.SRC && !this.sye && !this.Gjr)
        {

            var s = this.jsi.GetTextRenderSize().Y;
            h = this.SRC.GetRootComponent().GetHeight();
            if (!(s <= h))
            {

                let t = this.MRC;
                s = this.jsi.GetDisplayCharLength();
                h = (t = s <= this.MRC ? this.jsi.GetRenderLineCharNum(0) : t) / this.ERC * 1e3;
                s = s - t;
                let i = s;
                1 < this.jsi.GetRenderLineNum() && (i = s - this.jsi.GetRenderLineCharNum(0));
                this.IRC = i / this.ERC * 1e3;
                this.jbn = TimerSystem_1.GameplayTimerSystem.Delay(this.Xbn, h);
                this.sye = !0
            }
        }
    }
    Stop()
    {

        this.RRC ? (this.RRC = !1; this.ARC()) : this.sye && this.av()
    }
    Pause()
    {

        this.sye && (this.EYa && this.bRC && TimerSystem_1.GameplayTimerSystem.Has(this.bRC) ? TimerSystem_1.GameplayTimerSystem.Pause(this.bRC) : this.jbn && TimerSystem_1.GameplayTimerSystem.Has(this.jbn) && TimerSystem_1.GameplayTimerSystem.Pause(this.jbn); this.Gjr = !0)
    }
    Resume()
    {

        this.sye && this.Gjr && (this.EYa && this.bRC && TimerSystem_1.GameplayTimerSystem.Has(this.bRC) ? TimerSystem_1.GameplayTimerSystem.Resume(this.bRC) : this.jbn && TimerSystem_1.GameplayTimerSystem.Has(this.jbn) && TimerSystem_1.GameplayTimerSystem.Resume(this.jbn); this.Gjr = !1)
    }
    JumpToEnd()
    {

        this.Stop();
        this.SRC?.SetScrollProgress(1)
    }
    URC()
    {

        this.EYa && (this.av(); this.wRC?.())
    }
    av()
    {

        this.RRC = !1;
        this.EYa = !1;
        this.sye = !1;
        this.Gjr = !1;
        this.TRC = 0;
        this.xRC();
        this.BRC();
        this.ARC()
    }
    Clear()
    {

        this.av()
    }
    ARC()
    {

        this.LRC && TimerSystem_1.GameplayTimerSystem.Has(this.LRC) && TimerSystem_1.GameplayTimerSystem.Remove(this.LRC);
        this.LRC = void 0
    }
    xRC()
    {

        this.bRC && TimerSystem_1.GameplayTimerSystem.Has(this.bRC) && TimerSystem_1.GameplayTimerSystem.Remove(this.bRC);
        this.bRC = void 0
    }
    BRC()
    {

        this.jbn && TimerSystem_1.GameplayTimerSystem.Has(this.jbn) && TimerSystem_1.GameplayTimerSystem.Remove(this.jbn);
        this.jbn = void 0
    }
    GetTextWriterAnimDuration()
    {

        return this.IRC
    }
    GetTextComponent()
    {

        return this.jsi
    }
    GetTextScrollView()
    {

        return this.SRC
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
exports.PlotTextScrollComponent = PlotTextScrollComponent;
//# sourceMappingURL=PlotTextScrollComponent.js.map
