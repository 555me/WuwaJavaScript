"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBossTagItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class WheelTowerBossTagItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UISprite]
        ]
    }
    Refresh(e) {
        e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetTagConfigByTagId(e);
        this.GetText(1)
            .ShowTextNew(e.Name), this.GetSprite(0)
            .SetColor(UE.Color.FromHex(e.Color)), this.SetSpriteByPath(e.Path, this.GetSprite(2), !1)
    }
}
exports.WheelTowerBossTagItem = WheelTowerBossTagItem;
//# sourceMappingURL=WheelTowerBossTagItem.js.map
