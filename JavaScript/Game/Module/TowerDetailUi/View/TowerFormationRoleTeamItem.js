"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerFormationRoleTeamItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
MediumItemGrid_1 = require("../../Common/MediumItemGrid/MediumItemGrid");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
TowerData_1 = require("../TowerData");
class TowerFormationRoleTeamItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Vlo = [];
        this.fGt = void 0;
        this.OnClickCallback = void 0;
        this.ya_ = e =>
        {
            this.qA_()?.SetToggleStateForce(1);
            this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex; this.DisplayIndex, !1)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.ya_]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        for (let e = 2; e <= 4; e++)
        {
            var t = new MediumItemGrid_1.MediumItemGrid;
            t.SetUseFixedAsync(!0), t.Initialize(this.GetItem(e).GetOwner());
            t.SetToggleInteractive(!1);
            this.Vlo.push(t)
        }
        this.qA_().bLockStateOnSelect = !1
    }
    qA_()
    {
        return this.GetExtendToggle(0)
    }
    Refresh(h)
    {
        const l = (this.fGt = h).GetRoleIdListWithTrial(!1);
        this.Vlo.forEach((e, t) =>
        {
            var r, o, i, a, s, n, d;
            t = l[t];
            t ? (d = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t); r = ModelManager_1.ModelManager.RoleModel.GetRoleCurrentBranchIndex(t); o = (n = ModelManager_1.ModelManager.TowerModel).GetRoleRemainCost(t, n.CurrentSelectDifficulties); a = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(n.CurrentSelectFloor)?.Cost ?? 0; a = (i = n.GetFloorIncludeRole(t, n.CurrentSelectFloor)) ? o : o - a; s = 0 < (s = this.DtS(t)) ? s : void 0; n = n.IsRoleCostEnough(t); d = {
                Type: 2,
                ItemConfigId: t,
                SkinId: h.GetRoleDataById(t)?.RoleSkinId ?? 0,
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [d.GetLevelData().GetLevel()],
                ElementId: d.GetRoleConfig().ElementId,
                IsTrialRoleVisible: d.IsTrialRole(),
                Index: s,
                IsDisable: !n,
                SkillBranchIndex: -1 < r ? r : void 0,
                ShowCostData:
                {
                    Cost: a,
                    Color: a >= TowerData_1.HIGH_COST ? TowerData_1.highColor : TowerData_1.lowColor,
                    BeforeCost: i ? void 0 : o,
                    BeforeColor: i ? void 0 : o >= TowerData_1.HIGH_COST ? TowerData_1.highColor : TowerData_1.lowColor
                }
            }, e.Apply(d); e.SetSelected(ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(t), !0)) : e.Apply(
            {
                Type: 6
            })
        });
        this.GetText(1).SetText(h.FormationId.toString())
    }
    DtS(e)
    {
        for (const t of ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap)
            if (t[1].GetDataId() === e) return t[0];
        return -1
    }
    RefreshRoleState()
    {
        this.fGt && this.Refresh(this.fGt)
    }
    OnSelected(e)
    {
        this.qA_()?.SetToggleStateForce(1);
        this.OnClickCallback?.(this.fGt)
    }
    OnDeselected(e)
    {
        this.qA_()?.SetToggleStateForce(0)
    }
}
exports.TowerFormationRoleTeamItem = TowerFormationRoleTeamItem;
//# sourceMappingURL=TowerFormationRoleTeamItem.js.map
