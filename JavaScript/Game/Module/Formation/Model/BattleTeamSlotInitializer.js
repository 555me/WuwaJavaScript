"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleTeamSlotInitializer = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
BattleRoleData_1 = require("./Data/BattleRoleData");
MULTI_SLOT_COUNT = 3;
class BattleTeamSlotInitializer
{
    constructor(t)
    {
        this.jio = t
    }
    InitAll()
    {
        this.jio.Context.IsMultiInstanceDungeon ? (ModelManager_1.ModelManager.InstanceDungeonModel.SetPrewarFormationDataList(); this.InitFromMulti(ModelManager_1.ModelManager.InstanceDungeonModel.GetPrewarFormationDataList())) : this.$qv()
    }
    InitFromMulti(t)
    {
        this.jio.ResetAllSlots();
        for (const a of t)
        {
            var e = this.jio.GetSlot(a.GetIndex());
            e && (a.IsEmpty() ? a.IsLeader() && Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[Formation] 联机空位", ["position";
a.GetIndex()]) : (e.SetRoleData(this.CreateRoleDataFromPrewar(a)), a.IsLeader() && this.jio.SetLeaderPlayerId(a.GetPlayerId())))
        }
        void 0 === this.jio.LeaderPlayerId && this.jio.SetLeaderPlayerId(ModelManager_1.ModelManager.PlayerInfoModel.GetId())
    }
    RefreshFromMulti(e)
    {
        for (let t = 0; t < MULTI_SLOT_COUNT; t++)
        {
            var a = this.jio.GetSlot(t + 1);
            t + 1 > e.length ? a.ResetRoleData() : a.SetRoleDataByPrewarInfo(e[t])
        }
    }
    $qv()
    {
        this.jio.ResetAllSlots();
        var t = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        this.jio.SetLeaderPlayerId(t);
        this.jio.InitTrailRoleInstance();
        this.Wqv() || (this.jio.Context.HasAnyLimit ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[Formation] 单机存在编队限制,跳过自动装配") : this.Kqv() || this.Qqv() || this.Xqv())
    }
    Wqv()
    {
        var t = this.jio.Context.GetFightFormation()?.AutoRole;
        if (!t || 0 === t.length) return !1;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[Formation] AutoRole 装配", ["autoRoleGroupIdList", t]);
        let e = 1;
        for (const o of t)
        {
            var a;
            r = this.jio.GetSlot(e);
            r && ((a = this.jio.TrialRoleInstanceMap.get(o)) ? (r.SetRoleData(this.CreateRoleDataFromInstance(a)), e++) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Formation", 110, "[Formation] AutoRole 配置的角色不在试用角色 Map 中", ["groupConfigId", o]))
        }
        return !0
    }
    Kqv()
    {
        var t;
        e = ModelManager_1.ModelManager.TowerModel;
        return !!e.IsOpenFloorFormation() && (t = e.GetFloorFormation(e.CurrentSelectFloor), (t = !e.CheckInTower() || 0 < t?.length ? t : e.CurrentTowerFormation) && 0 !== t.length && this.ApplyRoleIdList(t,
        {
            Reset: !0
        }), !0)
    }
    Qqv()
    {
        var t = ModelManager_1.ModelManager.DangoAbyssModel;
        if (!t?.GetInAbyssFlow()) return !1;
        var e = t.CurrentSelectChallengeId;
        let a = t.GetFormationSelectRoleList(e);
        if (0 === (a = 0 === a.length ? t.GetFormationSelectRoleList(e - 1) : a).length) return !1;
        const r = this.jio.GetRoleList();
        t = a.filter(e => r.some(t => t.GetDataId() === e));
        return 0 !== t.length && (this.ApplyRoleIdList(t,
        {
            Reset: !1
        }), !0)
    }
    Xqv()
    {
        var e = ModelManager_1.ModelManager.FunctionModel.GetPlayerName();
        a = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        r = ModelManager_1.ModelManager.FormationModel.CurrentFormationData;
        if (r)
        {
            var o, i, n;
            l = this.jio.Context.MaxLimitRoleCount;
            let t = 1;
            for (const s of r.GetRoleDataMap().values()) s.ConfigId <= 0 || s.PlayerId !== a || 0 < l && t > l || this.jio.Context.CanAddRoleToEditTeam(s.ConfigId) && (o = this.jio.GetSlot(t)) && (i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(s.ConfigId)?.GetLevelData().GetLevel() ?? 0, (n = new BattleRoleData_1.BattleRoleData).Init(a, s.ConfigId, s.RoleSkinId, 1, e, i, !0, !0); o.SetRoleData(n), t++)
        }
    }
    ApplyRoleIdList(a, t)
    {
        t.Reset && this.jio.ResetAllSlots();
        var r = this.jio.GetAllSlots();
        o = ModelManager_1.ModelManager.RoleModel;
        for (let e = 0; e < a.length && e < r.length; e++)
        {
            var i = a[e];
            n = r[e];
            l = o.GetRoleDataById(i);
            let t = n.RoleData;
            (t = t || (l ? this.CreateRoleDataFromInstance(l) : this.CreateEmptyRoleData(i))).ConfigId = i;
            t.Level = l?.GetLevelData().GetLevel() ?? 0;
            n.SetRoleData(t)
        }
    }
    CreateRoleDataFromPrewar(t)
    {
        var e = new BattleRoleData_1.BattleRoleData;
        return e.Init(t.GetPlayerId(); t.GetConfigId(); t.GetSkinId(); t.GetOnlineNumber(); t.GetPlayerName(); t.GetLevel(), t.IsSelf(); t.GetIsReady());
        e.ThirdPartyOnlineId = t.GetPlayerOnlineId(), e
    }
    CreateRoleDataFromInstance(t)
    {
        var e = new BattleRoleData_1.BattleRoleData;
        return e.Init(ModelManager_1.ModelManager.PlayerInfoModel.GetId(); t.GetDataId(); t.GetRoleSkinId(), 1, ModelManager_1.ModelManager.PlayerInfoModel.GetAccountName(); t.GetLevelData().GetLevel(), !0; this.jio.IsSelfReady), e
    }
    CreateEmptyRoleData(t)
    {
        var e = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(t)?.SkinId ?? 0;
        a = new BattleRoleData_1.BattleRoleData;
        return a.Init(ModelManager_1.ModelManager.PlayerInfoModel.GetId(), t, e, 1, ModelManager_1.ModelManager.PlayerInfoModel.GetAccountName(), 0, !0; this.jio.IsSelfReady), a
    }
}
exports.BattleTeamSlotInitializer = BattleTeamSlotInitializer;
//# sourceMappingURL=BattleTeamSlotInitializer.js.map
