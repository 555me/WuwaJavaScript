"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballSettleUnlockTipsView = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballSettleUnlockTipsView extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    ShowTxt(e) {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), e)
    }
}
exports.PinballSettleUnlockTipsView = PinballSettleUnlockTipsView;
//# sourceMappingURL=PinballSettleUnlockTipsView.js.map
