"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBossBuffTip = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    WheelTowerBossBuffItem_1 = require("../Component/RoundSelect/WheelTowerBossBuffItem");
class WheelTowerBossBuffTip extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.XTt = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.XTt]
        ]
    }
    async OnBeforeStartAsync() {
        var e = new WheelTowerBossBuffItem_1.WheelTowerBossBuffItem;
        await e.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner()), e.Refresh(this.OpenParam)
    }
}
exports.WheelTowerBossBuffTip = WheelTowerBossBuffTip;
//# sourceMappingURL=WheelTowerBossBuffTip.js.map
