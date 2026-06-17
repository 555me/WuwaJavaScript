"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchToyLevelItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FloroRanchToyLevelItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Level = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    OnStart() {
        this.GetItem(0)
            .SetUIActive(!1), this.GetItem(1)
            .SetUIActive(!1), this.GetText(2)
            .SetUIActive(!1)
    }
    Refresh(e) {
        this.Level !== e && (this.Level = e, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3),
            "Farm_ToyLevelText", this.Level))
    }
}
exports.FloroRanchToyLevelItem = FloroRanchToyLevelItem;
//# sourceMappingURL=FloroRanchToyLevelItem.js.map
