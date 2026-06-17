"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PayShopRoleRoundIconItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class PayShopRoleRoundIconItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    SetIconByPath(e) {
        this.SetTextureByPath(e, this.GetTexture(0))
    }
}
exports.PayShopRoleRoundIconItem = PayShopRoleRoundIconItem;
//# sourceMappingURL=PayShopRoleRoundIconItem.js.map
