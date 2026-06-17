"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchBuffRemindDayItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class FloroRanchBuffRemindDayItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText]
        ]
    }
    Refresh(e) {
        e ? (this.GetArtText(0)
                .SetText(e.RemindDay.toString()), this.GetRootItem()
                .SetUIActive(!0)) : this.GetRootItem()
            .SetUIActive(!1)
    }
}
exports.FloroRanchBuffRemindDayItem = FloroRanchBuffRemindDayItem;
//# sourceMappingURL=FloroRanchBuffRemindDayItem.js.map
