"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsDangoTerrainItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RacingBetsDangoTerrainItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        e = ConfigManager_1.ConfigManager.RacingBetsConfig.GetOrganConfig(e);
        e && (this.GetText(1)
            .ShowTextNew(e.Name), this.GetText(2)
            .ShowTextNew(e.Description), this.SetTextureShowUntilLoaded(e.IconPath, this.GetTexture(0)))
    }
}
exports.RacingBetsDangoTerrainItem = RacingBetsDangoTerrainItem;
//# sourceMappingURL=RacingBetsDangoTerrainItem.js.map
