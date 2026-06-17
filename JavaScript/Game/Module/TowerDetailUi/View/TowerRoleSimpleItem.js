"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TowerRoleSimpleItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class TowerRoleSimpleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem]
        ]
    }
    Refresh(e, r, o) {
        var t;
        e.RoleId ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 95,
                "[玩法技能分支] TowerRoleSimpleItem Refresh", ["roleId", e.RoleId], ["skillBranchId", e
                    .SkillBranchId
                ], ["skillBranchIndex", e.SkillBranchIndex]), this.GetTexture(0)
            .SetUIActive(!0), t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e.RoleId), this
            .SetRoleIcon(t.RoleHeadIcon, this.GetTexture(0), e.RoleId), this.GetItem(1)
            .SetUIActive(0 < e.SkillBranchId), t = UE.Rotator.MakeFromEuler(new UE.Vector(0, 180 * e
                .SkillBranchIndex, 0)), this.GetItem(1)
            .SetUIRelativeRotation(t)) : (this.GetItem(1)
            .SetUIActive(!1), this.GetTexture(0)
            .SetUIActive(!1))
    }
}
exports.TowerRoleSimpleItem = TowerRoleSimpleItem;
//# sourceMappingURL=TowerRoleSimpleItem.js.map
