"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TeamRoleGridBase = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class TeamRoleGridBase extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.IsHighlightIndex = void 0, this.IsShowGray = void 0
    }
    OnRefresh(t, e, i) {
        var r = t.GetLevelData(),
            o = t.GetDataId(),
            a = ModelManager_1.ModelManager.EditFormationModel,
            s = ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(o);
        let d = !1;
        var l = t.IsTrialRole(),
            a = (l || (d = a.IsRoleDead(o)), this.IsHighlightIndex?.(s));
        let n = !1,
            M = !1;
        if (ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId) {
            var m = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager
                .InstanceDungeonEntranceModel.SelectInstanceId);
            let e = m.RecommendRole;
            n = e.includes(t.GetRoleId()), e = m.RecommendRoleBottom, M = e.includes(t.GetRoleId())
        }
        var m = this.IsShowGray?.(t.GetDataId()) ?? !1,
            h = ModelManager_1.ModelManager.RoleModel.GetRoleCurrentBranchIndex(o),
            l = {
                Type: 2,
                ItemConfigId: o,
                SkinId: t.GetRoleSkinId(),
                IsTrialRoleVisible: l,
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [r.GetLevel()],
                Index: 0 < s ? s : void 0,
                HighlightIndex: a,
                ElementId: t.GetRoleConfig()
                    .ElementId,
                Data: t,
                IsDisable: d,
                IsRecommendVisible: n,
                IsRecommendBottomVisible: M,
                SkillBranchIndex: h < 0 ? void 0 : h
            };
        this.Apply(this.GetRoleParameters(l, t)), this.ExtraRefreshFunc(t), t.IsTrialRole() ? this
            .SetLevelAndLock() : (r = !t || !ModelManager_1.ModelManager.EditBattleTeamModel
                .CanAddRoleToEditTeam(o), this.SetLevelAndLock(void 0, r)), m ? this.SetIsDisable(!0) : (this
                .SetIsDisable(!1), s = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(o), this
                .SetSelected(s, !0))
    }
    GetRoleParameters(e, t) {
        return e
    }
    ExtraRefreshFunc(e) {}
    OnForceSelected() {
        this.SetSelected(!0, !0)
    }
    OnSelected(e) {
        this.SetSelected(!0)
    }
    OnDeselected(e) {
        this.SetSelected(!1)
    }
}
exports.TeamRoleGridBase = TeamRoleGridBase;
//# sourceMappingURL=TeamRoleGridBase.js.map
