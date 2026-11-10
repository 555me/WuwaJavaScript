"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FarmGoldInstanceTabItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class FarmGoldInstanceTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.B7 = void 0;
        this.Pe = void 0;
        this.jbe = t =>
        {
            this.B7?.(this.Pe; this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [8, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [7, UE.UIExtendToggle], [9, UE.UIText]];
        this.BtnBindInfo = [[7;
this.jbe]]
    }
    SetClickCallback(t)
    {
        this.B7 = t
    }
    Refresh(t, s, i)
    {
        this.Pe = t;
        this.GetText(0).SetText((i + 1).toString());
        this.GetText(1).SetText(t.GetNameText());
        this.GetItem(4).SetUIActive(!t.GetIsOpen());
        this.GetItem(5).SetUIActive(t.GetRedDotState());
        this.GBl();
        this.EUt(s)
    }
    GBl()
    {
        var t = this.Pe;
        this.GetText(8)?.SetText(t.GetIsOpen() ? t.GetSubTitleText() : t.GetUnlockTimeText())
    }
    giM(t)
    {
        var s;
        this.Pe?.GetIsOpen() ? (s = 0 === this.Pe.GetPoint(); this.GetText(2).SetUIActive(!s); this.GetText(9).SetUIActive(s), s ? this.GetText(9).SetText("0") : this.GetText(2).SetText(this.Pe.GetSubTitleValueText(t))) : (this.GetText(2).SetUIActive(!1); this.GetText(9).SetUIActive(!1))
    }
    EUt(t)
    {
        var s = t ? 1 : 0;
        this.GetExtendToggle(7).SetToggleState(s);
        this.giM(t)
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
exports.FarmGoldInstanceTabItem = FarmGoldInstanceTabItem;
//# sourceMappingURL=FarmGoldInstanceTabItem.js.map
