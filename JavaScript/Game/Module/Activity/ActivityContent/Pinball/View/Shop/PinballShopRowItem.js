"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballShopRowItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballShopGridItem_1 = require("./PinballShopGridItem"),
    MAX_ITEMS_PER_ROW = 5;
class PinballShopRowItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.gop = void 0, this.SAu = void 0, this.fop = [], this.Cop = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ], this.BtnBindInfo = []
    }
    OnStart() {
        this.gop = this.GetItem(0), this.SAu = this.GetItem(1), this.gop?.IsValid() && this.SAu?.IsValid() && (this.SAu.SetUIParent(this.gop, !1), this.SAu.SetUIActive(!1))
    }
    Refresh(i, t, s) {
        this.GridIndex = s;
        var e = Math.min(i.length, MAX_ITEMS_PER_ROW);
        this.vop(e), this.yop(e);
        for (let t = 0; t < e; t++) {
            var r = this.fop[t],
                h = this.Cop[t],
                o = i[t];
            r && h && (r.SetUIActive(!0), h.Refresh(o, !1, s * MAX_ITEMS_PER_ROW + t))
        }
        for (let t = e; t < this.fop.length; t++) this.fop[t]?.SetUIActive(!1)
    }
    Clear() {}
    OnSelected(t) {}
    OnDeselected(t) {}
    GetKey(t, i) {
        return i
    }
    vop(t) {
        if (t = Math.min(t, MAX_ITEMS_PER_ROW), this.gop?.IsValid() && this.SAu?.IsValid())
            if (t <= 0) this.SAu.SetUIActive(!1);
            else {
                0 === this.fop.length && this.fop.push(this.SAu);
                var i = t - this.fop.length;
                for (let t = 0; t < i; t++) {
                    var s = LguiUtil_1.LguiUtil.CopyItem(this.SAu, this.gop);
                    s.SetUIActive(!1), this.fop.push(s)
                }
                var e = MAX_ITEMS_PER_ROW - this.Cop.length;
                for (let t = 0; t < e; t++) this.Cop.push(void 0)
            }
    }
    yop(i) {
        for (let t = 0; t < i; t++) {
            var s, e;
            this.Cop[t] || (s = this.fop[t]?.GetOwner()) && ((e = new PinballShopGridItem_1.PinballShopGridItem).CreateThenShowByActor(s), this.Cop[t] = e)
        }
    }
}
exports.PinballShopRowItem = PinballShopRowItem;
//# sourceMappingURL=PinballShopRowItem.js.map