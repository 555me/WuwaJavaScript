"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSeasonMedalSmallItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class WheelTowerSeasonMedalSmallItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture]
        ]
    }
    Refresh(e, r, a) {
        var e = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(e.GroupId);
        e && (this.GetTexture(2)
            ?.SetUIActive(e.IsMaxLevel), this.GetTexture(3)
            ?.SetUIActive(!e.IsMaxLevel), 0 !== e.CurrentMedalId) && (e = ConfigManager_1.ConfigManager
            .WheelTowerConfig?.GetMedalConfigById(e.CurrentMedalId)) && (this.SetTextureByPath(e.Background,
            this.GetTexture(0)), this.SetTextureByPath(e.Icon, this.GetTexture(1)))
    }
}
exports.WheelTowerSeasonMedalSmallItem = WheelTowerSeasonMedalSmallItem;
//# sourceMappingURL=WheelTowerSeasonMedalSmallItem.js.map
