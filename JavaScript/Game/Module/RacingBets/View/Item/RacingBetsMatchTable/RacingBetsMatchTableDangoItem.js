"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsMatchTableDangoItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class RacingBetsMatchTableDangoItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    Refresh(t, e, r) {
        var a = 0 === t.DangoId;
        if (this.GetItem(1)?.SetUIActive(a), this.GetTexture(0)?.SetUIActive(!a), !a) {
            var i = ConfigManager_1.ConfigManager.DangoConfig.GetDangoById(t.DangoId);
            let e = "";
            var s = this.GetTexture(0);
            t.IsMatchFinished && t.IsPromote && (e = i.IconAttack), t.IsMatchFinished && !t.IsPromote && (e = i.IconDamage, s?.SetChangeColor(!0, s.changeColor)), t.IsMatchFinished || (e = i.Icon), this.SetTextureByPath(e, s)
        }
        this.GetItem(2)?.SetUIActive(t.IsNeedCheer && !a)
    }
}
exports.RacingBetsMatchTableDangoItem = RacingBetsMatchTableDangoItem;
//# sourceMappingURL=RacingBetsMatchTableDangoItem.js.map