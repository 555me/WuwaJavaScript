"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerVariationShareTeamItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
RoleDefine_1 = require("../../RoleUi/RoleDefine");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
TowerData_1 = require("../TowerData");
TowerModel_1 = require("../TowerModel");
TowerRoleSimpleItem_1 = require("./TowerRoleSimpleItem");
TowerStarsSimpleItem_1 = require("./TowerStarsSimpleItem");
class TowerVariationShareTeamItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super();
        this.TDo = -1;
        this.BDo = -1;
        this.$be = void 0;
        this.tFe = void 0;
        this.vke = () =>
        {
            return new TowerStarsSimpleItem_1.TowerStarsSimpleItem
        };
        this.nFe = () =>
        {
            return new TowerRoleSimpleItem_1.TowerRoleSimpleItem
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIHorizontalLayout], [6, UE.UIItem]]
    }
    OnStart()
    {
        this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.vke);
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4); this.nFe);
        this.GetExtendToggle(0).ToggleState = 2
    }
    Refresh(e, r, t)
    {
        this.TDo = e;
        var e = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(e);
        e = (this.GetText(2).SetText(e.Floor.toString()), ModelManager_1.ModelManager.TowerModel.GetFloorData(this.TDo));
        i = (this.BDo = e?.Star ?? 0, []);
        for (let e = 1; e <= TowerModel_1.FLOOR_STAR; e++) i.push(this.BDo >= e);
        this.$be.RefreshByData(i);
        var o = [];
        if (e)
            for (const a of e.Formation) o.push(new RoleDefine_1.RoleDataWithBranch(a.Q6n, a.ajC));
        for (; o.length < TowerData_1.TOWER_TEAM_MAX_NUMBER;) o.push(new RoleDefine_1.RoleDataWithBranch(0, 0));
        this.tFe.RefreshByData(o);
        this.GetItem(6).SetUIActive(e?.IsQuickPass ?? !1)
    }
}
exports.TowerVariationShareTeamItem = TowerVariationShareTeamItem;
//# sourceMappingURL=TowerVariationShareTeamItem.js.map
