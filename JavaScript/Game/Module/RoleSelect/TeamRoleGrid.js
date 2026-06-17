"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TeamRoleGrid = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RoguelikeSelectRoleView_1 = require("../Roguelike/View/RoguelikeSelectRoleView"),
    TowerData_1 = require("../TowerDetailUi/TowerData"),
    TeamRoleGridBase_1 = require("./TeamRoleGridBase");
class TeamRoleGrid extends TeamRoleGridBase_1.TeamRoleGridBase {
    constructor() {
        super(...arguments), this.IsHighlightIndex = void 0, this.IsShowGray = void 0
    }
    OnRefresh(a, e, o) {
        var r = a.GetLevelData(),
            l = a.GetDataId(),
            t = ModelManager_1.ModelManager.EditFormationModel,
            i = ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(l);
        let d = !1;
        var n = a.IsTrialRole(),
            t = (n || ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() || ControllerHolder_1
                .ControllerHolder.LordGymController.IsInLordGymDungeon() || ModelManager_1.ModelManager
                .MowingTowerModel.IsOpenMowingTowerFormation() || ControllerHolder_1.ControllerHolder
                .MapRogueController.CheckInMapRogueInstance() || (d = t.IsRoleDead(l)), this.IsHighlightIndex?.(
                    i));
        let M = !1,
            s = !1;
        if (ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId) {
            var g = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager
                .InstanceDungeonEntranceModel.SelectInstanceId);
            let e = g.RecommendRole;
            M = e.includes(a.GetRoleId()), e = g.RecommendRoleBottom, s = e.includes(a.GetRoleId())
        }
        var g = ModelManager_1.ModelManager.MowingTowerModel.OtherHalfAreaRoleList?.includes(l ?? -1) ? {
                BelongTo: 1 - ModelManager_1.ModelManager.MowingTowerModel.CurrentOptionArea
            } : void 0,
            _ = (this.IsShowGray?.(a.GetDataId()) ?? !1) && d;
        let h = void 0;
        ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() && !_ && (T = ModelManager_1.ModelManager
            .TowerModel.GetRoleRemainCost(l, ModelManager_1.ModelManager.TowerModel
                .CurrentSelectDifficulties), h = {
                Cost: T,
                Color: T >= TowerData_1.HIGH_COST ? TowerData_1.highColor : TowerData_1.lowColor
            });
        var T = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(l),
            n = {
                Type: 2,
                ItemConfigId: l,
                SkinId: a.GetRoleSkinId(),
                IsTrialRoleVisible: n,
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [r.GetLevel()],
                Index: 0 < i ? i : void 0,
                HighlightIndex: t,
                ElementId: a.GetRoleConfig()
                    .ElementId,
                ShowCostData: h,
                Data: a,
                IsDisable: d,
                IsRecommendVisible: M,
                HalfAreaInfo: g,
                IsShowWeeklyRogueTag: ModelManager_1.ModelManager.WeeklyRogueModel.IsWeeklyRogueOpen() &&
                    ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsRecommendRole(l),
                IsRecommendBottomVisible: s,
                SkillBranchIndex: T < 0 ? void 0 : T
            },
            i = (this.Apply(n), a.IsTrialRole() ? this.SetLevelAndLock() : (r = !a || !ModelManager_1
                    .ModelManager.EditBattleTeamModel.CanAddRoleToEditTeam(l), this.SetLevelAndLock(void 0, r)),
                a.GetLevelData()
                .GetLevel() < ModelManager_1.ModelManager.MowingTowerModel.AddLevel[0]),
            t = (-1 !== ModelManager_1.ModelManager.MowingTowerModel.AddLevel[0] && i && this
                .SetAddLevelComponent(ModelManager_1.ModelManager.MowingTowerModel.AddLevel[0], i), a
                .GetLevelData()
                .GetLevel() < ModelManager_1.ModelManager.HonamiStoryModel.AddLevel[0]); - 1 !== ModelManager_1
            .ModelManager.HonamiStoryModel.AddLevel[0] && t && this.SetAddLevelComponent(ModelManager_1
                .ModelManager.HonamiStoryModel.AddLevel[0], t), _ ? this.SetIsDisable(!0) : (this.SetIsDisable(!
                    1), g = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(l), this
                .SetSelected(g, !0))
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
    SetAddLevelComponent(e, a) {
        var o = this.Data.GetLevelData()
            .GetLevel(),
            o = Math.max(o, e),
            e = this.RefreshComponent(RoguelikeSelectRoleView_1.RogueAddLevelComponent, !0, o);
        this.SetComponentVisible(e, a), o && this.SetBottomTextVisible(!1)
    }
}
exports.TeamRoleGrid = TeamRoleGrid;
//# sourceMappingURL=TeamRoleGrid.js.map
