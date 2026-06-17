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
            [6, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    Refresh(r, e, t) {
        var a = r.RoleId,
            s = 0 < a,
            i = (this.GetItem(5)
                .SetUIActive(s), this.GetItem(6)
                .SetUIActive(!s), this.GetItem(9));
        if (s) {
            var s = ModelManager_1.ModelManager.WheelTowerModel,
                o = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(a),
                s = s.TryGetRealRoleId(a),
                a = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(s),
                n = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(s);
            let e = n.Card;
            !o && a && (e = a.GetRoleSkinConfig()
                .Card);
            const l = this.GetTexture(1);
            l.SetUIActive(!1), this.SetRoleIconByRoleIdOrSkinId(e, l, s, n.SkinId, () => {
                    l.SetUIActive(!0)
                }), this.GetItem(2)
                ?.SetUIActive(!1), this.GetItem(4)
                ?.SetUIActive(!1);
            o = 0 < r.SkillBranchId, a = (i.SetUIActive(o), 1 === r.SkillBranchIndex ? 180 : 0), s = UE.Rotator
                .MakeFromEuler(new UE.Vector(0, a, 0));
            i.SetUIRelativeRotation(s)
        } else i.SetUIActive(!1)
    }
}
exports.WheelTowerSettlementRoleItem = WheelTowerSettlementRoleItem;
//# sourceMappingURL=WheelTowerSettlementRoleItem.js.map
