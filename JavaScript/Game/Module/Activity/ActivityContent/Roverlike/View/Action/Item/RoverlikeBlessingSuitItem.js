"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeBlessingSuitItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
RoverlikeBlessingSuitBlessItem_1 = require("./RoverlikeBlessingSuitBlessItem");
class RoverlikeBlessingSuitItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.jlo = void 0;
        this.$8i = void 0;
        this.mRv = void 0;
        this.kwd = () =>
        {
            this.$8i && this.mRv?.(this.$8i)
        };
        this.vtu = () => new RoverlikeBlessingSuitBlessItem_1.RoverlikeBlessingSuitBlessItem
    }
    BindOnSuitClick(i)
    {
        this.mRv = i
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UITexture], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.kwd]]
    }
    Refresh(i, e, t)
    {
        this.$8i = i;
        var s = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessGroupConfig(i.SuitId);
        s && (s = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessRoleConfig(s.BlessRoleId)) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), s.BlessRoleName); this.SetTextureShowUntilLoaded(s.Stand; this.GetTexture(2)); this.SetTextureByPath(s.IconPath; this.GetTexture(5)));
        this.GZs(i.BlessingIdList)
    }
    GZs(i)
    {
        this.jlo.RefreshByData(i)
    }
    OnStart()
    {
        this.jlo = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.vtu)
    }
    OnBeforeDestroy()
    {
        this.mRv = void 0
    }
}
exports.RoverlikeBlessingSuitItem = RoverlikeBlessingSuitItem;
//# sourceMappingURL=RoverlikeBlessingSuitItem.js.map
