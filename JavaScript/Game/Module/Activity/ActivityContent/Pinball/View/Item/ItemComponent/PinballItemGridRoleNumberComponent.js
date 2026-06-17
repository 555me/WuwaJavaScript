"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballItemGridRoleNumberComponent = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../../Manager/ConfigManager"),
    PinballDefine_1 = require("../../../PinballDefine"),
    PinballItemGridComponentBase_1 = require("./PinballItemGridComponentBase");
class PinballItemGridRoleNumberComponent extends PinballItemGridComponentBase_1.PinballItemGridComponentBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    OnGetResourceId() {
        return "UiItem_ItemBaseNum"
    }
    OnRefresh(e) {
        e <= 0 ? this.SetActive(!1) : (this.SetActive(!0), e = ConfigManager_1.ConfigManager.UiResourceConfig
            .GetResourcePath(PinballDefine_1.PINBALL_ITEMBASE_NUMBER_RESID + e), this.SetSpriteByPath(e,
                this.GetSprite(0), !1))
    }
}
exports.PinballItemGridRoleNumberComponent = PinballItemGridRoleNumberComponent;
//# sourceMappingURL=PinballItemGridRoleNumberComponent.js.map
