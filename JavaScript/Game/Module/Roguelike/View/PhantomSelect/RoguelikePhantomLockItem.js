"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikePhantomLockItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class RoguelikePhantomLockItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ]
    }
    SetTextByTextId(e, ...t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e, t)
    }
    SetTextByText(e) {
        this.GetText(1)
            .SetText(e)
    }
    GetIconSprite() {
        return this.GetSprite(0)
    }
    SetSpriteVisible(e) {
        this.GetSprite(0)
            .SetUIActive(e)
    }
}
exports.RoguelikePhantomLockItem = RoguelikePhantomLockItem;
//# sourceMappingURL=RoguelikePhantomLockItem.js.map
