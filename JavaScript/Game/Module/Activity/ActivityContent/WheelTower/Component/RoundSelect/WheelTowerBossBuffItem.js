"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBossBuffItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerBossBuffItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UISprite]
        ]
    }
    Refresh(e) {
        var i = ConfigManager_1.ConfigManager.WheelTowerConfig.GetBossBuffConfig(e.BuffId);
        this.SetTextureByPath(i.SkillIcon, this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(2), i.SkillTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i.SkillDesc),
            this.SetSpriteByPath(i.DetailTipBgQuality, this.GetSprite(5), !1), this.GetItem(4)
            ?.SetUIActive(e.IsActivate)
    }
}
exports.WheelTowerBossBuffItem = WheelTowerBossBuffItem;
//# sourceMappingURL=WheelTowerBossBuffItem.js.map
