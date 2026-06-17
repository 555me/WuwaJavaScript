"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LoopAutoScrollView = void 0;
const TickSystem_1 = require("../../../../Core/Tick/TickSystem");
LguiUtil_1 = require("../LguiUtil");
class LoopAutoScrollView
{

    constructor(t, i, s, h; o = !0)
    {

        this.Horizontal = !0;
        this.HG = void 0;
        this.SAu = void 0;
        this.Pe = [];
        this.e4 = [];
        this.jjC = [];
        this.Ist = 0;
        this.$jC = 2;
        this.cp = !1;
        this.ItemLength = 0;
        this.WjC = 0;
        this.KjC = 0;
        this.sKe = TickSystem_1.TickSystem.InvalidId;
        this.QGo = void 0;
        this.QjC = 0;
        this.QDa = void 0;
        this.J_ = t =>
        {

            if (this.cp && 0 !== this.Ist && !(this.jjC.length <= 0))
            {

                var i = -(this.Ist * t);
                for (const e of this.jjC)
                {

                    var s = e.GetRootItem();
                    this.Horizontal ? s.SetAnchorOffsetX(s.GetAnchorOffsetX() + i) : s.SetAnchorOffsetY(s.GetAnchorOffsetY() + i)
                }
                if (this.KjC += i, Math.abs(this.KjC) >= this.ItemLength)
                {

                    var h = Math.floor(Math.abs(this.KjC) / this.ItemLength);
                    o = this.KjC < 0;
                    for (let t = 0; t < h; t++) this.VuC(o);
                    t = (o ? -1 : 1) * h * this.ItemLength;
                    this.KjC -= t
                }
            }
        };
        this.HG = t;
        this.SAu = i;
        this.SAu.SetUIActive(!1);
        this.QDa = s;
        this.QGo = h;
        this.Horizontal = o
    }
    async ReloadItems(i)
    {

        this.Pe = i;
        this.ItemLength = this.Horizontal ? this.SAu.GetWidth() : this.SAu.GetHeight();
        var s = this.SAu.GetPivot();
        h = (this.QjC = this.XjC(); this.e4);
        i = h.length;
        o = (this.WjC = 0; this.KjC = 0; this.jjC.length = 0, []);
        for (let t = i; t < this.QjC; t++)
        {

            var e = LguiUtil_1.LguiUtil.CopyItem(this.SAu; this.QDa);
            r = this.QGo();
            o.push(r.CreateByActorAsync(e.GetOwner())), h.push(r)
        }
        0 < o.length && await Promise.all(o);
        for (let t = 0; t < this.QjC; t++)
        {

            var l;
            c = h[t];
            a = c.GetRootItem();
            v = t - 1;
            a = (this.Horizontal ? (l = (s.X - .5) * this.ItemLength; a.SetAnchorOffsetX(v * this.ItemLength + l)) : (l = (s.Y - .5) * this.ItemLength; a.SetAnchorOffsetY(v * this.ItemLength + l)); a.SetUIActive(!0), (v + this.Pe.length) % this.Pe.length);
            c.Refresh?.(this.Pe[a]);
            this.jjC.push(c)
        }
        for (let t = this.QjC; t < h.length; t++) h[t].GetRootItem().SetUIActive(!1)
    }
    StartAutoScroll(t)
    {

        this.Ist = t;
        this.StopAutoScroll();
        this.cp = !0;
        this.sKe = TickSystem_1.TickSystem.Add(this.J_, "LoopAutoScrollView", 0, !0, void 0, !0).Id
    }
    StopAutoScroll()
    {

        this.cp = !1;
        this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe); this.sKe = TickSystem_1.TickSystem.InvalidId)
    }
    XjC()
    {

        var t = this.Horizontal ? this.HG.GetWidth() : this.HG.GetHeight();
        return Math.ceil(t / this.ItemLength) + this.$jC
    }
    VuC(s)
    {

        if (!(this.QjC <= 0 || this.jjC.length <= 0 || this.Pe.length <= 0))
        {

            var h;
            o = this.Pe.length;
            let t = void 0;
            i = 0;
            s ? (t = this.jjC.shift(); this.WjC = (this.WjC + 1) % o; i = (this.WjC + this.QjC - this.$jC) % o; s = this.jjC[this.jjC.length - 1].GetRootItem(); h = t.GetRootItem(); this.Horizontal ? h.SetAnchorOffsetX(s.GetAnchorOffsetX() + this.ItemLength) : h.SetAnchorOffsetY(s.GetAnchorOffsetY() + this.ItemLength); this.jjC.push(t)) : (t = this.jjC.pop(); this.WjC = (this.WjC - 1 + o) % o; i = this.WjC; h = this.jjC[0].GetRootItem(); s = t.GetRootItem(); this.Horizontal ? s.SetAnchorOffsetX(h.GetAnchorOffsetX() - this.ItemLength) : s.SetAnchorOffsetY(h.GetAnchorOffsetY() - this.ItemLength); this.jjC.unshift(t)), t?.Refresh?.(this.Pe[i])
        }
    }
}
exports.LoopAutoScrollView = LoopAutoScrollView;
//# sourceMappingURL=LoopAutoScrollView.js.map
