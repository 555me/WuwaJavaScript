"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSmallBuffItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    WheelTowerDefine_1 = require("../../WheelTowerDefine");
class WheelTowerSmallBuffItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eje = () => {
            UiManager_1.UiManager.OpenView("WheelTowerBuffSelectView", WheelTowerDefine_1
                .WHEEL_TOWER_VERSION_32)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [2, UE.UIItem],
            [1, UE.UIItem],
            [3, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.eje]
        ]
    }
    Refresh(e) {
        var r = 0 < e;
        this.GetItem(1)
            ?.SetUIActive(!r), this.GetItem(2)
            ?.SetUIActive(r), r && (r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetBuffConfigById(e),
                this.SetTextureShowUntilLoaded(r.Icon, this.GetTexture(3)))
    }
}
exports.WheelTowerSmallBuffItem = WheelTowerSmallBuffItem;
//# sourceMappingURL=WheelTowerSmallBuffItem.js.map
