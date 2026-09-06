"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleTeamDataProvider = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
RoleUtils_1 = require("../../RoleUi/RoleUtils");
TowerDefenceController_1 = require("../../TowerDefence/TowerDefenceController");
HEALTH_ID_FOR_TRIAL = 3;
class BattleTeamDataProvider
{
    BuildSlotDisplayData(e)
    {
        var r = ModelManager_1.ModelManager.BattleTeamModel;
        a = r.GetSlot(e)?.RoleData;
        if (!a) return this.Bqv();
        var l = r.Context.IsMultiInstanceDungeon;
        o = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId() ?? 0;
        n = a.PlayerId;
        o = n === o || 0 === n;
        let t = "";
        i = 0;
        i = l ? (t = a.Name, a.OnlineIndex ?? 1) : (t = ModelManager_1.ModelManager.RoleModel.GetRoleName(a.ConfigId), 0);
        var M, d, s, _, g;
        u = RoleUtils_1.RoleUtils.IsTrialRole(a.ConfigId);
        let I = !1;
        v = (!o || u || ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() || ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() || (I = ModelManager_1.ModelManager.FormationModel?.IsRoleDead(a.ConfigId) ?? !1), void 0);
        return l && (M = r.IsRoleConflict(n, a.ConfigId); d = TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() || !0 === ModelManager_1.ModelManager.DangoAbyssModel?.CheckInAbyssEditFormationState() || !0 === ModelManager_1.ModelManager.MultiMotorModel?.CheckInMultiMotorEditFormationState(); g = (_ = (s = ModelManager_1.ModelManager.InstanceDungeonModel).GetMatchTeamInfo())?.qVn; v = {
            IsRoleConflict: M,
            ShouldSuppressByGameplay: d,
            PlayerUiState: _ ? s.GetPlayerUiState(n) : void 0,
            IsHost: void 0 !== g && n === g
        }),
        {
            ConfigId: a.ConfigId,
            SkinId: a.SkinId,
            Level: a.Level,
            Name: t,
            OnlineIndex: i,
            PlayerId: n,
            ThirdPartyOnlineId: a.ThirdPartyOnlineId ?? "",
            CanUseSpecialTrialRole: r.CanUseSpecialTrialRole,
            IsDead: I,
            IsTrialRole: u,
            IsSelf: o,
            IsMultiContext: l,
            IsThirdPartyVisible: ControllerHolder_1.ControllerHolder.KuroSdkController.NeedShowThirdPartyId() && (l || ModelManager_1.ModelManager.GameModeModel.IsMulti),
            SkillBranch: this.kqv(a.ConfigId, e, n),
            WeeklyRogue: this.Ciy(a.ConfigId),
            TowerCost: this.piy(a.ConfigId),
            Prepare: v
        }
    }
    Bqv()
    {
        return {
            ConfigId: 0,
            SkinId: 0,
            Level: 0,
            Name: "",
            OnlineIndex: 0,
            PlayerId: 0,
            ThirdPartyOnlineId: "",
            CanUseSpecialTrialRole: ModelManager_1.ModelManager.BattleTeamModel?.CanUseSpecialTrialRole ?? !0,
            IsDead: !1,
            IsTrialRole: !1,
            IsSelf: !0,
            IsMultiContext: ModelManager_1.ModelManager.BattleTeamModel?.Context.IsMultiInstanceDungeon ?? !1,
            IsThirdPartyVisible: !1
        }
    }
    Ciy(e)
    {
        if (ModelManager_1.ModelManager.WeeklyRogueModel.IsWeeklyRogueOpen()) return {
            IsRecommendRole: ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsRecommendRole(e)
        }
    }
    piy(e)
    {
        var r = ModelManager_1.ModelManager.TowerModel;
        if (r.IsOpenFloorFormation()) return {
            CurrentCost: r.GetRoleRemainCost(e, r.CurrentSelectDifficulties),
            NeedCost: ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(r.CurrentSelectFloor)?.Cost ?? 0,
            IsHaveChallenge: r.GetFloorIncludeRole(e, r.CurrentSelectFloor)
        }
    }
    kqv(e, r, a)
    {
        var l, o;
        n = ModelManager_1.ModelManager.RoleModel;
        if (n.IsRoleHasBranch(e)) return l = void 0 !== (l = ModelManager_1.ModelManager.BattleTeamModel?.Context.GetDungeonConfig()?.InstSubType) && n.IsInHideSkillBranchInstSubTypeList(l);
        o = a === ModelManager_1.ModelManager.PlayerInfoModel.GetId(),
        {
            IsMulti: r,
            MultiSkillBranchId: a
        } = this.Gqv(e, r, a),
        {
            IsMulti: r,
            IsSelf: o,
            IsHiddenByInstSubType: l,
            ActiveBranchIndex: r && !o ? n.GetRoleBranchIndexById(e, a) : n.GetRoleSkillBranchIndexInCurrentGamePlay(e)
        }
    }
    Gqv(r, e, a)
    {
        var l = ModelManager_1.ModelManager.InstanceDungeonModel;
        return l.GetMatchTeamInfo() ?
        {
            IsMulti: !0,
            MultiSkillBranchId: l.GetPrewarFormationDataList().find(e => e.GetPlayerId() === a && e.GetConfigId() === r)?.GetMultiSkillBranchId() ?? 0
        } : ModelManager_1.ModelManager.GameModeModel.IsMulti ?
        {
            IsMulti: !0,
            MultiSkillBranchId: ModelManager_1.ModelManager.FormationModel.GetCurrentFormationSkillBranchId(e)
        } :
        {
            IsMulti: !1,
            MultiSkillBranchId: 0
        }
    }
    GetRoleSkinOffset(e)
    {
        e = ModelManager_1.ModelManager.RoleSkinModel?.GetRoleSkinData(e);
        if (e) return Vector_1.Vector.Create(e.GetRoleSkinConfig().FormationOffset)
    }
    ResolveSafePlayerId(e)
    {
        var r = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        return void 0 === e || e <= 0 ? r : e
    }
    IsCurrentDungeonDangoAbyss()
    {
        return 33 === (ModelManager_1.ModelManager.BattleTeamModel?.Context.GetDungeonConfig())?.InstSubType
    }
    IsDangoInMatch()
    {
        return ModelManager_1.ModelManager.DangoAbyssModel?.CheckIsInMatch() ?? !1
    }
    ResolveSpecialTrialDeadState(e)
    {
        var r = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(e,
        {
            ParamType: 0,
            OnlyMyRole: !0
        });
        return r && r.EntityHandle && r.EntityHandle.Entity ? ModelManager_1.ModelManager.FormationModel.IsRoleDead(e) : ((ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)?.GetAttributeData())?.GetAttrValueById(HEALTH_ID_FOR_TRIAL) ?? 0) <= 0
    }
}
exports.BattleTeamDataProvider = BattleTeamDataProvider;
//# sourceMappingURL=BattleTeamDataProvider.js.map
