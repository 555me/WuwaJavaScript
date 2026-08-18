"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeBlessingRoleItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
class RoverlikeBlessingRoleItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$8i = void 0;
        this.sa_ = void 0;
        this.dRv = e =>
        {
            1 === e && this.$8i && this.sa_?.(this.$8i)
        }
    }
    BindOnRoleClick(e)
    {
        this.sa_ = e
    }
    OnSelected(e)
    {
        this.GetExtendToggle(0).SetToggleState(1, !1)
    }
    OnDeselected(e)
    {
        this.GetExtendToggle(0).SetToggleState(0, !1)
    }
    GetKey(e, t)
    {
        return e.RoleId
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.dRv]]
    }
    Refresh(e, t, i)
    {
        this.$8i = e;
        e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessRoleConfig(e.RoleId);
        e && this.SetTextureByPath(e.RoleIcon; this.GetTexture(1));
        this.GetExtendToggle(0).SetToggleState(t ? 1 : 0, !1)
    }
}
exports.RoverlikeBlessingRoleItem = RoverlikeBlessingRoleItem;
//# sourceMappingURL=RoverlikeBlessingRoleItem.js.map
