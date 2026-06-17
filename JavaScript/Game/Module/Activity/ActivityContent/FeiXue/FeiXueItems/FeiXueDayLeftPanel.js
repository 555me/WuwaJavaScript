"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FeiXueDayLeftPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class FeiXueDayLeftPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite]
        ]
    }
    SetPanelItemActive(e) {
        this.GetSprite(1)
            .SetUIActive(!0), e ? (this.GetSprite(0)
                ?.SetUIActive(!0), this.GetSprite(1)
                .SetColor(UE.Color.FromHex("#F8EB57FF"))) : (this.GetSprite(0)
                ?.SetUIActive(!1), this.GetSprite(1)
                .SetColor(UE.Color.FromHex("#FFFFFFFF")))
    }
    SetAllFinishState() {
        this.GetSprite(0)
            ?.SetUIActive(!1), this.GetSprite(1)
            ?.SetUIActive(!1)
    }
}
exports.FeiXueDayLeftPanel = FeiXueDayLeftPanel;
//# sourceMappingURL=FeiXueDayLeftPanel.js.map
