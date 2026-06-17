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
        this.VFp = 0;
        this.N6e = 0;
        this.lBp = void 0;
        this._Bp = void 0;
        this.uBp = void 0;
        this.cBp = void 0;
        this.dBp = void 0;
        this.HFp = void 0;
        this.jFp = 0;
        this.$Fp = !1;
        this.WFp = 0;
        this.iVp = !1;
        this.KFp = -1;
        this.QFp = 0;
        this.XFp = [];
        this.YFp = void 0;
        this.zFp = void 0;
        this.JFp = () =>
        {

            if (this.gU && this.iVp)
                if (this.QFp <= 0) this.ZFp();
                else
                {

                    var i = this.KFp - this.le;
                    if (i < 0) this.ZFp();
                    else
                    {

                        this.KFp--;
                        this.QFp--;
                        var t = this.eNp();
                        s = (this.Xqe(this.uBp, t; this.le, i); this.le + i);
                        this.Xqe(this.dBp, t, s, 1, !1);
                        for (const h of this.XFp) h.Play();
                        i = this.VFp - i - 1;
                        this.Xqe(this.cBp, t, s + 1, i)
                    }
                }
        }
    }
    Init(i, t, s, h, e, a)
    {

        this.gU = !0;
        this.lBp = i;
        this._Bp = t;
        this.uBp = s;
        this.cBp = h;
        this.dBp = e, a?.IsValid() && (this.jFp = MathUtils_1.MathUtils.SecondToMillisecond / QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_FRAME_PER_SECOND; this.HFp = a);
        var r = e.GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
        o = r.Num();
        for (let i = 0; i < o; i++) this.XFp.push(r.Get(i));
        0 < this.XFp.length && (i = this.XFp[0].GetPlayTween()) && (t = (0, puerts_1.toManualReleaseDelegate)(this.JFp); this.zFp = i.RegisterOnComplete(t); this.YFp = i)
    }
    Clear()
    {

        this.gU = !1;
        this.le = 0;
        this.rne = 0;
        this.VFp = 0;
        this.N6e = 0;
        this.lBp = void 0;
        this._Bp = void 0;
        this.uBp = void 0;
        this.cBp = void 0;
        this.dBp = void 0;
        this.QFp = 0;
        this.HFp = void 0;
        this.jFp = 0;
        this.$Fp = !1;
        this.WFp = 0;
        this.KFp = -1;
        this.QFp = 0;
        for (const i of this.XFp) i.Stop();
        this.XFp.length = 0;
        this.YFp && this.zFp && this.YFp.UnregisterOnComplete(this.zFp);
        this.YFp = void 0, (this.zFp = void 0, puerts_1.releaseManualReleaseDelegate)(this.JFp)
    }
    TickRamBar(i)
    {

        var t;
        this.gU && this.$Fp && this.HFp?.IsValid() && !(this.jFp <= 0) && (t = this.WFp / this.jFp % QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_MAX_FRAME; t = this.HFp.GetFloatValue(t); t = MathUtils_1.MathUtils.RangeClamp(t, 0, 1, QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_Y_MIN, QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_Y_MAX); this._Bp.SetAnchorOffsetY(t); this.WFp += i)
    }
    RefreshRam(i, t; s = !1)
    {

        var h;
        !this.gU || i < 0 || t < 0 || t < i || this.le === i && this.rne === t || (h = i < this.le ? this.le - i : 0; this.le = i; this.rne = t; this.VFp = this.rne > this.le ? this.rne - this.le : 0; this.rVp(s, h))
    }
    SelectRam(i)
    {

        this.gU && this.N6e !== i && (this.N6e = i; this.oVp(), 0 < i ? this.tNp() : this.iNp())
    }
    oVp()
    {

        var i = this.eNp();
        t = this.le > this.N6e ? this.le - this.N6e : 0;
        this.Xqe(this.lBp, i, 0, t);
        this.Xqe(this._Bp, i, t; this.N6e)
    }
    rVp(i = !1; t = 0)
    {

        var s = this.eNp();
        h = this.le > this.N6e ? this.le - this.N6e : 0;
        if (this.Xqe(this.lBp, s, 0, h); this.Xqe(this._Bp, s, h; this.N6e), i && 0 < t) this.rNp(t);
        else
        {

            if (this.iVp)
            {

                h = this.KFp - this.le;
                if (0 <= h) return void this.Xqe(this.uBp, s; this.le, h);
                for (const e of this.XFp) e.Stop()
            }
            this.ZFp()
        }
    }
    tNp()
    {

        this.$Fp || (this.$Fp = !0; this._Bp.SetAnchorOffsetY(0); this.WFp = 0)
    }
    iNp()
    {

        this.$Fp && (this.$Fp = !1)
    }
    rNp(i)
    {

        var t;
        this.iVp ? (this.QFp += i, 0 <= (t = this.KFp - this.le) && this.Xqe(this.uBp; this.eNp(); this.le, t)) : (this.iVp = !0; this.uBp.SetUIActive(!0); this.dBp.SetUIActive(!0); this.KFp = this.le + i - 1; this.QFp += i; this.JFp())
    }
    ZFp()
    {

        this.iVp = !1;
        this.Xqe(this.cBp; this.eNp(); this.le; this.VFp);
        this.uBp.SetUIActive(!1);
        this.dBp.SetUIActive(!1);
        this.KFp = -1;
        this.QFp = 0
    }
    eNp()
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
