"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FarmGoldDropDownItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class FarmGoldDropDownItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.B7 = void 0;
        this.Pe = void 0;
        this.CNe = void 0;
        this.jbe = t =>
        {
            this.Pe && this.B7?.(this.Pe.Id; this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIExtendToggle]];
        this.BtnBindInfo = [[1;
this.jbe]]
    }
    SetClickCallback(t)
    {
        this.B7 = t
    }
    SetActivityData(t)
    {
        this.CNe = t
    }
    Refresh(t, s, i)
    {
        this.Pe = t;
        this.GridIndex = i;
        this.GetText(0).SetText(this.CNe.GetDifficultTogText(t.Id));
        this.EUt(s)
    }
    EUt(t)
    {
        t = t ? 1 : 0;
        this.GetExtendToggle(1).SetToggleState(t)
    }
    OnSelected(t)
    {
        this.EUt(!0)
    }
    OnDeselected(t)
    {
        this.EUt(!1)
    }
}
exports.FarmGoldDropDownItem = FarmGoldDropDownItem;
//# sourceMappingURL=FarmGoldDropDownItem.js.map
