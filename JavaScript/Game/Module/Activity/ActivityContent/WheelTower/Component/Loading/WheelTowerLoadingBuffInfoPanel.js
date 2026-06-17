"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerLoadingBuffInfoPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerLoadingBuffInfoPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    Refresh(e, i) {
        e <= 0 ? this.SetUiActive(!1) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0),
                "WheelTower_TeamSelectTab", i + 1), this.SetUiActive(!0), i = ConfigManager_1.ConfigManager
            .WheelTowerConfig.GetBuffConfigById(e), this.SetTextureShowUntilLoaded(i.Icon, this.GetTexture(
                1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i.Name), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(2), "WheelTower_FixedBuffDesc"))
    }
}
exports.WheelTowerLoadingBuffInfoPanel = WheelTowerLoadingBuffInfoPanel;
//# sourceMappingURL=WheelTowerLoadingBuffInfoPanel.js.map
