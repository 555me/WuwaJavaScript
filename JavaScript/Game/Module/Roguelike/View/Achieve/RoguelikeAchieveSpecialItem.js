"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeAchieveSpecialItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RoguelikeAchieveSpecialItem extends GridProxyAbstract_1.GridProxyAbstract {
    Refresh(e, i, t) {
        var e = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRoguelikeSpecialConfig(e.GainEntry.ConfigId);
        e ? (this.SetTextureByPath(e.Icon, this.GetTexture(1)), (e = ConfigManager_1.ConfigManager
                .RoguelikeConfig.GetRoguelikeMiraclecreationColorConfig(e.ColorType))
            ?.SmallBg && this.SetTextureByPath(e.SmallBg, this.GetTexture(0)), this.GetTexture(0)
            .SetUIActive(!0), this.GetTexture(1)
            .SetUIActive(!0)) : (this.GetTexture(0)
            .SetUIActive(!1), this.GetTexture(1)
            .SetUIActive(!1))
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture]
        ]
    }
    OnStart() {
        this.GetTexture(0)
            .SetUIActive(!0), this.GetTexture(1)
            .SetUIActive(!1)
    }
}
exports.RoguelikeAchieveSpecialItem = RoguelikeAchieveSpecialItem;
//# sourceMappingURL=RoguelikeAchieveSpecialItem.js.map
