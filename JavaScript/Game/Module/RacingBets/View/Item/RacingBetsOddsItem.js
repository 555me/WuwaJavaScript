"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsOddsItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class RacingBetsOddsItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ITc = 0, this.on1 = 0, this.aM1 = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UIArtText],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    OnBeforeShow() {
        this.RefreshUi(this.ITc, this.on1, this.aM1)
    }
    RefreshUi(s, e, t) {
        this.ITc = s, this.on1 = e, this.aM1 = t, this.IsShowOrShowing && (this.GetArtText(0)
            .SetText(s.toString()), this.GetArtText(1)
            .SetText(e.toString()), this.GetItem(2)
            .SetUIActive(0 < e), this.GetItem(3)
            .SetUIActive(t))
    }
    SetItemOffset(s) {
        this.RootItem?.SetAnchorOffset(s)
    }
    SetVisible(s) {
        this.SetActive(s)
    }
}
exports.RacingBetsOddsItem = RacingBetsOddsItem;
//# sourceMappingURL=RacingBetsOddsItem.js.map
