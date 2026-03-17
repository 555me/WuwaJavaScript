"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRecommendRoleGridItem = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class WheelTowerRecommendRoleGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    OnRefresh(e, r, o) {
        let a = e;
        ModelManager_1.ModelManager.RoleModel.IsMainRole(e) && (a = ModelManager_1.ModelManager.RoleModel.GetCorrectMainRoleConfig(e).Id);
        var e = ModelManager_1.ModelManager.RoleModel.IsHasRole(a),
            n = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(a),
            n = {
                Type: 2,
                ItemConfigId: a,
                SkinId: n.SkinId,
                BottomTextId: n.Name,
                ElementId: n.ElementId,
                IsDisable: !e
            };
        this.SetUseFixedAsync(!0), this.Apply(n)
    }
    OnCanExecuteChange() {
        return !1
    }
}
exports.WheelTowerRecommendRoleGridItem = WheelTowerRecommendRoleGridItem;
//# sourceMappingURL=WheelTowerRecommendRoleGridItem.js.map