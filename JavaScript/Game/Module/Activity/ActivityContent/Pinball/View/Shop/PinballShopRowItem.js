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
        super(...arguments), this.Qfp = void 0, this.SAu = void 0, this.Osp = [], this.Fsp = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ], this.BtnBindInfo = []
    }
    OnStart() {
        this.Qfp = this.GetItem(0), this.SAu = this.GetItem(1), this.Qfp?.IsValid() && this.SAu?.IsValid() && (this.SAu.SetUIParent(this.Qfp, !1), this.SAu.SetUIActive(!1))
    }
    Refresh(i, t, s) {
        this.GridIndex = s;
        var e = Math.min(i.length, MAX_ITEMS_PER_ROW);
        this.Nsp(e), this.Vsp(e);
        for (let t = 0; t < e; t++) {
            var r = this.Osp[t],
                h = this.Fsp[t],
                o = i[t];
            r && h && (r.SetUIActive(!0), h.Refresh(o, !1, s * MAX_ITEMS_PER_ROW + t))
        }
        for (let t = e; t < this.Osp.length; t++) this.Osp[t]?.SetUIActive(!1)
    }
    Clear() {}
    OnSelected(t) {}
    OnDeselected(t) {}
    GetKey(t, i) {
        return i
    }
    Nsp(t) {
        t = Math.min(t, MAX_ITEMS_PER_ROW);
        if (this.Qfp?.IsValid() && this.SAu?.IsValid())
            if (t <= 0) this.SAu.SetUIActive(!1);
            else {
                0 === this.Osp.length && this.Osp.push(this.SAu);
                var i = t - this.Osp.length;
                for (let t = 0; t < i; t++) {
                    var s = LguiUtil_1.LguiUtil.CopyItem(this.SAu, this.Qfp);
                    s.SetUIActive(!1), this.Osp.push(s)
                }
                var e = MAX_ITEMS_PER_ROW - this.Fsp.length;
                for (let t = 0; t < e; t++) this.Fsp.push(void 0)
            }
    }
    Vsp(i) {
        for (let t = 0; t < i; t++) {
            var s, e;
            this.Fsp[t] || (s = this.Osp[t]?.GetOwner()) && ((e = new PinballShopGridItem_1.PinballShopGridItem).CreateThenShowByActor(s), this.Fsp[t] = e)
        }
    }
}
exports.PinballShopRowItem = PinballShopRowItem;
//# sourceMappingURL=PinballShopRowItem.js.map