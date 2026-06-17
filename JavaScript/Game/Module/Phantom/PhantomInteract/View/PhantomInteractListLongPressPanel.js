"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractListLongPressPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class PhantomInteractListLongPressPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    SetFillProgress(e) {
        var s = this.GetSprite(0);
        s && s.SetFillAmount(e)
    }
}
exports.PhantomInteractListLongPressPanel = PhantomInteractListLongPressPanel;
//# sourceMappingURL=PhantomInteractListLongPressPanel.js.map
