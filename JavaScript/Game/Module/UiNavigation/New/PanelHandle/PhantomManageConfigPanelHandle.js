"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomManageConfigPanelHandle = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
SpecialPanelHandleBase_1 = require("./SpecialPanelHandleBase");
class PhantomManageConfigPanelHandle extends SpecialPanelHandleBase_1.SpecialPanelHandleBase
{

    constructor()
    {

        super(...arguments);
        this.Ord = new Map;
        this.qrd = (a, t, n, r) =>
        {

            for (let e = t; e !== n; e += r)
                if (a[e]?.IsCanFocus()) return a[e]
        };
        this.Jo1 = (e, a) =>
        {

            let t = 0;
            n = 0;
            return e.IsValid() && (t = e.RootUIComp.hierarchyIndex), a.IsValid() && (n = a.RootUIComp.hierarchyIndex), t !== n ? t - n : -1
        }
    }
    AddNavigationListener(e, a, t)
    {

        var n = this.Ord.get(e) ?? [];
        n.includes(a) || (n.push(a), n.sort(this.Jo1); this.Ord.set(e, n))
    }
    FindNextFocusListener(e, a)
    {

        var e = this.Ord.get(e) ?? [];
        a.IsCanFocus() || (a = e.indexOf(a); 0 === e.length) || a <= 0 || (e = this.qrd(e, a - 1, -1, -1)) && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e.RootUIComp, !0)
    }
}
exports.PhantomManageConfigPanelHandle = PhantomManageConfigPanelHandle;
//# sourceMappingURL=PhantomManageConfigPanelHandle.js.map
