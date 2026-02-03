"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyPresetDecorationItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleDiyPresetDecorationItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [3, UE.UITexture],
            [2, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UISprite]
        ]
    }
    Refresh(e, r, t) {
        var i = this.GetExtendToggle(0),
            s = this.GetTexture(1),
            o = this.GetTexture(3),
            a = this.GetItem(2),
            n = this.GetItem(4),
            c = this.GetSprite(5),
            i = (i.SetToggleState(2), s.SetUIActive(!1), a.SetUIActive(!1), n.SetUIActive(!1), c.SetUIActive(!1), ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationPartConfig(e.Part));
        this.SetTextureByPath(i.Icon, o), e.ItemId <= 0 ? n.SetUIActive(!0) : (i = (a = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e.ItemId)).QualityId, o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorQualityConfig(i), s.SetUIActive(!0), c.SetUIActive(!0), this.SetSpriteByPath(o.Path, c, !1), this.SetTextureByPath(a.Icon, s))
    }
}
exports.MotorcycleDiyPresetDecorationItem = MotorcycleDiyPresetDecorationItem;
//# sourceMappingURL=MotorcycleDiyPresetDecorationItem.js.map