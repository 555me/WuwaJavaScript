"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerMedalDetailItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class WheelTowerMedalDetailItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UITexture]
        ]
    }
    Refresh(e) {
        var e = e.CurrentMedalId,
            s = 0 === e;
        this.GetTexture(0)
            ?.SetUIActive(s), this.GetTexture(3)
            ?.SetUIActive(s), this.GetTexture(1)
            ?.SetUIActive(!s), this.GetTexture(2)
            ?.SetUIActive(!s), this.GetTexture(4)
            ?.SetUIActive(!s), this.GetTexture(5)
            ?.SetUIActive(!s), s || (s = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetMedalConfigById(
            e)) && (this.SetTextureByPath(s.Background, this.GetTexture(1)), this.SetTextureByPath(s.Icon, this
                    .GetTexture(2)), this.SetTextureByPath(s.Background, this.GetTexture(4)), this
                .SetTextureByPath(s.Icon, this.GetTexture(5)))
    }
}
exports.WheelTowerMedalDetailItem = WheelTowerMedalDetailItem;
//# sourceMappingURL=WheelTowerMedalDetailItem.js.map
