"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRoundTipsView = void 0;
const UE = require("ue"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    SHOW_TIME_MS = 3e3;
class WheelTowerRoundTipsView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.mNe = 0, this.NJf = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    OnStart() {
        var e = this.OpenParam;
        this.GetArtText(0)
            ?.SetText(e.toString()), this.GetItem(1)
            ?.SetUIActive(!0), this.GetText(2)
            ?.ShowTextNew("WheelTower_NextRoundTips"), this.GetText(3)
            ?.ShowTextNew("WheelTower_NextRoundName"), this.mNe = SHOW_TIME_MS
    }
    OnTick(e) {
        this.NJf || (this.mNe -= e, this.mNe <= 0 && (this.NJf = !0, this.CloseMe()))
    }
}
exports.WheelTowerRoundTipsView = WheelTowerRoundTipsView;
//# sourceMappingURL=WheelTowerRoundTipsView.js.map
