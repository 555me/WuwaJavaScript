"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GolemHackingMatrixVerticalPanel = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
GolemHackingMatrixCodeButton_1 = require("./GolemHackingMatrixCodeButton");
class GolemHackingMatrixVerticalPanel extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor(t)
    {

        super();
        this.Proxy = t;
        this.OnHoverCallback = void 0;
        this.OnUnHoverCallback = void 0;
        this.OnClickedCallback = void 0;
        this.Layout = void 0;
        this.V2e = () =>
        {

            var t = new GolemHackingMatrixCodeButton_1.GolemHackingMatrixCodeButton(this.Proxy);
            return t.OnHoverCallback = this.OnHoverCallback;
            t.OnUnHoverCallback = this.OnUnHoverCallback;
            t.OnClickedCallback = this.OnClickedCallback, t
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIVerticalLayout], [1, UE.UIItem]]
    }
    OnStart()
    {

        this.Layout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0); this.V2e)
    }
    Refresh(t, e, i)
    {

        this.Layout.RefreshByData(t)
    }
    OnCodeHover(t)
    {

        for (const e of this.Layout.GetLayoutItemList()) e.OnCodeHover(t)
    }
    OnCodeUnHover()
    {

        for (const t of this.Layout.GetLayoutItemList()) t.OnCodeUnHover()
    }
    UpdateBtnActiveState()
    {

        for (const t of this.Layout.GetLayoutItemList()) t.UpdateBtnActiveState()
    }
    OnUnHoverFakeHide(t; e = !1)
    {

        var i = this.Layout.GetLayoutItemList();
        o = this.Proxy.GetRealHoverIndex(t, !1);
        if (e || t !== o)
            for (const r of i) r.CurData.Index !== o && !e || r.SetHoverFakeVisibility(!1)
    }
    OnHoverFakeVisible(t)
    {

        var e = this.Layout.GetLayoutItemList();
        i = this.Proxy.GetRealHoverIndex(t, !0);
        if (t !== i)
            for (const o of e) o.CurData.Index === i && o.SetHoverFakeVisibility(!0)
    }
    GetAllGrid()
    {

        return this.Layout.GetLayoutItemList()
    }
    GetCodeButtonByIndex(t)
    {

        for (const e of this.Layout.GetLayoutItemList())
            if (e.CurData.Index === t) return e
    }
}
exports.GolemHackingMatrixVerticalPanel = GolemHackingMatrixVerticalPanel;
//# sourceMappingURL=GolemHackingMatrixVerticalPanel.js.map
