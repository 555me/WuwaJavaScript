"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeActivityNormalInstButton = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class RoguelikeActivityNormalInstButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Ef0 = void 0, this.If0 = () => {
            this.Ef0?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.If0]
        ]
    }
    SetButtonCallback(t) {
        this.Ef0 = t
    }
    SetProcessingState(t) {
        this.GetItem(3)
            .SetUIActive(t)
    }
}
exports.RoguelikeActivityNormalInstButton = RoguelikeActivityNormalInstButton;
//# sourceMappingURL=RoguelikeActivityNormalInstButton.js.map
