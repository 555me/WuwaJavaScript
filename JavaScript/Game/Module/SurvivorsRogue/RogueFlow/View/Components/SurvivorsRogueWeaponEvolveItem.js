"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueWeaponEvolveItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class SurvivorsRogueWeaponEvolveItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    OnStart() {}
    Refresh(e, r, t) {
        var s, i, o = (this.Data = e)
            .IsUnlock,
            e = (this.GetItem(2)
                .SetUIActive(o), this.GetItem(4)
                .SetUIActive(e.ShowLine), this.GetItem(5)
                .SetUIActive(e.ShowLine), ConfigManager_1.ConfigManager.SurvivorsRogueConfig
                .GetSurvivorsWeaponEvolve(e.EvolveId));
        e && (e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetQualityConfig(e.Quality)) && (s = this
            .GetSprite(1), i = this.GetSprite(3), o ? (i.SetColor(UE.Color.FromHex(e.EvolveColor)), s
                .SetUIActive(!1), i.SetUIActive(!0)) : (s.SetColor(UE.Color.FromHex(e.EvolveColor)), s
                .SetUIActive(!0), i.SetUIActive(!1)))
    }
}
exports.SurvivorsRogueWeaponEvolveItem = SurvivorsRogueWeaponEvolveItem;
//# sourceMappingURL=SurvivorsRogueWeaponEvolveItem.js.map
