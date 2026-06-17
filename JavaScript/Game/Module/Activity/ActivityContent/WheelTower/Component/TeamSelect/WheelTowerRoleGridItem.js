"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WheelTowerRoleGridItem = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
TowerData_1 = require("../../../../../TowerDetailUi/TowerData");
WheelTowerDefine_1 = require("../../WheelTowerDefine");
class WheelTowerRoleGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{

    constructor()
    {

        super(...arguments);
        this.dFe = 0;
        this.Erf = void 0
    }
    OnStart()
    {

        this.BindOnCanExecuteChange(() => !1)
    }
    OnRefresh(o, e, r)
    {

        var t = o.RoleId;
        if (0 === t)
        {

            const h = {

                Type: 6,
                IsClickable: !1
            };
            this.Apply(h), void this.SetSelected(!1, !0)
        }
        else
        {

            this.dFe = t;
            var a = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(t);
            i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t);
            l = ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo.GetRoleEnergy(t);
            n = ModelManager_1.ModelManager.WheelTowerModel.GetRoleSlot(t);
            n = -1 === n ? void 0 : n + 1;
            d = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(t);
            s = l <= 0;
            M = !d && !s && void 0 !== ModelManager_1.ModelManager.WheelTowerModel.CheckConflict(t);
            let e = 0;
            e = d ? ConfigManager_1.ConfigManager.TrialRoleConfig.GetTrialRoleConfig(t)?.Level ?? WheelTowerDefine_1.TEMPLATE_ROLE_LEVEL : i.GetLevelData().GetLevel();
            const h = {

                Type: 2,
                Data: i,
                ItemConfigId: a,
                SkinId: i.GetRoleSkinId(),
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [e],
                ElementId: i.GetRoleConfig().ElementId,
                ShowCostData:
                {

                    Cost: l,
                    Color: 0 < l ? TowerData_1.highColor : TowerData_1.redColor
                },
                Index: n,
                IsDisable: s,
                SkillBranchIndex: -1 < o.SkillBranchIndex ? o.SkillBranchIndex : void 0
            };
            this.SetUseFixedAsync(!0);
            this.Apply(h);
            this.SetWarningTips(M);
            this.SetTemplateIcon(d);
            i = ModelManager_1.ModelManager.WheelTowerModel.IsEnhanceRole(a);
            l = (this.SetUpgradeArrow(i), ModelManager_1.ModelManager.WheelTowerModel.IsSelectRole(t));
            this.GetItemGridExtendToggle().SetToggleStateForce(l ? 1 : 0, !1)
        }
    }
    SetToggleClickCallback(e)
    {

        this.Erf = e
    }
    OnExtendToggleClicked()
    {

        this.Erf?.(this.dFe)
    }
}
exports.WheelTowerRoleGridItem = WheelTowerRoleGridItem;
//# sourceMappingURL=WheelTowerRoleGridItem.js.map
