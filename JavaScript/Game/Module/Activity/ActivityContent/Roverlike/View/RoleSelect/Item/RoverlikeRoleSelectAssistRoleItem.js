"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeRoleSelectAssistRoleItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
class RoverlikeRoleSelectAssistRoleItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture]]
    }
    Refresh(e, r, t)
    {
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessRoleConfig(e.BlessRoleId);
        s = this.GetTexture(0);
        e?.RoleIcon && s && this.SetTextureByPath(e.RoleIcon, s)
    }
    GetKey(e, r)
    {
        return e.BlessRoleId
    }
}
exports.RoverlikeRoleSelectAssistRoleItem = RoverlikeRoleSelectAssistRoleItem;
//# sourceMappingURL=RoverlikeRoleSelectAssistRoleItem.js.map
