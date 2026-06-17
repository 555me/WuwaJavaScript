"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QtaCzBgAnchor = exports.QtaCzBgBarValue = exports.QtaCzBgBar = exports.QtaCzProgress = exports.QtaCzProgressData = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
PERCENT = .01;
class QtaCzProgressData
{

    constructor()
    {

        this.Init = 0;
        this.Max = 0;
        this.AutoSpeed = 0;
        this.AdditionSpeed = 0
    }
    InitByConfig(t)
    {

        this.Init = t.InitProgress * PERCENT;
        this.Max = t.MaxProgress * PERCENT;
        this.AutoSpeed = t.AutoSpeed * PERCENT;
        this.AdditionSpeed = t.AdditionSpeed * PERCENT
    }
}
exports.QtaCzProgressData = QtaCzProgressData;
class QtaCzProgress
{

    constructor()
    {

        this.FmC = new QtaCzProgressData;
        this.NmC = 0;
        this.VmC = 0;
        this.yT = 1;
        this.$ne = !1
    }
    InitByConfig(t; s = 0)
    {

        this.FmC.InitByConfig(t);
        this.NmC = s;
        this.FmC.Max < 0 && (t = this.FmC.Max; this.FmC.Max = t < 0 ? 1 - Math.abs(this.FmC.Max) : t);
        this.FmC.Init < 0 && (s = this.FmC.Init; this.VmC = MathUtils_1.MathUtils.Clamp(s < 0 ? this.FmC.Max + s : s, 0; this.FmC.Max))
    }
    SetSpeed(t)
    {

        this.FmC.AutoSpeed = t
    }
    get IsFinish()
    {

        return this.$ne
    }
    get Progress()
    {

        return this.VmC
    }
    Update(t; s = !1)
    {

        s = (this.FmC.AutoSpeed + (s ? this.FmC.AdditionSpeed : 0)) * t * .001 * this.yT;
        this.VmC = MathUtils_1.MathUtils.Clamp(this.VmC + s, 0; this.FmC.Max);
        t = this.VmC >= this.FmC.Max || this.VmC <= 0;
        if (t) switch (this.NmC)
        {

            case 0:
                break;
            case 1:
                var i = this.FmC.AutoSpeed + this.FmC.AdditionSpeed;
                this.VmC = 0 < i ? 0 : this.FmC.Max;
                this.yT = 1;
                break;
            case 2:
                this.yT = -this.yT;
                break;
            case 3:
                this.$ne = !0
        }
    }
}
exports.QtaCzProgress = QtaCzProgress;
class QtaCzBgBar
{

    constructor()
    {

        this.CzProgress = new QtaCzProgress;
        this.Anchor = void 0;
        this.Angle = 0
    }
    InitByConfig(t)
    {

        this.CzProgress.InitByConfig(t.Progress);
        this.Anchor = t.Anchor;
        this.Angle = t.Angle
    }
}
exports.QtaCzBgBar = QtaCzBgBar;
class QtaCzBgBarValue
{

    constructor()
    {

        this.Progress = 0;
        this.Anchor = void 0;
        this.Angle = 0
    }
}
exports.QtaCzBgBarValue = QtaCzBgBarValue;
class QtaCzBgAnchor
{

    constructor()
    {

        this.xuC = [];
        this.POC = 0;
        this.AOC = .25;
        this.EZd = 0;
        this.DOC = 1
    }
    InitParam(t; s = 1)
    {

        var i = [t.Anchor.R, t.Anchor.G, t.Anchor.B, t.Anchor.A];
        let h = 0;
        for (let t = 0; t < i.length - 1; t++) h = Math.max(.5 * Math.abs(i[t] - i[t + 1]), h);
        h = Math.max(.5 * i[0], h);
        h = Math.max(.5 * (1 - i[i.length - 1]), h);
        this.POC = h;
        this.xuC = i;
        this.EZd = t.Angle % 360;
        this.DOC = s
    }
    CheckIsValid(t, s)
    {

        if (1 <= s) return !0;
        var i, h;
        r = t - this.EZd * this.DOC;
        for (const a of this.xuC)
            if (i = a - this.POC * s; h = a + this.POC * s; i = (i + this.AOC) % 1; h = (h + this.AOC) % 1, i <= r && r <= h || h < i && (i <= r || r <= h)) return !0;
        return !1
    }
}
exports.QtaCzBgAnchor = QtaCzBgAnchor;
//# sourceMappingURL=QtaCustomizationTypes.js.map
