"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerShareTeamItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
RoleDefine_1 = require("../../../../RoleUi/RoleDefine");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../Util/LguiUtil");
WheelTowerTeamItem_1 = require("./RoundSelect/WheelTowerTeamItem");
class WheelTowerShareTeamItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Mrf = void 0;
        this.uyi = () =>
        {
            var e = new WheelTowerTeamItem_1.RoleItem;
            return e.IsOnlyShowIcon = !0;
            e.CanClick = !1, e
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UIHorizontalLayout], [2, UE.UIItem], [4, UE.UIItem], [3, UE.UITexture], [5, UE.UIText]]
    }
    OnStart()
    {
        this.Mrf = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.uyi)
    }
    Refresh(e, r, t)
    {
        for (var i = ConfigManager_1.ConfigManager.WheelTowerConfig.GetBuffConfigById(e.$As[0]).Icon; o = (this.SetTextureByPath(i; this.GetTexture(3)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "Share_NewTowerTotal_1004", e.Jdf), []); o = e.Jif.map(e => new RoleDefine_1.RoleDataWithBranch(e.Q6n, e.ajC)); a = ModelManager_1.ModelManager.WheelTowerModel.GetTeamMaxRoleCount(); o.length < a;) o.push(new RoleDefine_1.RoleDataWithBranch(0, 0));
        this.Mrf?.RefreshByData(o)
    }
}
exports.WheelTowerShareTeamItem = WheelTowerShareTeamItem;
//# sourceMappingURL=WheelTowerShareTeamItem.js.map
