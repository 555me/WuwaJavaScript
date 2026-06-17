"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TeamRoleGridBase = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class TeamRoleGridBase extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{

    constructor()
    {

        super(...arguments);
        this.IsHighlightIndex = void 0;
        this.IsShowGray = void 0
    }
    OnRefresh(o, e, t)
    {

        var r = o.GetLevelData();
        i = o.GetDataId();
        a = ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(i);
        d = o.IsTrialRole();
        s = this.IsHighlightIndex?.(a);
        let l = !1;
        n = !1;
        if (ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId)
        {

            var M = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId);
            let e = M.RecommendRole;
            l = e.includes(o.GetRoleId());
            e = M.RecommendRoleBottom;
            n = e.includes(o.GetRoleId())
        }
        M = ModelManager_1.ModelManager.RoleModel.GetRoleCurrentBranchIndex(i);
        d = {

            Type: 2,
            ItemConfigId: i,
            SkinId: o.GetRoleSkinId(),
            IsTrialRoleVisible: d,
            BottomTextId: "Text_LevelShow_Text",
            BottomTextParameter: [r.GetLevel()],
            Index: 0 < a ? a : void 0,
            HighlightIndex: s,
            ElementId: o.GetRoleConfig().ElementId,
            Data: o,
            IsRecommendVisible: l,
            IsRecommendBottomVisible: n,
            SkillBranchIndex: M < 0 ? void 0 : M
        };
        this.Apply(this.GetRoleParameters(d, o));
        this.ExtraRefreshFunc(o), o.IsTrialRole() ? this.SetLevelAndLock() : (r = !o || !ModelManager_1.ModelManager.EditBattleTeamModel.CanAddRoleToEditTeam(i); this.SetLevelAndLock(void 0, r));
        a = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(i);
        this.SetSelected(a, !0)
    }
    GetRoleParameters(e, o)
    {

        return e
    }
    ExtraRefreshFunc(e)
    {}
    OnForceSelected()
    {

        this.SetSelected(!0, !0)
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
exports.TeamRoleGridBase = TeamRoleGridBase;
//# sourceMappingURL=TeamRoleGridBase.js.map
