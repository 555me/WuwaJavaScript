"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRankRoleHeadItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class PinballRankRoleHeadItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        var i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballRoleConfigById(e.RoleId);
        i && this.SetTextureByPath(i.MiddleIcon, this.GetTexture(0)), this.GetText(1)
            ?.SetUIActive(!0), this.GetText(1)
            ?.SetText("" + e.Level)
    }
}
exports.PinballRankRoleHeadItem = PinballRankRoleHeadItem;
//# sourceMappingURL=PinballRankRoleHeadItem.js.map
