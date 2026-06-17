"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBdSumBdProgressItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class TrapDefenseBdSumBdProgressItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ItemData = void 0, this.ClickCallBack = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [2, UE.UISprite],
            [1, UE.UIItem]
        ]
    }
    Refresh(e) {
        var r = (this.ItemData = e)
            .IsShowQualityArrow,
            s = this.GetSprite(0);
        if (s.SetUIActive(!1), this.GetItem(1)
            ?.SetUIActive(e.IsActive), r) {
            const t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e.QualityArrowRes);
            this.SetSpriteByPath(t, s, !1)
        }
        r = e.BdData.GetCurActiveQualityPool();
        const t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_BdProgress_" + r);
        this.SetSpriteByPath(t, this.GetSprite(2), !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "TowerDefenseEvent", 69, this.constructor.name, ["", this.ItemData])
    }
    SetQualityArrowShow(e) {
        this.ItemData.IsShowQualityArrow && this.GetSprite(0)
            ?.SetUIActive(e)
    }
}
exports.TrapDefenseBdSumBdProgressItem = TrapDefenseBdSumBdProgressItem;
//# sourceMappingURL=TrapDefenseBdSumBdProgressItem.js.map
