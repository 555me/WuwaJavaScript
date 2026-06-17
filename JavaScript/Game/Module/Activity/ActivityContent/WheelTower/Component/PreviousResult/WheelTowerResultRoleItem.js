"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerResultRoleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class WheelTowerResultRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    Refresh(e, r, t) {
        this.GetItem(2)
            ?.SetUIActive(!1), this.GetText(3)
            ?.SetUIActive(!1), this.GetItem(4)
            ?.SetUIActive(!1), this.GetItem(5)
            ?.SetUIActive(!0), this.GetItem(6)
            ?.SetUIActive(!1);
        let s = e;
        ModelManager_1.ModelManager.RoleModel.IsMainRole(e) && (s = ModelManager_1.ModelManager.RoleModel
            .GetCurSelectMainRoleId());
        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(s)
            .Card;
        this.SetTextureShowUntilLoaded(e, this.GetTexture(1))
    }
}
exports.WheelTowerResultRoleItem = WheelTowerResultRoleItem;
//# sourceMappingURL=WheelTowerResultRoleItem.js.map
