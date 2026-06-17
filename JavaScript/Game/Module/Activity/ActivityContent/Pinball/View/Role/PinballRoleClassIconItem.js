"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleClassIconItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class PinballRoleClassIconItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture]
        ]
    }
    Refresh(e) {
        this.GetSprite(0)
            .SetColor(UE.Color.FromHex(e.BgColor)), this.SetTextureByPath(e.IconPath, this.GetTexture(1))
    }
}
exports.PinballRoleClassIconItem = PinballRoleClassIconItem;
//# sourceMappingURL=PinballRoleClassIconItem.js.map
