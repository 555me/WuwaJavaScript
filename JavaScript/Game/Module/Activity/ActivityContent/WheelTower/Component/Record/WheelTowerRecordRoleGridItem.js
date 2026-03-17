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
        var a = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e),
            t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(a),
            i = ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo.GetRoleEnergy(e),
            l = ModelManager_1.ModelManager.WheelTowerModel.GetRoleCost(e),
            d = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(e);
        let n = 0;
        n = d ? ConfigManager_1.ConfigManager.TrialRoleConfig.GetTrialRoleConfig(e)?.Level ?? WheelTowerDefine_1.TEMPLATE_ROLE_LEVEL : t.GetLevelData().GetLevel();
        e = {
            Type: 2,
            Data: t,
            ItemConfigId: a,
            SkinId: t.GetRoleConfig().SkinId,
            BottomTextId: "Text_LevelShow_Text",
            BottomTextParameter: [n],
            ElementId: t.GetRoleConfig().ElementId,
            ShowCostData: {
                Cost: i,
                Color: TowerData_1.highColor,
                Text: i - l + `(-${l})`
            }
        }, this.SetUseFixedAsync(!0), this.Apply(e), this.SetTemplateIcon(d), t = ModelManager_1.ModelManager.WheelTowerModel.IsEnhanceRole(a);
        this.SetUpgradeArrow(t)
    }
}
exports.WheelTowerRecordRoleGridItem = WheelTowerRecordRoleGridItem;
//# sourceMappingURL=WheelTowerRecordRoleGridItem.js.map