"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TeamRoleGrid = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    RoguelikeSelectRoleView_1 = require("../Roguelike/View/RoguelikeSelectRoleView"),
    TowerData_1 = require("../TowerDetailUi/TowerData");
class TeamRoleGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.IsHighlightIndex = void 0, this.IsShowGray = void 0
    }
    OnRefresh(o, e, a) {
        var r = o.GetLevelData(),
            l = o.GetDataId(),
            t = ModelManager_1.ModelManager.EditFormationModel,
            i = ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(l);
        let d = !1;
        var M = o.IsTrialRole(),
            t = (M || ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() || ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() || ModelManager_1.ModelManager.MowingTowerModel.IsOpenMowingTowerFormation() || ControllerHolder_1.ControllerHolder.MapRogueController.CheckInMapRogueInstance() || (d = t.IsRoleDead(l)), this.IsHighlightIndex?.(i));
        let n = !1,
            s = !1;
        if (ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId) {
            var g = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId);
            let e = g.RecommendRole;
            n = e.includes(o.GetRoleId()), e = g.RecommendRoleBottom, s = e.includes(o.GetRoleId())
        }
        var g = ModelManager_1.ModelManager.MowingTowerModel.OtherHalfAreaRoleList?.includes(l ?? -1) ? {
                BelongTo: 1 - ModelManager_1.ModelManager.MowingTowerModel.CurrentOptionArea
            } : void 0,
            _ = this.IsShowGray?.(o.GetDataId()) ?? !1;
        let h = void 0;
        ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() && !_ && (m = ModelManager_1.ModelManager.TowerModel.GetRoleRemainCost(l, ModelManager_1.ModelManager.TowerModel.CurrentSelectDifficulties), h = {
            Cost: m,
            Color: m >= TowerData_1.HIGH_COST ? TowerData_1.highColor : TowerData_1.lowColor
        });
        var m = {
                Type: 2,
                ItemConfigId: l,
                SkinId: o.GetRoleSkinId(),
                IsTrialRoleVisible: M,
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [r.GetLevel()],
                Index: 0 < i ? i : void 0,
                HighlightIndex: t,
                ElementId: o.GetRoleConfig().ElementId,
                ShowCostData: h,
                Data: o,
                IsDisable: d,
                IsRecommendVisible: n,
                HalfAreaInfo: g,
                IsShowWeeklyRogueTag: ModelManager_1.ModelManager.WeeklyRogueModel.IsWeeklyRogueOpen() && ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsRecommendRole(l),
                IsRecommendBottomVisible: s
            },
            r = (this.Apply(m), o.IsTrialRole() ? this.SetLevelAndLock() : (M = !o || !ModelManager_1.ModelManager.EditBattleTeamModel.CanAddRoleToEditTeam(l), this.SetLevelAndLock(void 0, M)), o.GetLevelData().GetLevel() < ModelManager_1.ModelManager.MowingTowerModel.AddLevel[0]),
            i = (-1 !== ModelManager_1.ModelManager.MowingTowerModel.AddLevel[0] && r && this.SetAddLevelComponent(ModelManager_1.ModelManager.MowingTowerModel.AddLevel[0], r), o.GetLevelData().GetLevel() < ModelManager_1.ModelManager.HonamiStoryModel.AddLevel[0]); - 1 !== ModelManager_1.ModelManager.HonamiStoryModel.AddLevel[0] && i && this.SetAddLevelComponent(ModelManager_1.ModelManager.HonamiStoryModel.AddLevel[0], i), _ ? this.SetIsDisable(!0) : (this.SetIsDisable(!1), t = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(l), this.SetSelected(t, !0))
    }
    OnForceSelected() {
        this.SetSelected(!0, !0)
    }
    OnSelected(e) {
        this.SetSelected(!0)
    }
    OnDeselected(e) {
        this.SetSelected(!1)
    }
    SetAddLevelComponent(e, o) {
        var a = this.Data.GetLevelData().GetLevel(),
            a = Math.max(a, e),
            e = this.RefreshComponent(RoguelikeSelectRoleView_1.RogueAddLevelComponent, !0, a);
        this.SetComponentVisible(e, o), a && this.SetBottomTextVisible(!1)
    }
}
exports.TeamRoleGrid = TeamRoleGrid;
//# sourceMappingURL=TeamRoleGrid.js.map