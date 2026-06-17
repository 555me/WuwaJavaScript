"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchEntityDebugInfoItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class FloroRanchEntityDebugInfoItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    Refresh(e) {
        var s = this.GetText(0);
        e ? (s.SetUIActive(!0), s.SetText(e.DebugUiShowInfo())) : s.SetUIActive(!1)
    }
}
exports.FloroRanchEntityDebugInfoItem = FloroRanchEntityDebugInfoItem;
//# sourceMappingURL=FloroRanchEntityDebugInfoItem.js.map
