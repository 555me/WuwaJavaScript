"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CardDetailDurationItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class CardDetailDurationItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(e) {
        e.Tips && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Tips), this.GetText(1)
            .SetText(e.DurationDesc)
    }
}
exports.CardDetailDurationItem = CardDetailDurationItem;
//# sourceMappingURL=CardDetailDurationItem.js.map
