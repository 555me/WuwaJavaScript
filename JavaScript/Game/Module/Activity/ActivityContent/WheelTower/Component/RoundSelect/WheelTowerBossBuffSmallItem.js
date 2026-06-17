"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBossBuffSmallItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerBossBuffSmallItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.eHr = 0, this.Fr = () => {
            var e = {
                Round: 0,
                BuffId: this.eHr,
                IsActivate: !0
            };
            UiManager_1.UiManager.OpenView("WheelTowerBossBuffTip", e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.Fr]
        ]
    }
    Refresh(e, i, r) {
        this.eHr = e;
        e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetBossBuffConfig(e), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), e.SkillTitle), this.SetTextureByPath(e.SmallIcon, this.GetTexture(
                2)), e = UE.Color.FromHex(e.BuffColor);
        this.GetSprite(0)
            ?.SetColor(e)
    }
}
exports.WheelTowerBossBuffSmallItem = WheelTowerBossBuffSmallItem;
//# sourceMappingURL=WheelTowerBossBuffSmallItem.js.map
