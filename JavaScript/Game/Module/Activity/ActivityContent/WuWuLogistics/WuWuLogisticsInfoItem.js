"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWuLogisticsInfoItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class WuWuLogisticsInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        var i = this.GetText(2);
        if (e) {
            if (0 < e.CfgId) {
                var s = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetDescById(e.CfgId);
                if (!s) return;
                i?.ShowTextNew(s.Desc), this.GetSprite(0)
                    ?.SetUIActive(!e.IsToday), this.GetSprite(1)
                    ?.SetUIActive(e.IsToday)
            } else e.Content && this.GetText(2)
                ?.ShowTextNew(e.Content);
            i?.SetChangeColor(!e.IsToday, i.changeColor)
        }
    }
}
exports.WuWuLogisticsInfoItem = WuWuLogisticsInfoItem;
//# sourceMappingURL=WuWuLogisticsInfoItem.js.map
