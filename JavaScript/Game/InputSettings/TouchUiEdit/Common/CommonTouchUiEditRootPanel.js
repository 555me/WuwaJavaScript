"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonTouchUiEditRootPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class CommonTouchUiEditRootPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture]
        ]
    }
    GetItemAttachRoot() {
        return this.GetItem(0)
    }
    SetBackgroundTexture(e) {
        var t = this.GetTexture(1);
        t && 0 !== e.length ? (t?.SetUIActive(!0), this.SetTextureByPath(e, t)) : t?.SetUIActive(!1)
    }
}
exports.CommonTouchUiEditRootPanel = CommonTouchUiEditRootPanel;
//# sourceMappingURL=CommonTouchUiEditRootPanel.js.map
