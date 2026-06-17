"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRecordRoleGridItem = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    TowerData_1 = require("../../../../../TowerDetailUi/TowerData"),
    WheelTowerDefine_1 = require("../../WheelTowerDefine");
class WheelTowerRecordRoleGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    OnStart() {
        this.BindOnCanExecuteChange(() => !1), this.SetToggleInteractive(!1)
    }
    OnRefresh(e, r, o) {
        var a = e.RoleId,
            t = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(a),
            i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t),
            l = ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo.GetRoleEnergy(a),
            d = ModelManager_1.ModelManager.WheelTowerModel.GetRoleCost(a),
            n = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(a);
        let M = 0;
        M = n ? ConfigManager_1.ConfigManager.TrialRoleConfig.GetTrialRoleConfig(a)
            ?.Level ?? WheelTowerDefine_1.TEMPLATE_ROLE_LEVEL : i.GetLevelData()
            .GetLevel();
        a = {
                Type: 2,
                Data: i,
                ItemConfigId: t,
                SkinId: i.GetRoleConfig()
                    .SkinId,
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [M],
                ElementId: i.GetRoleConfig()
                    .ElementId,
                ShowCostData: {
                    Cost: l,
                    Color: TowerData_1.highColor,
                    Text: l - d + `(-${d})`
                },
                SkillBranchIndex: -1 < e.SkillBranchIndex ? e.SkillBranchIndex : void 0
            }, this.SetUseFixedAsync(!0), this.Apply(a), this.SetTemplateIcon(n), i = ModelManager_1
            .ModelManager.WheelTowerModel.IsEnhanceRole(t);
        this.SetUpgradeArrow(i)
    }
}
exports.WheelTowerRecordRoleGridItem = WheelTowerRecordRoleGridItem;
//# sourceMappingURL=WheelTowerRecordRoleGridItem.js.map
