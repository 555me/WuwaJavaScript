"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuickHackRamBar = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
QuickHackDefine_1 = require("../QuickHackDefine");
class QuickHackRamBar
{
    constructor()
    {
        this.gU = !1;
        this.le = 0;
        this.rne = 0;
        this.B6p = 0;
        this.N6e = 0;
        this.UGp = void 0;
        this.DGp = void 0;
        this.xGp = void 0;
        this.BGp = void 0;
        this.kGp = void 0;
        this.k6p = void 0;
        this.q6p = 0;
        this.G6p = !1;
        this.O6p = 0;
        this.ujp = !1;
        this.F6p = -1;
        this.N6p = 0;
        this.V6p = [];
        this.H6p = void 0;
        this.j6p = void 0;
        this.$6p = () =>
        {
            if (this.gU && this.ujp)
                if (this.N6p <= 0) this.W6p();
                else
                {
                    var i = this.F6p - this.le;
                    if (i < 0) this.W6p();
                    else
                    {
                        this.F6p--;
                        this.N6p--;
                        var t = this.K6p();
                        s = (this.Xqe(this.xGp, t; this.le, i); this.le + i);
                        this.Xqe(this.kGp, t, s, 1, !1);
                        for (const h of this.V6p) h.Play();
                        i = this.B6p - i - 1;
                        this.Xqe(this.BGp, t, s + 1, i)
                    }
                }
        }
    }
    Init(i, t, s, h, e, a)
    {
        this.gU = !0;
        this.UGp = i;
        this.DGp = t;
        this.xGp = s;
        this.BGp = h;
        this.kGp = e, a?.IsValid() && (this.q6p = MathUtils_1.MathUtils.SecondToMillisecond / QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_FRAME_PER_SECOND; this.k6p = a);
        var r = e.GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
        o = r.Num();
        for (let i = 0; i < o; i++) this.V6p.push(r.Get(i));
        0 < this.V6p.length && (i = this.V6p[0].GetPlayTween()) && (t = (0, puerts_1.toManualReleaseDelegate)(this.$6p); this.j6p = i.RegisterOnComplete(t); this.H6p = i)
    }
    Clear()
    {
        this.gU = !1;
        this.le = 0;
        this.rne = 0;
        this.B6p = 0;
        this.N6e = 0;
        this.UGp = void 0;
        this.DGp = void 0;
        this.xGp = void 0;
        this.BGp = void 0;
        this.kGp = void 0;
        this.N6p = 0;
        this.k6p = void 0;
        this.q6p = 0;
        this.G6p = !1;
        this.O6p = 0;
        this.F6p = -1;
        this.N6p = 0;
        for (const i of this.V6p) i.Stop();
        this.V6p.length = 0;
        this.H6p && this.j6p && this.H6p.UnregisterOnComplete(this.j6p);
        this.H6p = void 0, (this.j6p = void 0, puerts_1.releaseManualReleaseDelegate)(this.$6p)
    }
    TickRamBar(i)
    {
        var t;
        this.gU && this.G6p && this.k6p?.IsValid() && !(this.q6p <= 0) && (t = this.O6p / this.q6p % QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_MAX_FRAME; t = this.k6p.GetFloatValue(t); t = MathUtils_1.MathUtils.RangeClamp(t, 0, 1, QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_Y_MIN, QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_Y_MAX); this.DGp.SetAnchorOffsetY(t); this.O6p += i)
    }
    RefreshRam(i, t; s = !1)
    {
        var h;
        !this.gU || i < 0 || t < 0 || t < i || this.le === i && this.rne === t || (h = i < this.le ? this.le - i : 0; this.le = i; this.rne = t; this.B6p = this.rne > this.le ? this.rne - this.le : 0; this.cjp(s, h))
    }
    SelectRam(i)
    {
        this.gU && this.N6e !== i && (this.N6e = i; this.djp(), 0 < i ? this.Q6p() : this.X6p())
    }
    djp()
    {
        var i = this.K6p();
        t = this.le > this.N6e ? this.le - this.N6e : 0;
        this.Xqe(this.UGp, i, 0, t);
        this.Xqe(this.DGp, i, t; this.N6e)
    }
    cjp(i = !1; t = 0)
    {
        var s = this.K6p();
        h = this.le > this.N6e ? this.le - this.N6e : 0;
        if (this.Xqe(this.UGp, s, 0, h); this.Xqe(this.DGp, s, h; this.N6e), i && 0 < t) this.Y6p(t);
        else
        {
            if (this.ujp)
            {
                h = this.F6p - this.le;
                if (0 <= h) return void this.Xqe(this.xGp, s; this.le, h);
                for (const e of this.V6p) e.Stop()
            }
            this.W6p()
        }
    }
    Q6p()
    {
        this.G6p || (this.G6p = !0; this.DGp.SetAnchorOffsetY(0); this.O6p = 0)
    }
    X6p()
    {
        this.G6p && (this.G6p = !1)
    }
    Y6p(i)
    {
        var t;
        this.ujp ? (this.N6p += i, 0 <= (t = this.F6p - this.le) && this.Xqe(this.xGp; this.K6p(); this.le, t)) : (this.ujp = !0; this.xGp.SetUIActive(!0); this.kGp.SetUIActive(!0); this.F6p = this.le + i - 1; this.N6p += i; this.$6p())
    }
    W6p()
    {
        this.ujp = !1;
        this.Xqe(this.BGp; this.K6p(); this.le; this.B6p);
        this.xGp.SetUIActive(!1);
        this.kGp.SetUIActive(!1);
        this.F6p = -1;
        this.N6p = 0
    }
    K6p()
    {
        return -this.rne / 2 * QuickHackDefine_1.QUICK_HACK_PER_RAM_WIDTH
    }
    Xqe(i, t, s, h; e = !0)
    {
        h *= QuickHackDefine_1.QUICK_HACK_PER_RAM_WIDTH;
        t = t + s * QuickHackDefine_1.QUICK_HACK_PER_RAM_WIDTH + h / 2;
        i.SetAnchorOffsetX(t), e && i.SetWidth(h)
    }
}
exports.QuickHackRamBar = QuickHackRamBar;
//# sourceMappingURL=QuickHackRamBar.js.map
