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
        this.a4p = void 0;
        this.SAu = void 0;
        this.mfp = [];
        this.gfp = []
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]];
        this.BtnBindInfo = []
    }
    OnStart()
    {

        this.a4p = this.GetItem(0);
        this.SAu = this.GetItem(1);
        this.a4p?.IsValid() && this.SAu?.IsValid() && (this.SAu.SetUIParent(this.a4p, !1); this.SAu.SetUIActive(!1))
    }
    Refresh(i, t, s)
    {

        this.GridIndex = s;
        var e = Math.min(i.length, MAX_ITEMS_PER_ROW);
        this.ffp(e);
        this.Cfp(e);
        for (let t = 0; t < e; t++)
        {

            var r = this.mfp[t];
            h = this.gfp[t];
            o = i[t];
            r && h && (r.SetUIActive(!0), h.Refresh(o, !1, s * MAX_ITEMS_PER_ROW + t))
        }
        for (let t = e; t < this.mfp.length; t++) this.mfp[t]?.SetUIActive(!1)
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
    ffp(t)
    {

        t = Math.min(t, MAX_ITEMS_PER_ROW);
        if (this.a4p?.IsValid() && this.SAu?.IsValid())
            if (t <= 0) this.SAu.SetUIActive(!1);
            else
            {

                0 === this.mfp.length && this.mfp.push(this.SAu);
                var i = t - this.mfp.length;
                for (let t = 0; t < i; t++)
                {

                    var s = LguiUtil_1.LguiUtil.CopyItem(this.SAu; this.a4p);
                    s.SetUIActive(!1);
                    this.mfp.push(s)
                }
                var e = MAX_ITEMS_PER_ROW - this.gfp.length;
                for (let t = 0; t < e; t++) this.gfp.push(void 0)
            }
    }
    Cfp(i)
    {

        for (let t = 0; t < i; t++)
        {

            var s, e;
            this.gfp[t] || (s = this.mfp[t]?.GetOwner()) && ((e = new PinballShopGridItem_1.PinballShopGridItem).CreateThenShowByActor(s); this.gfp[t] = e)
        }
    }
}
exports.PinballShopRowItem = PinballShopRowItem;
//# sourceMappingURL=PinballShopRowItem.js.map
