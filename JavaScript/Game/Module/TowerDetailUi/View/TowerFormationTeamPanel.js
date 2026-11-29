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
        this.BoS = void 0;
        this.koS = void 0;
        this.GoS = [ShipTowerDefine_1.shipTowerTextKey.RoleList, ShipTowerDefine_1.shipTowerTextKey.UseTeam];
        this.VmS = !1;
        this.RoleSelectCallBack = void 0;
        this.TeamSelectCallBack = void 0;
        this.TabSwitchCallBack = void 0;
        this.qoS = () =>
        {
            var e = new TowerFormationTeamTabItem_1.TowerFormationTeamTabItem;
            return e.OnSelectCallback = this.OoS, e
        };
        this.OoS = e =>
        {
            e = 0 === e;
            this.GetItem(2)?.SetUIActive(e);
            this.GetItem(3)?.SetUIActive(!e), e ? this.BoS?.UpdateRoleListFilter() : this.koS?.Refresh();
            this.VmS && this.TabSwitchCallBack?.()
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
        this.BoS = new TowerFormationRoleScrollItem_1.TowerFormationRoleScrollItem, await this.BoS.Init(this.GetItem(2));
        this.BoS.RoleSelectCallBack = e =>
        {
            this.RoleSelectCallBack?.(e)
        };
        this.koS = new TowerFormationPresetsTeamItem_1.TowerFormationPresetsTeamItem, await this.koS.Init(this.GetItem(3));
        this.koS.TeamSelectCallBack = e =>
        {
            this.TeamSelectCallBack?.(e)
        };
        this.B7t = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.qoS), await this.B7t.RefreshByDataAsync(this.GoS);
        this.B7t.SelectGridProxy(0, !0);
        this.VmS = !0
    }
    RefreshRole(e)
    {
        this.BoS?.RefreshRole(e)
    }
    RefreshRoleList()
    {
        this.BoS?.UpdateRoleListFilter()
    }
    RebuildRoleList()
    {
        this.BoS?.RebuildRoleList()
    }
    IsRoleListStale()
    {
        return this.BoS?.IsRoleListStale() ?? !1
    }
    RefreshPresetRoleState()
    {
        this.koS?.RefreshRoleSelectState()
    }
    GetRoleIdList()
    {
        return this.BoS?.GetRoleIdList() ?? []
    }
    OnBeforeDestroy()
    {
        this.B7t = void 0;
        this.BoS = void 0;
        this.koS = void 0
    }
}
exports.TowerFormationTeamPanel = TowerFormationTeamPanel;
//# sourceMappingURL=TowerFormationTeamPanel.js.map
