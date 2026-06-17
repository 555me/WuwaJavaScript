"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BabelTowerRankRoleHeadItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class BabelTowerRankRoleHeadItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        var a = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleHeadIcon(e.RoleId);
        a && this.SetTextureByPath(a, this.GetTexture(0)), this.GetText(1)
            ?.SetUIActive(!0), this.GetText(1)
            ?.SetText("" + e.Level)
    }
}
exports.BabelTowerRankRoleHeadItem = BabelTowerRankRoleHeadItem;
//# sourceMappingURL=BabelTowerRankRoleHeadItem.js.map
