"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LoopAutoScrollView = void 0;
const TickSystem_1 = require("../../../../Core/Tick/TickSystem"),
    LguiUtil_1 = require("../LguiUtil");
class LoopAutoScrollView {
    constructor(t, i, s, h, o = !0) {
        this.Horizontal = !0, this.HG = void 0, this.SAu = void 0, this.Pe = [], this.e4 = [], this.a6C = [], this.Ist = 0, this.h6C = 2, this.cp = !1, this.ItemLength = 0, this.l6C = 0, this._6C = 0, this.sKe = TickSystem_1.TickSystem.InvalidId, this.QGo = void 0, this.u6C = 0, this.QDa = void 0, this.J_ = t => {
            if (this.cp && 0 !== this.Ist && !(this.a6C.length <= 0)) {
                var i = -(this.Ist * t);
                for (const e of this.a6C) {
                    var s = e.GetRootItem();
                    this.Horizontal ? s.SetAnchorOffsetX(s.GetAnchorOffsetX() + i) : s.SetAnchorOffsetY(s.GetAnchorOffsetY() + i)
                }
                if (this._6C += i, Math.abs(this._6C) >= this.ItemLength) {
                    var h = Math.floor(Math.abs(this._6C) / this.ItemLength),
                        o = this._6C < 0;
                    for (let t = 0; t < h; t++) this.D_C(o);
                    t = (o ? -1 : 1) * h * this.ItemLength;
                    this._6C -= t
                }
            }
        }, this.HG = t, this.SAu = i, this.SAu.SetUIActive(!1), this.QDa = s, this.QGo = h, this.Horizontal = o
    }
    async ReloadItems(i) {
        this.Pe = i, this.ItemLength = this.Horizontal ? this.SAu.GetWidth() : this.SAu.GetHeight();
        var s = this.SAu.GetPivot(),
            h = (this.u6C = this.c6C(), this.e4),
            i = h.length,
            o = (this.l6C = 0, this._6C = 0, this.a6C.length = 0, []);
        for (let t = i; t < this.u6C; t++) {
            var e = LguiUtil_1.LguiUtil.CopyItem(this.SAu, this.QDa),
                r = this.QGo();
            o.push(r.CreateByActorAsync(e.GetOwner())), h.push(r)
        }
        0 < o.length && await Promise.all(o);
        for (let t = 0; t < this.u6C; t++) {
            var l, c = h[t],
                a = c.GetRootItem(),
                v = t - 1,
                a = (this.Horizontal ? (l = (s.X - .5) * this.ItemLength, a.SetAnchorOffsetX(v * this.ItemLength + l)) : (l = (s.Y - .5) * this.ItemLength, a.SetAnchorOffsetY(v * this.ItemLength + l)), a.SetUIActive(!0), (v + this.Pe.length) % this.Pe.length);
            c.Refresh?.(this.Pe[a]), this.a6C.push(c)
        }
        for (let t = this.u6C; t < h.length; t++) h[t].GetRootItem().SetUIActive(!1)
    }
    StartAutoScroll(t) {
        this.Ist = t, this.StopAutoScroll(), this.cp = !0, this.sKe = TickSystem_1.TickSystem.Add(this.J_, "LoopAutoScrollView", 0, !0, void 0, !0).Id
    }
    StopAutoScroll() {
        this.cp = !1, this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe), this.sKe = TickSystem_1.TickSystem.InvalidId)
    }
    c6C() {
        var t = this.Horizontal ? this.HG.GetWidth() : this.HG.GetHeight();
        return Math.ceil(t / this.ItemLength) + this.h6C
    }
    D_C(s) {
        if (!(this.u6C <= 0 || this.a6C.length <= 0 || this.Pe.length <= 0)) {
            var h, o = this.Pe.length;
            let t = void 0,
                i = 0;
            s ? (t = this.a6C.shift(), this.l6C = (this.l6C + 1) % o, i = (this.l6C + this.u6C - this.h6C) % o, s = this.a6C[this.a6C.length - 1].GetRootItem(), h = t.GetRootItem(), this.Horizontal ? h.SetAnchorOffsetX(s.GetAnchorOffsetX() + this.ItemLength) : h.SetAnchorOffsetY(s.GetAnchorOffsetY() + this.ItemLength), this.a6C.push(t)) : (t = this.a6C.pop(), this.l6C = (this.l6C - 1 + o) % o, i = this.l6C, h = this.a6C[0].GetRootItem(), s = t.GetRootItem(), this.Horizontal ? s.SetAnchorOffsetX(h.GetAnchorOffsetX() - this.ItemLength) : s.SetAnchorOffsetY(h.GetAnchorOffsetY() - this.ItemLength), this.a6C.unshift(t)), t?.Refresh?.(this.Pe[i])
        }
    }
}
exports.LoopAutoScrollView = LoopAutoScrollView;
//# sourceMappingURL=LoopAutoScrollView.js.map