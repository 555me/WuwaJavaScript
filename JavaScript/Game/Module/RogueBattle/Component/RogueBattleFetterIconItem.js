"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleFetterIconItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    ZERO_LV_COLOR = "FFFFFF7F";
class RogueBattleFetterIconItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture]
        ]
    }
    Refresh(e, t, r) {
        this.Pe = e, this.RefreshSelectState(!1)
    }
    RefreshSelectState(e) {
        var t, e = e ? this.Pe.NewRoleBondInfo : this.Pe.OldRoleBondInfo,
            r = ConfigManager_1.ConfigManager.RogueBattleConfig?.GetRogueResBond(e.v9n),
            s = ConfigManager_1.ConfigManager.RogueBattleConfig.GetBondLvConfigByLv(e.F6n);
        r && s && ((t = this.GetTexture(1))
            .SetChangeColor(0 === e.F6n, t.changeColor), this.SetTextureShowUntilLoaded(r.Icon, t), r = this
            .GetSprite(0), t = 0 < e.F6n ? s.LvColor : ZERO_LV_COLOR, e = UE.Color.FromHex(t), r.SetColor(e)
            )
    }
}
exports.RogueBattleFetterIconItem = RogueBattleFetterIconItem;
//# sourceMappingURL=RogueBattleFetterIconItem.js.map
