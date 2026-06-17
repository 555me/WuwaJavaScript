"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSeasonRewardInfoItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class WheelTowerSeasonRewardInfoItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture]
        ]
    }
    Refresh(e) {
        e = e[0].ItemId, e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e);
        this.SetTextureByPath(e.Icon, this.GetTexture(0)), this.SetTextureByPath(e.Icon, this.GetTexture(1)),
            this.SetTextureByPath(e.Icon, this.GetTexture(2))
    }
}
exports.WheelTowerSeasonRewardInfoItem = WheelTowerSeasonRewardInfoItem;
//# sourceMappingURL=WheelTowerSeasonRewardInfoItem.js.map
