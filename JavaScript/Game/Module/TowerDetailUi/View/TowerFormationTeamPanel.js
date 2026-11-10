"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerFormationTeamPanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
ShipTowerDefine_1 = require("../../ShipTower/ShipTowerDefine");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
TowerFormationPresetsTeamItem_1 = require("./TowerFormationPresetsTeamItem");
TowerFormationRoleScrollItem_1 = require("./TowerFormationRoleScrollItem");
TowerFormationTeamTabItem_1 = require("./TowerFormationTeamTabItem");
class TowerFormationTeamPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.B7t = void 0;
        this.GiS = void 0;
        this.qiS = void 0;
        this.OiS = [ShipTowerDefine_1.shipTowerTextKey.RoleList, ShipTowerDefine_1.shipTowerTextKey.UseTeam];
        this.auS = !1;
        this.RoleSelectCallBack = void 0;
        this.TeamSelectCallBack = void 0;
        this.TabSwitchCallBack = void 0;
        this.FiS = () =>
        {
            var e = new TowerFormationTeamTabItem_1.TowerFormationTeamTabItem;
            return e.OnSelectCallback = this.NiS, e
        };
        this.NiS = e =>
        {
            e = 0 === e;
            this.GetItem(2)?.SetUIActive(e);
            this.GetItem(3)?.SetUIActive(!e), e ? this.GiS?.UpdateRoleListFilter() : this.qiS?.Refresh();
            this.auS && this.TabSwitchCallBack?.()
        }
    }
    async Init(e)
    {
        await this.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.GiS = new TowerFormationRoleScrollItem_1.TowerFormationRoleScrollItem, await this.GiS.Init(this.GetItem(2));
        this.GiS.RoleSelectCallBack = e =>
        {
            this.RoleSelectCallBack?.(e)
        };
        this.qiS = new TowerFormationPresetsTeamItem_1.TowerFormationPresetsTeamItem, await this.qiS.Init(this.GetItem(3));
        this.qiS.TeamSelectCallBack = e =>
        {
            this.TeamSelectCallBack?.(e)
        };
        this.B7t = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.FiS), await this.B7t.RefreshByDataAsync(this.OiS);
        this.B7t.SelectGridProxy(0, !0);
        this.auS = !0
    }
    RefreshRole(e)
    {
        this.GiS?.RefreshRole(e)
    }
    RefreshRoleList()
    {
        this.GiS?.UpdateRoleListFilter()
    }
    RebuildRoleList()
    {
        this.GiS?.RebuildRoleList()
    }
    IsRoleListStale()
    {
        return this.GiS?.IsRoleListStale() ?? !1
    }
    RefreshPresetRoleState()
    {
        this.qiS?.RefreshRoleSelectState()
    }
    GetRoleIdList()
    {
        return this.GiS?.GetRoleIdList() ?? []
    }
    OnBeforeDestroy()
    {
        this.B7t = void 0;
        this.GiS = void 0;
        this.qiS = void 0
    }
}
exports.TowerFormationTeamPanel = TowerFormationTeamPanel;
//# sourceMappingURL=TowerFormationTeamPanel.js.map
