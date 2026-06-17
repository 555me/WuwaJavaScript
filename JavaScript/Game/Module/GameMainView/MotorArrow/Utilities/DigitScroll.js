"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DigitScroll = void 0;
class DigitScroll
{

    constructor()
    {

        this.Current = 0;
        this.Target = 0;
        this.Speed = 0;
        this.Duration = 1e3
    }
    Init(t, s, i)
    {

        this.Current = t;
        this.Target = s;
        this.Duration = i
    }
    Tick(t)
    {

        return 0 !== this.Speed && (this.Current += this.Speed * t; this.Current >= this.Target == 0 < this.Speed) && (this.Current = this.Target; this.Speed = 0);
        this.Current
    }
    SetTarget(t)
    {

        return this.Target === t ? 0 : (t = (this.Target = t) - this.Current; this.Speed = t / this.Duration, t)
    }
    Reset(t)
    {

        this.Current = t;
        this.Target = t;
        this.Speed = 0
    }
    IsFinished()
    {

        return 0 === this.Speed
    }
}
exports.DigitScroll = DigitScroll;
//# sourceMappingURL=DigitScroll.js.map
