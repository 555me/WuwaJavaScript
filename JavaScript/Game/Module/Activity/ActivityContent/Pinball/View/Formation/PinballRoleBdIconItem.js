"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleBdIconItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class PinballRoleBdIconItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture]
        ]
    }
    RefreshItem(e) {
        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballBdConfigById(e);
        e && (this.SetTextureByPath(e.Icon, this.GetTexture(1)), this.GetSprite(0)
            .SetColor(UE.Color.FromHex(e.BgColor)))
    }
}
exports.PinballRoleBdIconItem = PinballRoleBdIconItem;
//# sourceMappingURL=PinballRoleBdIconItem.js.map
