"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ProgressItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class ProgressItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    SetActive(e) {
        this.GetItem(0)
            ?.SetUIActive(!e), this.GetItem(1)
            ?.SetUIActive(e)
    }
}
exports.ProgressItem = ProgressItem;
//# sourceMappingURL=ProgressItem.js.map
