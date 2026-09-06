"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerFormationTeamTabItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class TowerFormationTeamTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnSelectCallback = void 0;
        this.Cke = t =>
        {
            1 === t && this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex; this.DisplayIndex, !0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Cke]]
    }
    OnStart()
    {
        this.GetItem(2)?.SetUIActive(!1)
    }
    Refresh(t, e, s)
    {
        this.GetText(1).ShowTextNew(t);
        this.EUt(e)
    }
    OnSelected(t)
    {
        this.EUt(!0);
        this.OnSelectCallback?.(this.GridIndex)
    }
    OnDeselected(t)
    {
        this.EUt(!1)
    }
    EUt(t)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(t ? 1 : 0, !1)
    }
}
exports.TowerFormationTeamTabItem = TowerFormationTeamTabItem;
//# sourceMappingURL=TowerFormationTeamTabItem.js.map
