"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PilotThrowAimItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class PilotThrowAimItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        this.GetItem(0)
            ?.SetUIActive(!0), this.GetItem(1)
            ?.SetUIActive(!1)
    }
    OnFocusTarget(e) {
        e ? (this.GetItem(0)
            ?.SetUIActive(!1), this.GetItem(1)
            ?.SetUIActive(!0), this.GetText(2)
            ?.SetText(e)) : (this.GetItem(0)
            ?.SetUIActive(!0), this.GetItem(1)
            ?.SetUIActive(!1))
    }
}
exports.PilotThrowAimItem = PilotThrowAimItem;
//# sourceMappingURL=PilotThrowAimItem.js.map
