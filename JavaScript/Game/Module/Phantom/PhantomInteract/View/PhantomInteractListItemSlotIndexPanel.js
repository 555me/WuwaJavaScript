"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractListItemSlotIndexPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class PhantomInteractListItemSlotIndexPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    SetIndex(e) {
        var t = this.GetText(0);
        t && t.SetText(e.toString())
    }
}
exports.PhantomInteractListItemSlotIndexPanel = PhantomInteractListItemSlotIndexPanel;
//# sourceMappingURL=PhantomInteractListItemSlotIndexPanel.js.map
