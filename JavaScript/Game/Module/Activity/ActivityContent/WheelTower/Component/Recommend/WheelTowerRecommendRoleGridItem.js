"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRecommendRoleGridItem = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class WheelTowerRecommendRoleGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    OnRefresh(e, r, o) {
        let n = e.RoleId;
        ModelManager_1.ModelManager.RoleModel.IsMainRole(e.RoleId) && (n = ModelManager_1.ModelManager.RoleModel
            .GetCorrectMainRoleConfig(e.RoleId)
            .Id);
        var a = ModelManager_1.ModelManager.RoleModel.IsHasRole(n),
            d = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(n),
            d = {
                Type: 2,
                ItemConfigId: n,
                SkinId: d.SkinId,
                BottomTextId: d.Name,
                ElementId: d.ElementId,
                IsDisable: !a,
                SkillBranchIndex: -1 < e.SkillBranchIndex ? e.SkillBranchIndex : void 0
            };
        this.SetUseFixedAsync(!0), this.Apply(d)
    }
    OnCanExecuteChange() {
        return !1
    }
}
exports.WheelTowerRecommendRoleGridItem = WheelTowerRecommendRoleGridItem;
//# sourceMappingURL=WheelTowerRecommendRoleGridItem.js.map
