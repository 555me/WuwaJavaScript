"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoSettleTipInfoItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class KurotatoSettleTipInfoItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(e, t) {
        this.GetText(0)
            .ShowTextNew(e), this.GetText(1)
            .SetText(t)
    }
}
exports.KurotatoSettleTipInfoItem = KurotatoSettleTipInfoItem;
//# sourceMappingURL=KurotatoSettleTipInfoItem.js.map
