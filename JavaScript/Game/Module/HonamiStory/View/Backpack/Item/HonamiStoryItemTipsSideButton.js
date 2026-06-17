"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryItemTipsSideButton = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class HonamiStoryItemTipsSideButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickedCb = void 0, this.jYe = () => {
            this.OnClickedCb && this.OnClickedCb()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.jYe]
        ]
    }
    SetSpriteByResourceId(e) {
        e = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(e) ?? "";
        this.SetSpriteByPath(e, this.GetSprite(1), !1)
    }
    SetLocalTextNew(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e)
    }
}
exports.HonamiStoryItemTipsSideButton = HonamiStoryItemTipsSideButton;
//# sourceMappingURL=HonamiStoryItemTipsSideButton.js.map
