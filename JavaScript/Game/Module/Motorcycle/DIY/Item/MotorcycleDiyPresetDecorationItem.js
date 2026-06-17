"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyPresetDecorationItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleDiyPresetDecorationItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnClickToggleBack = void 0, this.jbe = () => {
            this.Pe && this.OnClickToggleBack?.(this.Pe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [3, UE.UITexture],
            [2, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    SetEnableClick(t) {
        t = t ? 0 : 2;
        this.GetExtendToggle(0)
            .SetToggleState(t, !1)
    }
    Refresh(t, i, e) {
        this.Pe = t;
        var s = this.GetExtendToggle(0),
            r = this.GetTexture(1),
            o = this.GetTexture(3),
            h = this.GetItem(2),
            a = this.GetItem(4),
            n = this.GetSprite(5),
            c = this.GetItem(6),
            s = (s.SetToggleState(2), r.SetUIActive(!1), h.SetUIActive(!1), a.SetUIActive(!1), n.SetUIActive(!
                1), c.SetUIActive(t.HasChange), ConfigManager_1.ConfigManager.MotorDiyConfig
                .GetMotorDecorationPartConfig(t.Part));
        this.SetTextureByPath(s.Icon, o), t.ItemId <= 0 ? a.SetUIActive(!0) : (c = (h = ConfigManager_1
                .ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(t.ItemId))
            .QualityId, s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorQualityConfig(c), r
            .SetUIActive(!0), n.SetUIActive(!0), this.SetSpriteByPath(s.Path, n, !1), this.SetTextureByPath(
                h.Icon, r))
    }
}
exports.MotorcycleDiyPresetDecorationItem = MotorcycleDiyPresetDecorationItem;
//# sourceMappingURL=MotorcycleDiyPresetDecorationItem.js.map
