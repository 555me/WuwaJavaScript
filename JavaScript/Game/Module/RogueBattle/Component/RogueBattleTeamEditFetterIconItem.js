"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleTeamEditFetterIconItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    ZERO_LV_COLOR = "FFFFFF7F";
class RogueBattleTeamEditFetterIconItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    Refresh(e, t, r) {
        var i, e = e.NewRoleBondInfo,
            s = ConfigManager_1.ConfigManager.RogueBattleConfig?.GetRogueResBond(e.v9n),
            a = ConfigManager_1.ConfigManager.RogueBattleConfig.GetBondLvConfigByLv(e.F6n);
        s && a && ((i = this.GetTexture(1))
            .SetChangeColor(0 === e.F6n, i.changeColor), this.SetTextureShowUntilLoaded(s.Icon, i), s = this
            .GetSprite(0), i = 0 < e.F6n ? a.LvColor : ZERO_LV_COLOR, e = UE.Color.FromHex(i), s.SetColor(
            e), this.SetLinkEffectOn(!1))
    }
    SetLinkEffectOn(e) {
        this.GetItem(2)
            .SetUIActive(e), this.GetItem(3)
            .SetUIActive(e)
    }
    GetKey(e, t) {
        return e.NewRoleBondInfo.v9n
    }
}
exports.RogueBattleTeamEditFetterIconItem = RogueBattleTeamEditFetterIconItem;
//# sourceMappingURL=RogueBattleTeamEditFetterIconItem.js.map
