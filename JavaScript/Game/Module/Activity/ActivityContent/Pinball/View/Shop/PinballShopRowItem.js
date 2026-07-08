"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PinballShopRowItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
PinballShopGridItem_1 = require("./PinballShopGridItem");
MAX_ITEMS_PER_ROW = 5;
class PinballShopRowItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.FHp = void 0;
        this.SAu = void 0;
        this.KCp = [];
        this.QCp = []
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]];
        this.BtnBindInfo = []
    }
    OnStart()
    {
        this.FHp = this.GetItem(0);
        this.SAu = this.GetItem(1);
        this.FHp?.IsValid() && this.SAu?.IsValid() && (this.SAu.SetUIParent(this.FHp, !1); this.SAu.SetUIActive(!1))
    }
    Refresh(i, t, s)
    {
        this.GridIndex = s;
        var e = Math.min(i.length, MAX_ITEMS_PER_ROW);
        this.XCp(e);
        this.YCp(e);
        for (let t = 0; t < e; t++)
        {
            var r = this.KCp[t];
            h = this.QCp[t];
            o = i[t];
            r && h && (r.SetUIActive(!0), h.Refresh(o, !1, s * MAX_ITEMS_PER_ROW + t))
        }
        for (let t = e; t < this.KCp.length; t++) this.KCp[t]?.SetUIActive(!1)
    }
    Clear()
    {}
    OnSelected(t)
    {}
    OnDeselected(t)
    {}
    GetKey(t, i)
    {
        return i
    }
    XCp(t)
    {
        t = Math.min(t, MAX_ITEMS_PER_ROW);
        if (this.FHp?.IsValid() && this.SAu?.IsValid())
            if (t <= 0) this.SAu.SetUIActive(!1);
            else
            {
                0 === this.KCp.length && this.KCp.push(this.SAu);
                var i = t - this.KCp.length;
                for (let t = 0; t < i; t++)
                {
                    var s = LguiUtil_1.LguiUtil.CopyItem(this.SAu; this.FHp);
                    s.SetUIActive(!1);
                    this.KCp.push(s)
                }
                var e = MAX_ITEMS_PER_ROW - this.QCp.length;
                for (let t = 0; t < e; t++) this.QCp.push(void 0)
            }
    }
    YCp(i)
    {
        for (let t = 0; t < i; t++)
        {
            var s, e;
            this.QCp[t] || (s = this.KCp[t]?.GetOwner()) && ((e = new PinballShopGridItem_1.PinballShopGridItem).CreateThenShowByActor(s); this.QCp[t] = e)
        }
    }
}
exports.PinballShopRowItem = PinballShopRowItem;
//# sourceMappingURL=PinballShopRowItem.js.map
