"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeCompleteItem = exports.FlagChallengeLockItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class FlagChallengeLockItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ]
    }
    SetText(e) {
        this.GetText(1)
            .ShowTextNew(e)
    }
}
exports.FlagChallengeLockItem = FlagChallengeLockItem;
class FlagChallengeCompleteItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText]
        ]
    }
    SetText(e) {
        this.GetText(1)
            .ShowTextNew(e)
    }
}
exports.FlagChallengeCompleteItem = FlagChallengeCompleteItem;
//# sourceMappingURL=FlagChallengeStateItem.js.map
