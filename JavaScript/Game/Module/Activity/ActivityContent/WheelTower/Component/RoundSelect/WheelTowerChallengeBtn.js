"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerChallengeBtn = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class WheelTowerChallengeBtn extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Gke = void 0, this.ije = () => {
            this.ExecuteButtonFunction()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.ije]
        ]
    }
    SetRedDotVisible(e) {
        this.GetItem(3)
            .SetUIActive(e)
    }
    SetEnableClick(e) {
        this.GetButton(0)
            ?.SetSelfInteractive(e)
    }
    SetFunction(e) {
        this.Gke = e
    }
    ExecuteButtonFunction() {
        this.Gke && this.Gke()
    }
}
exports.WheelTowerChallengeBtn = WheelTowerChallengeBtn;
//# sourceMappingURL=WheelTowerChallengeBtn.js.map
