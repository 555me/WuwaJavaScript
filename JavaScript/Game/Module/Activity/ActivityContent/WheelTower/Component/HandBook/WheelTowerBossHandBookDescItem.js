"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBossHandBookDescItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerBossHandBookDescItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem]
        ]
    }
    Refresh(e, i, t) {
        var r = e.BuffId,
            r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetBossBuffConfigById(r);
        r && (this.SetTextureByPath(r.SkillBgQuality, this.GetTexture(0)), this.SetTextureByPath(r
                .SkillIconBgQuality, this.GetTexture(1)), this.SetTextureByPath(r.SkillIcon, this
                .GetTexture(2)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), r.SkillTitle),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), r.SkillDesc), this.GetItem(5)
            .SetUIActive(e.IsActivate))
    }
}
exports.WheelTowerBossHandBookDescItem = WheelTowerBossHandBookDescItem;
//# sourceMappingURL=WheelTowerBossHandBookDescItem.js.map
