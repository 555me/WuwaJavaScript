"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.KurotatoLimitTimeRewardButton = exports.KurotatoNormalRewardButton = exports.KurotatoRewardButton =
    void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    RedDotController_1 = require("../../../../RedDot/RedDotController");
class KurotatoRewardButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ClickCallback = void 0, this.YP = () => {
            this.ClickCallback?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.YP]
        ]
    }
    SetLimitTimeTextShow(t) {
        this.GetItem(5)
            .SetUIActive(t)
    }
    SetLimitTimeText(t) {
        this.GetText(4)
            .SetText(t)
    }
    SetProgressNumText(t, e) {
        this.GetText(1)
            .SetText(t + "/" + e)
    }
    SetRedDotShow(t) {
        var e = this.GetItem(2);
        e && e.SetUIActive(t)
    }
}
class KurotatoNormalRewardButton extends(exports.KurotatoRewardButton = KurotatoRewardButton) {
    BindRedDot() {
        RedDotController_1.RedDotController.BindRedDot("RedDotKurotatoNormalRewardBtn", this.GetItem(2), void 0, 0)
    }
    UnBindRedDot() {
        RedDotController_1.RedDotController.UnBindRedDot("RedDotKurotatoLimitRewardBtn")
    }
}
exports.KurotatoNormalRewardButton = KurotatoNormalRewardButton;
class KurotatoLimitTimeRewardButton extends KurotatoRewardButton {
    BindRedDot() {
        RedDotController_1.RedDotController.BindRedDot("RedDotKurotatoLimitRewardBtn", this.GetItem(2), void 0, 0)
    }
    UnBindRedDot() {
        RedDotController_1.RedDotController.UnBindRedDot("RedDotKurotatoLimitRewardBtn")
    }
}
exports.KurotatoLimitTimeRewardButton = KurotatoLimitTimeRewardButton;
//# sourceMappingURL=KurotatoRewardButton.js.map
