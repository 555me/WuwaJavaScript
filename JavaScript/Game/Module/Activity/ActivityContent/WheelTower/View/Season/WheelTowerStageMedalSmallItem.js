"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerStageMedalSmallItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class WheelTowerStageMedalSmallItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UITexture]
        ]
    }
    Refresh(e, r, a) {
        var e = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(e.GroupId),
            t = !e || 0 === e.CurrentMedalId;
        this.GetItem(0)
            ?.SetUIActive(t), this.GetItem(1)
            ?.SetUIActive(!t), !t && e && (t = ConfigManager_1.ConfigManager.WheelTowerConfig
                ?.GetMedalConfigById(e.CurrentMedalId)) && (this.SetTextureByPath(t.Background, this.GetTexture(
                2)), this.SetTextureByPath(t.Icon, this.GetTexture(3)))
    }
}
exports.WheelTowerStageMedalSmallItem = WheelTowerStageMedalSmallItem;
//# sourceMappingURL=WheelTowerStageMedalSmallItem.js.map
