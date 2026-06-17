"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryWeaponTagItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class HonamiStoryWeaponTagItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        e = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetPluginTag(e);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Name), this.GetSprite(0)
            .SetColor(UE.Color.FromHex(e.Color)))
    }
}
exports.HonamiStoryWeaponTagItem = HonamiStoryWeaponTagItem;
//# sourceMappingURL=HonamiStoryWeaponTagItem.js.map
