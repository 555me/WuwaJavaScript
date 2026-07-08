"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerSettlementRoleItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class BabelTowerSettlementRoleItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture]]
    }
    Refresh(e, r, t)
    {
        var a = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)?.GetRoleSkinId() ?? a.SkinId;
        o = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e);
        i = this.GetTexture(0);
        o ? this.SetTextureByPath(o.Card, i) : this.SetRoleSkinIcon(a.Card, i, e)
    }
}
exports.BabelTowerSettlementRoleItem = BabelTowerSettlementRoleItem;
//# sourceMappingURL=BabelTowerSettlementRoleItem.js.map
