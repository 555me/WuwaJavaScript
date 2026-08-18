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
        this.F6p = 0;
        this.N6e = 0;
        this.DGp = void 0;
        this.xGp = void 0;
        this.BGp = void 0;
        this.kGp = void 0;
        this.qGp = void 0;
        this.N6p = void 0;
        this.V6p = 0;
        this.H6p = !1;
        this.j6p = 0;
        this.fjp = !1;
        this.$6p = -1;
        this.W6p = 0;
        this.K6p = [];
        this.Q6p = void 0;
        this.X6p = void 0;
        this.Y6p = () =>
        {
            if (this.gU && this.fjp)
                if (this.W6p <= 0) this.z6p();
                else
                {
                    var i = this.$6p - this.le;
                    if (i < 0) this.z6p();
                    else
                    {
                        this.$6p--;
                        this.W6p--;
                        var t = this.J6p();
                        s = (this.Xqe(this.BGp, t; this.le, i); this.le + i);
                        this.Xqe(this.qGp, t, s, 1, !1);
                        for (const h of this.K6p) h.Play();
                        i = this.F6p - i - 1;
                        this.Xqe(this.kGp, t, s + 1, i)
                    }
                }
        }
    }
    Init(i, t, s, h, e, a)
    {
        this.gU = !0;
        this.DGp = i;
        this.xGp = t;
        this.BGp = s;
        this.kGp = h;
        this.qGp = e, a?.IsValid() && (this.V6p = MathUtils_1.MathUtils.SecondToMillisecond / QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_FRAME_PER_SECOND; this.N6p = a);
        var r = e.GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
        o = r.Num();
        for (let i = 0; i < o; i++) this.K6p.push(r.Get(i));
        0 < this.K6p.length && (i = this.K6p[0].GetPlayTween()) && (t = (0, puerts_1.toManualReleaseDelegate)(this.Y6p); this.X6p = i.RegisterOnComplete(t); this.Q6p = i)
    }
    Clear()
    {
        this.gU = !1;
        this.le = 0;
        this.rne = 0;
        this.F6p = 0;
        this.N6e = 0;
        this.DGp = void 0;
        this.xGp = void 0;
        this.BGp = void 0;
        this.kGp = void 0;
        this.qGp = void 0;
        this.W6p = 0;
        this.N6p = void 0;
        this.V6p = 0;
        this.H6p = !1;
        this.j6p = 0;
        this.$6p = -1;
        this.W6p = 0;
        for (const i of this.K6p) i.Stop();
        this.K6p.length = 0;
        this.Q6p && this.X6p && this.Q6p.UnregisterOnComplete(this.X6p);
        this.Q6p = void 0, (this.X6p = void 0, puerts_1.releaseManualReleaseDelegate)(this.Y6p)
    }
    TickRamBar(i)
    {
        var t;
        this.gU && this.H6p && this.N6p?.IsValid() && !(this.V6p <= 0) && (t = this.j6p / this.V6p % QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_MAX_FRAME; t = this.N6p.GetFloatValue(t); t = MathUtils_1.MathUtils.RangeClamp(t, 0, 1, QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_Y_MIN, QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_Y_MAX); this.xGp.SetAnchorOffsetY(t); this.j6p += i)
    }
    RefreshRam(i, t; s = !1)
    {
        var h;
        !this.gU || i < 0 || t < 0 || t < i || this.le === i && this.rne === t || (h = i < this.le ? this.le - i : 0; this.le = i; this.rne = t; this.F6p = this.rne > this.le ? this.rne - this.le : 0; this.Cjp(s, h))
    }
    SelectRam(i)
    {
        this.gU && this.N6e !== i && (this.N6e = i; this.pjp(), 0 < i ? this.Z6p() : this.e8p())
    }
    pjp()
    {
        var i = this.J6p();
        t = this.le > this.N6e ? this.le - this.N6e : 0;
        this.Xqe(this.DGp, i, 0, t);
        this.Xqe(this.xGp, i, t; this.N6e)
    }
    Cjp(i = !1; t = 0)
    {
        var s = this.J6p();
        h = this.le > this.N6e ? this.le - this.N6e : 0;
        if (this.Xqe(this.DGp, s, 0, h); this.Xqe(this.xGp, s, h; this.N6e), i && 0 < t) this.t8p(t);
        else
        {
            if (this.fjp)
            {
                h = this.$6p - this.le;
                if (0 <= h) return void this.Xqe(this.BGp, s; this.le, h);
                for (const e of this.K6p) e.Stop()
            }
            this.z6p()
        }
    }
    Z6p()
    {
        this.H6p || (this.H6p = !0; this.xGp.SetAnchorOffsetY(0); this.j6p = 0)
    }
    e8p()
    {
        this.H6p && (this.H6p = !1)
    }
    t8p(i)
    {
        var t;
        this.fjp ? (this.W6p += i, 0 <= (t = this.$6p - this.le) && this.Xqe(this.BGp; this.J6p(); this.le, t)) : (this.fjp = !0; this.BGp.SetUIActive(!0); this.qGp.SetUIActive(!0); this.$6p = this.le + i - 1; this.W6p += i; this.Y6p())
    }
    z6p()
    {
        this.fjp = !1;
        this.Xqe(this.kGp; this.J6p(); this.le; this.F6p);
        this.BGp.SetUIActive(!1);
        this.qGp.SetUIActive(!1);
        this.$6p = -1;
        this.W6p = 0
    }
    J6p()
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
