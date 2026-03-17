"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSettlementRoleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class WheelTowerSettlementRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    Refresh(r, e, t) {
        var a = 0 < r;
        if (this.GetItem(5).SetUIActive(a), this.GetItem(6).SetUIActive(!a), a) {
            var a = ModelManager_1.ModelManager.WheelTowerModel,
                o = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(r),
                a = a.TryGetRealRoleId(r),
                r = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(a),
                i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(a);
            let e = i.Card;
            !o && r && (e = r.GetRoleSkinConfig().Card);
            const s = this.GetTexture(1);
            s.SetUIActive(!1), this.SetRoleIconByRoleIdOrSkinId(e, s, a, i.SkinId, () => {
                s.SetUIActive(!0)
            }), this.GetItem(2)?.SetUIActive(!1), this.GetItem(4)?.SetUIActive(!1)
        }
    }
}
exports.WheelTowerSettlementRoleItem = WheelTowerSettlementRoleItem;
//# sourceMappingURL=WheelTowerSettlementRoleItem.js.map