"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationDataProvider = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
HEALTH_ID_FOR_TRIAL = 3;
class FormationDataProvider
{
    BuildSlotDisplayData(e, r)
    {
        var a = ModelManager_1.ModelManager.FormationModel;
        if (!a) return Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 110, "FormationDataProvider.BuildSlotDisplayData: FormationModel 未就绪", ["formationId", e], ["position", r]);
        this.Bqv();
        var l = ModelManager_1.ModelManager.GameModeModel?.IsMulti ?? !1;
        o = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId() ?? 0;
        if (!a.IsMyPosition(r)) return this.Yqv(e, r, o);
        e = a.GetEditingRoleId(e, r);
        if (e <= 0) return this.Bqv();
        var n = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e);
        if (!n) return this.Bqv();
        var i = ModelManager_1.ModelManager.RoleModel;
        t = n.GetLevelData();
        d = n.GetRoleSkinId();
        t = t.GetLevel();
        M = ModelManager_1.ModelManager.PlayerInfoModel?.GetThirdPartyOnlineId() ?? "";
        let s = "";
        _ = 0;
        l ? (s = ModelManager_1.ModelManager.FunctionModel?.GetPlayerName() ?? ""; _ = ModelManager_1.ModelManager.OnlineModel?.GetCurrentTeamListById(o)?.PlayerNumber ?? 1) : s = i.GetRoleName(e);
        i = n.IsTrialRole() ?? !1;
        let I = !1;
        return i || ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() || ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() || (I = a.IsRoleDead(e)),
        {
            ConfigId: e,
            SkinId: d,
            Level: t,
            Name: s,
            OnlineIndex: _,
            PlayerId: o,
            ThirdPartyOnlineId: M,
            CanUseSpecialTrialRole: ModelManager_1.ModelManager.RoleModel?.CanUseSpecialTrialRole() ?? !0,
            IsDead: I,
            IsTrialRole: i,
            IsSelf: !0,
            IsMultiContext: l,
            IsThirdPartyVisible: ControllerHolder_1.ControllerHolder.KuroSdkController.NeedShowThirdPartyId() && l,
            SkillBranch: this.kqv(e, r, o),
            WeeklyRogue: this.vsy(e),
            TowerCost: this.ysy(e)
        }
    }
    Yqv(r, e, a)
    {
        r = ModelManager_1.ModelManager.FormationModel.GetFormationData(r)?.GetRoleDataByPosition(e);
        if (!r) return this.Bqv();
        var l = r.PlayerId;
        o = ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance();
        n = ModelManager_1.ModelManager.CreatureModel?.GetScenePlayerData(l);
        if (o && !n) return this.Bqv();
        o = ModelManager_1.ModelManager.OnlineModel?.GetWorldTeamPlayerFightInfo(l);
        n = ModelManager_1.ModelManager.OnlineModel?.GetCurrentTeamListById(l);
        if (n && (r.OnlineIndex = n.PlayerNumber), o)
        {
            let e = o.Name ?? "";
            "" !== e && (e = n?.GetRawName() ?? e);
            r.PlayerName = e;
            r.ThirdPartyOnlineId = o.ThirdPartyOnlineName ?? ""
        }
        n = ModelManager_1.ModelManager.GameModeModel?.IsMulti ?? !1;
        return {
            ConfigId: r.ConfigId,
            SkinId: r.RoleSkinId,
            Level: r.Level,
            Name: r.PlayerName ?? "",
            OnlineIndex: r.OnlineIndex ?? 1,
            PlayerId: l,
            ThirdPartyOnlineId: r.ThirdPartyOnlineId ?? "",
            CanUseSpecialTrialRole: !1,
            IsDead: !1,
            IsTrialRole: !1,
            IsSelf: l === a,
            IsMultiContext: n,
            IsThirdPartyVisible: ControllerHolder_1.ControllerHolder.KuroSdkController.NeedShowThirdPartyId() && n,
            SkillBranch: this.kqv(r.ConfigId, e, l),
            WeeklyRogue: this.vsy(r.ConfigId),
            TowerCost: this.ysy(r.ConfigId),
            Equip: r.Equip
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
            CanUseSpecialTrialRole: !0,
            IsDead: !1,
            IsTrialRole: !1,
            IsSelf: !0,
            IsMultiContext: !1,
            IsThirdPartyVisible: !1
        }
    }
    vsy(e)
    {
        if (ModelManager_1.ModelManager.WeeklyRogueModel.IsWeeklyRogueOpen()) return {
            IsRecommendRole: ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsRecommendRole(e)
        }
    }
    ysy(e)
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
        var l;
        o = ModelManager_1.ModelManager.RoleModel;
        if (o.IsRoleHasBranch(e)) return l = a === ModelManager_1.ModelManager.PlayerInfoModel.GetId(),
        {
            IsMulti: r,
            MultiSkillBranchId: a
        } = this.Gqv(e, r, a),
        {
            IsMulti: r,
            IsSelf: l,
            IsHiddenByInstSubType: !1,
            ActiveBranchIndex: r && !l ? o.GetRoleBranchIndexById(e, a) : o.GetRoleSkillBranchIndexInCurrentGamePlay(e)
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
        return !1
    }
    IsDangoInMatch()
    {
        return !1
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
exports.FormationDataProvider = FormationDataProvider;
//# sourceMappingURL=FormationDataProvider.js.map
