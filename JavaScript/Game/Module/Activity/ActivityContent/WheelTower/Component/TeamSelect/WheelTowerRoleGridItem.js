"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRoleGridItem = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    TowerData_1 = require("../../../../../TowerDetailUi/TowerData"),
    WheelTowerDefine_1 = require("../../WheelTowerDefine");
class WheelTowerRoleGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.dFe = 0, this.Erf = void 0
    }
    OnStart() {
        this.BindOnCanExecuteChange(() => !1)
    }
    OnRefresh(o, e, r) {
        if (0 === o) {
            const g = {
                Type: 6,
                IsClickable: !1
            };
            this.Apply(g), void this.SetSelected(!1, !0)
        } else {
            this.dFe = o;
            var t = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(o),
                a = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o),
                i = ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo.GetRoleEnergy(o),
                l = ModelManager_1.ModelManager.WheelTowerModel.GetRoleSlot(o),
                l = -1 === l ? void 0 : l + 1,
                n = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(o),
                d = i <= 0,
                s = !n && !d && void 0 !== ModelManager_1.ModelManager.WheelTowerModel.CheckConflict(o);
            let e = 0;
            e = n ? ConfigManager_1.ConfigManager.TrialRoleConfig.GetTrialRoleConfig(o)?.Level ?? WheelTowerDefine_1.TEMPLATE_ROLE_LEVEL : a.GetLevelData().GetLevel();
            var M = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(o);
            const g = {
                Type: 2,
                Data: a,
                ItemConfigId: t,
                SkinId: a.GetRoleSkinId(),
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [e],
                ElementId: a.GetRoleConfig().ElementId,
                ShowCostData: {
                    Cost: i,
                    Color: 0 < i ? TowerData_1.highColor : TowerData_1.redColor
                },
                Index: l,
                IsDisable: d,
                SkillBranchIndex: -1 < M ? M : void 0
            };
            this.SetUseFixedAsync(!0), this.Apply(g), this.SetWarningTips(s), this.SetTemplateIcon(n);
            a = ModelManager_1.ModelManager.WheelTowerModel.IsEnhanceRole(t), i = (this.SetUpgradeArrow(a), ModelManager_1.ModelManager.WheelTowerModel.IsSelectRole(o));
            this.GetItemGridExtendToggle().SetToggleStateForce(i ? 1 : 0, !1)
        }
    }
    SetToggleClickCallback(e) {
        this.Erf = e
    }
    OnExtendToggleClicked() {
        this.Erf?.(this.dFe)
    }
}
exports.WheelTowerRoleGridItem = WheelTowerRoleGridItem;
//# sourceMappingURL=WheelTowerRoleGridItem.js.map