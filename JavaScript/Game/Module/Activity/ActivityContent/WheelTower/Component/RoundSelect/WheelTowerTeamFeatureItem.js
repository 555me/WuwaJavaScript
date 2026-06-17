"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerTeamFeatureItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerTeamFeatureItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetTeamFeatureConfig(e);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Name), this.SetTextureByPath(e.Icon, this
            .GetTexture(0))
    }
}
exports.WheelTowerTeamFeatureItem = WheelTowerTeamFeatureItem;
//# sourceMappingURL=WheelTowerTeamFeatureItem.js.map
