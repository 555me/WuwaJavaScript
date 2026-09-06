"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerCurrentTeamRoleItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class TowerCurrentTeamRoleItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UISprite]]
    }
    Refresh(e, r, t)
    {
        const a = this.GetTexture(1);
        var o, n, s;
        e ? (a.SetUIActive(!1); o = (s = (n = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e))?.GetRoleConfig() ?? ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e)).RoleHeadIconCircle; n = n?.GetRoleSkinId() ?? s.SkinId; this.SetRoleSkinIcon(o, a, n, void 0, () =>
        {
            a.SetUIActive(!0)
        }); s = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIdInCurrentGamePlay(e), (o = this.GetSprite(2))?.SetUIActive(0 < s), 0 < s && (n = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(e); s = UE.Rotator.MakeFromEuler(new UE.Vector(0, 180 * n, 0)), o?.SetUIRelativeRotation(s))) : (a.SetUIActive(!1); this.GetSprite(2)?.SetUIActive(!1))
    }
}
exports.TowerCurrentTeamRoleItem = TowerCurrentTeamRoleItem;
//# sourceMappingURL=TowerCurrentTeamRoleItem.js.map
