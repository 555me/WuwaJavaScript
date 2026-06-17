"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeChallengeButtonItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class RoguelikeChallengeButtonItem extends UiPanelBase_1.UiPanelBase {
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
            [3, UE.UIText],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.If0]
        ]
    }
    SetButtonCallback(e) {
        this.Ef0 = e
    }
    SetTxtScore(e) {
        this.GetText(3)
            .SetText(e.toString())
    }
    SetProcessingState(e) {
        this.GetItem(4)
            .SetUIActive(e)
    }
}
exports.RoguelikeChallengeButtonItem = RoguelikeChallengeButtonItem;
//# sourceMappingURL=RoguelikeBossChallengeButtonItem.js.map
