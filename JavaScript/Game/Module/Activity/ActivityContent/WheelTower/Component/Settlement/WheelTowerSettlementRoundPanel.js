"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSettlementRoundPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerSettlementRoundPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    RefreshRoundScore(e) {
        this.GetText(1)
            .SetText(e.toString())
    }
    RefreshRoundTitle(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e)
    }
}
exports.WheelTowerSettlementRoundPanel = WheelTowerSettlementRoundPanel;
//# sourceMappingURL=WheelTowerSettlementRoundPanel.js.map
