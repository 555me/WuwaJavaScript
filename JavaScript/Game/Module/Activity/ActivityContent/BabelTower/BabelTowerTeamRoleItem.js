"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerTeamRoleItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class BabelTowerTeamRoleItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.dFe = 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UISprite], [2, UE.UITexture], [3, UE.UISprite]]
    }
    Refresh(r, e, t)
    {
        if (0 === (this.dFe = r)) this.GetTexture(2).SetUIActive(!1);
        this.GetSprite(3).SetUIActive(!1);
        else
        {
            r = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(r);
            if (r)
            {
                var a = r.GetRoleSkinId();
                let e = void 0;
                e = (0 < a ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(a) : r.GetRoleConfig()).RoleHeadIconCircle;
                this.SetTextureShowUntilLoaded(e; this.GetTexture(2))
            }
            this.RefreshSkillBranchIcon()
        }
    }
    RefreshSkillBranchIcon()
    {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(this.dFe);
        r = -1 < e;
        this.GetSprite(3).SetUIActive(r), r && (r = 0 === e; e = UE.Rotator.MakeFromEuler(new UE.Vector(0, r ? 0 : 180, 0)); this.GetSprite(3).SetUIRelativeRotation(e))
    }
}
exports.BabelTowerTeamRoleItem = BabelTowerTeamRoleItem;
//# sourceMappingURL=BabelTowerTeamRoleItem.js.map
