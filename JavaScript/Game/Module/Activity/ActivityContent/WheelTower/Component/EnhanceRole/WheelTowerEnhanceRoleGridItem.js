"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerEnhanceRoleGridItem = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
TowerData_1 = require("../../../../../TowerDetailUi/TowerData");
class WheelTowerEnhanceRoleGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.dFe = 0;
        this.Erf = void 0
    }
    OnStart()
    {
        this.GetItemGridExtendToggle().bLockStateOnSelect = !0
    }
    OnRefresh(e, t, i)
    {
        if (0 === e)
        {
            const r = {
                Type: 6,
                IsClickable: !1
            };
            this.Apply(r), void this.SetSelected(!1, !0)
        }
        else
        {
            this.dFe = e;
            var o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
            const r = {
                Type: 2,
                Data: o,
                ItemConfigId: e,
                SkinId: o.SkinId,
                BottomTextId: o.Name,
                ElementId: o.ElementId
            };
            o = ModelManager_1.ModelManager.WheelTowerModel.GetSpecialUpRoleAddEnergy(e);
            0 < o && (r.ShowCostData = {
                Text: "+" + o,
                Cost: 0,
                Color: TowerData_1.highColor
            });
            this.SetUseFixedAsync(!0);
            this.Apply(r);
            this.SetSelected(t, !0)
        }
    }
    SetToggleClickCallback(e)
    {
        this.Erf = e
    }
    OnExtendToggleStateChanged(e)
    {
        1 === e && this.Erf?.(this.dFe)
    }
    OnExtendToggleClicked()
    {
        this.IsSelected || this.Erf?.(this.dFe)
    }
    OnSelected(e)
    {
        this.SetSelected(!0, !0)
    }
    OnDeselected(e)
    {
        this.SetSelected(!1, !0)
    }
}
exports.WheelTowerEnhanceRoleGridItem = WheelTowerEnhanceRoleGridItem;
//# sourceMappingURL=WheelTowerEnhanceRoleGridItem.js.map
