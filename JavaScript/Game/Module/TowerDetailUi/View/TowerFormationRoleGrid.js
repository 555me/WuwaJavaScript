"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerFormationRoleGrid = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
TowerData_1 = require("../TowerData");
class TowerFormationRoleGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    OnRefresh(e, o, r)
    {
        var a = e.GetLevelData();
        t = e.GetDataId();
        i = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(t);
        d = ModelManager_1.ModelManager.TowerModel;
        n = d.GetRoleRemainCost(t, d.CurrentSelectDifficulties);
        l = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(d.CurrentSelectFloor)?.Cost ?? 0;
        d = d.GetFloorIncludeRole(t, d.CurrentSelectFloor);
        l = d ? n : n - l;
        s = this.DtS(t);
        s = 0 <= s ? s + 1 : void 0;
        a = {
            Type: 2,
            ItemConfigId: t,
            SkinId: e.GetRoleSkinId(),
            IsTrialRoleVisible: e.IsTrialRole(),
            BottomTextId: "Text_LevelShow_Text",
            BottomTextParameter: [a.GetLevel()],
            ElementId: e.GetRoleConfig().ElementId,
            Data: e,
            IsRecommendVisible: !1,
            Index: s,
            ShowCostData:
            {
                Cost: l,
                Color: l >= TowerData_1.HIGH_COST ? TowerData_1.highColor : TowerData_1.lowColor,
                BeforeCost: d ? void 0 : n,
                BeforeColor: d ? void 0 : n >= TowerData_1.HIGH_COST ? TowerData_1.highColor : TowerData_1.lowColor
            },
            SkillBranchIndex: -1 < i ? i : void 0
        };
        l = (this.Apply(a), e.IsTrialRole() ? this.SetLevelAndLock() : (s = !e || !ModelManager_1.ModelManager.BattleTeamModel.Context.CanAddRoleToEditTeam(t); this.SetLevelAndLock(void 0, s)), ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(t));
        this.SetSelected(l, !0)
    }
    OnForceSelected()
    {
        this.SetSelected(!0, !0)
    }
    DtS(e)
    {
        for (const o of ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap)
            if (o[1].GetDataId() === e) return o[0];
        return -1
    }
    OnSelected(e)
    {
        this.SetSelected(!0)
    }
    OnDeselected(e)
    {
        this.SetSelected(!1)
    }
}
exports.TowerFormationRoleGrid = TowerFormationRoleGrid;
//# sourceMappingURL=TowerFormationRoleGrid.js.map
