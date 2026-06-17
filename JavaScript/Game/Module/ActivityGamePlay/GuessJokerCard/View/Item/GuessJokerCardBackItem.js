"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerCardBackItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class GuessJokerCardBackItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetItem(0)
            .SetUIActive(!1), this.GetItem(1)
            .SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.GetItem(0)
            .SetUIActive(!1), this.GetItem(1)
            .SetUIActive(!1)
    }
}
exports.GuessJokerCardBackItem = GuessJokerCardBackItem;
//# sourceMappingURL=GuessJokerCardBackItem.js.map
