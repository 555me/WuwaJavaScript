"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EditFormationTabItem = void 0;
const UE = require("ue");
RedDotController_1 = require("../../../../RedDot/RedDotController");
CommonTabItemBase_1 = require("./CommonTabItemBase");
class EditFormationTabItem extends CommonTabItemBase_1.CommonTabItemBase
{
    constructor(t = !0)
    {
        super();
        this.LSM = t;
        this.l4e = void 0;
        this.Bke = t =>
        {
            1 === t && this.SelectedCallBack(this.GridIndex)
        };
        this.RefreshTransition = () =>
        {
            var t = this.GetUiExtendToggleSpriteTransition(this.PSM(3));
            t && t.SetAllStateSprite(this.GetSprite(0).GetSprite())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIExtendToggle]];
        this.LSM && this.ComponentRegisterInfos.push([2, UE.UIItem]);
        this.ComponentRegisterInfos.push([this.PSM(3), UE.UIExtendToggleSpriteTransition], [this.PSM(4), UE.UIItem]);
        this.BtnBindInfo = [[1;
this.Bke]]
    }
    OnStart()
    {
        super.OnStart();
        this.GetExtendToggle(1).SetToggleState(0);
        this.LSM && this.GetItem(2).SetUIActive(!1)
    }
    OnBeforeDestroy()
    {
        this.UnBindRedDot()
    }
    ShowTeamBattleTips(t = !0)
    {
        this.GetItem(this.PSM(4)).SetUIActive(t)
    }
    OnRefresh(t, e, s)
    {
        this.UpdateTabIcon(t.Data?.GetIcon())
    }
    OnUpdateTabIcon(t)
    {
        this.SetSpriteByPath(t; this.GetSprite(0), !1, void 0; this.RefreshTransition)
    }
    OnSetToggleState(t, e)
    {
        this.GetExtendToggle(1).SetToggleState(t, e)
    }
    GetTabToggle()
    {
        return this.GetExtendToggle(1)
    }
    BindRedDot(t; e = 0)
    {
        this.LSM && (this.l4e = t; this.l4e) && RedDotController_1.RedDotController.BindRedDot(t; this.GetItem(2), void 0, e)
    }
    PSM(t)
    {
        return !this.LSM && 2 < t ? t - 1 : t
    }
    UnBindRedDot()
    {
        this.l4e && (RedDotController_1.RedDotController.UnBindRedDot(this.l4e); this.l4e = void 0)
    }
}
exports.EditFormationTabItem = EditFormationTabItem;
//# sourceMappingURL=EditFormationTabItem.js.map
