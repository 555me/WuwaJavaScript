"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleTeamModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
RoleUtils_1 = require("../../RoleUi/RoleUtils");
SceneTeamDefine_1 = require("../../SceneTeam/SceneTeamDefine");
BattleTeamDungeonContext_1 = require("./BattleTeamDungeonContext");
BattleTeamSlotInitializer_1 = require("./BattleTeamSlotInitializer");
BattleRoleData_1 = require("./Data/BattleRoleData");
BattleRoleSlotData_1 = require("./Data/BattleRoleSlotData");
class BattleTeamModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super();
        this.Y3t = new Map;
        this.J3t = void 0;
        this.Fqv = void 0;
        this.TrialRoleInstanceMap = new Map;
        this.t4t = void 0;
        this.Context = new BattleTeamDungeonContext_1.BattleTeamDungeonContext;
        this.NeedEntrance = !0;
        this.IsFormTeleportAction = !1;
        this.FastReturnDungeonContext = void 0;
        this.CanUseSpecialTrialRole = !1;
        this.Nqv = new BattleTeamSlotInitializer_1.BattleTeamSlotInitializer(this);
        for (let e = 1; e <= SceneTeamDefine_1.SCENE_TEAM_MAX_NUM; e++) this.Y3t.set(e, new BattleRoleSlotData_1.BattleRoleSlotData(e))
    }
    get IsInInstanceDungeon()
    {
        return ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()
    }
    GetSlot(e)
    {
        return this.Y3t.get(e)
    }
    GetAllSlots()
    {
        return Array.from(this.Y3t.values())
    }
    ResetAllSlots()
    {
        for (const e of this.Y3t.values()) e.ResetRoleData();
        this.TrialRoleInstanceMap.clear(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[Formation] 还原所有战前编队数据")
    }
    InitAllRoleSlotData()
    {
        this.Nqv.InitAll(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshBattleRoleSlot; this.Context.IsMultiInstanceDungeon ? "初始化所有多人联机的战前编队角色数据" : "初始化所有单人的战前编队角色数据");
        this.PrintRoleSlotsDebugString()
    }
    RefreshAllMultiRoleData()
    {
        var e = ModelManager_1.ModelManager.InstanceDungeonModel.GetPrewarFormationDataList();
        this.Nqv.RefreshFromMulti(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshBattleRoleSlot, "刷新所有多人联机的战前编队角色数据")
    }
    InitTrailRoleInstance()
    {
        this.TrialRoleInstanceMap.clear();
        var e = this.Context.GetFightFormation()?.TrialRole;
        if (e)
        {
            var t;
            r = ModelManager_1.ModelManager.RoleModel;
            o = ConfigManager_1.ConfigManager.RoleConfig;
            for (const a of e) this.TrialRoleInstanceMap.has(a) || (t = r.GetRoleDataById(o.GetTrialRoleIdConfigByGroupId(a))) && this.TrialRoleInstanceMap.set(a, t)
        }
    }
    ApplyRoleIdList(e, t)
    {
        this.Nqv.ApplyRoleIdList(e,
        {
            Reset: t
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshBattleRoleSlot, "用 RoleId 设置编队时")
    }
    CreateRoleDataFromRoleInstance(e)
    {
        return this.Nqv.CreateRoleDataFromInstance(e)
    }
    SetLeaderPlayerId(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[Formation] 设置队长", ["playerId", e]);
        this.Fqv = e
    }
    get LeaderPlayerId()
    {
        return this.Fqv
    }
    get IsLeaderSelf()
    {
        return void 0 !== this.Fqv && ModelManager_1.ModelManager.PlayerInfoModel.GetId() === this.Fqv
    }
    SetCurrentEditPosition(e)
    {
        this.J3t = e
    }
    get CurrentEditRoleSlotData()
    {
        if (void 0 !== this.J3t) return this.GetSlot(this.J3t)
    }
    IsInBattleTeam(e; t = !1)
    {
        var r = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        for (const a of this.Y3t.values())
        {
            var o = a.RoleData;
            if (o && ((!t || o.PlayerId === r) && o.ConfigId === e)) return !0
        }
        return !1
    }
    GetSlotDataByConfigId(e)
    {
        for (const t of this.Y3t.values())
            if (t.RoleData?.ConfigId === e) return t
    }
    get AllRoleConfigIdList()
    {
        var e = [];
        for (const r of this.Y3t.values())
        {
            var t = r.RoleData?.ConfigId;
            t && e.push(t)
        }
        return e
    }
    get OwnRoleConfigIdList()
    {
        var e = [];
        t = [];
        r = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        for (const a of this.Y3t.values())
        {
            var o = a.RoleData;
            o && o.PlayerId === r && (e.push(o.ConfigId), t.push(a.Position - 1))
        }
        return [e, t]
    }
    get OwnRoleCountInRoleSlot()
    {
        return this.Vqv().length
    }
    get RoleCountInRoleSlot()
    {
        let e = 0;
        for (const t of this.Y3t.values()) t.HasRole && e++;
        return e
    }
    GetPlayerRoleNumber(e)
    {
        let t = 0;
        for (const r of this.Y3t.values()) r.RoleData?.PlayerId === e && t++;
        return t
    }
    HasSameConfigIdInAnyOwnRoleSlot(e)
    {
        for (const t of this.Vqv())
            if (t.ConfigId === e) return !0;
        return !1
    }
    IsRoleConflict(e, t)
    {
        for (const o of this.Y3t.values())
        {
            var r = o.RoleData;
            if (r && r.PlayerId !== e && r.ConfigId === t) return !0
        }
        return !1
    }
    get IsAllRoleDie()
    {
        for (const t of this.Y3t.values())
        {
            var e = t.RoleData;
            if (e)
            {
                if (RoleUtils_1.RoleUtils.IsTrialRole(e.ConfigId)) return !1;
                if (!RoleUtils_1.RoleUtils.IsRoleDead(e.ConfigId)) return !1
            }
        }
        return !0
    }
    get HasSameRole()
    {
        for (const r of this.Vqv())
        {
            var e = this.Hqv(r);
            for (const o of this.Y3t.values())
            {
                var t = o.RoleData;
                if (t && t !== r && this.Hqv(t) === e) return !0
            }
        }
        return !1
    }
    get HasSpecialTrialRole()
    {
        return this.Vqv().some(e => RoleUtils_1.RoleUtils.IsSpecialTrialRole(e.ConfigId))
    }
    GetParentRolePositionInEditBattleTeam(e)
    {
        var t;
        if (RoleUtils_1.RoleUtils.IsTrialRole(e)) return t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e).Id;
        this.GetSlotDataByConfigId(t)?.Position ?? -1;
        for (const r of this.Y3t.values())
            if ((r.RoleData?.TrialRoleConfig)?.ParentId === e) return r.Position;
        return -1
    }
    RefreshAllEmptySlotData()
    {
        var r = this.Y3t.size;
        for (let t = 1; t <= r; t++)
        {
            var o = this.Y3t.get(t);
            if (o && !o.RoleData)
                for (let e = t + 1; e <= r; e++)
                {
                    var a = this.Y3t.get(e);
                    n = a?.RoleData;
                    if (a && n)
                    {
                        o.SetRoleData(n), a.ResetRoleData();
                        break
                    }
                }
        }
    }
    get SelfRoleSlotDataRoleIdList()
    {
        return this.Vqv().map(e => e.ConfigId).filter(e => 0 < e)
    }
    SetPlayerReady(e, t)
    {
        for (const o of this.Y3t.values())
        {
            var r = o.RoleData;
            r && r.PlayerId === e && (r.SetReady(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshEditBattleRoleReady, o.Position, t))
        }
    }
    get IsAllReady()
    {
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        t = this.IsLeaderSelf;
        for (const o of this.Y3t.values())
        {
            var r = o.RoleData;
            if (r && !(t && r.PlayerId === e || r.IsReady)) return !1
        }
        return !0
    }
    get IsSelfReady()
    {
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        return ModelManager_1.ModelManager.InstanceDungeonModel.GetPrewarPlayerReadyState(e)
    }
    ChangeMainRoleData()
    {
        if (!ModelManager_1.ModelManager.GameModeModel.IsMulti)
        {
            var e = ModelManager_1.ModelManager.RoleModel;
            for (const a of this.Y3t.values())
            {
                var t;
                r = a.RoleData;
                o = r?.ConfigId;
                o && !RoleUtils_1.RoleUtils.IsTrialRole(o) && e.IsMainRole(o) && (t = e.GetNewMainRoleId(o)) && o !== t && (r.ConfigId = t)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshBattleRoleSlot, "单机更换主角色")
        }
    }
    GetRoleList()
    {
        var e = ModelManager_1.ModelManager.RoleModel;
        t = [];
        if (this.Context.HasLimitRole)
            for (const o of this.Context.CurrentLimitRoleIdList)
            {
                var r = e.GetRoleDataById(o);
                r && this.Context.CanAddRoleToEditTeam(r.GetDataId()) && t.push(r)
            }
        else
        {
            for (const a of e.GetRoleDataMap(!0).values()) this.Context.CanAddRoleToEditTeam(a.GetDataId()) && t.push(a);
            for (const n of this.TrialRoleInstanceMap.values()) t.push(n)
        }
        return this.jqv(t)
    }
    jqv(e)
    {
        const t = ModelManager_1.ModelManager.RoleModel;
        if (!this.t4t)
        {
            this.t4t = [];
            var r = ModelManager_1.ModelManager.WorldLevelModel.Sex;
            r = ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleByGender(r);
            if (r)
                for (const a of r) this.t4t.push(a.Id)
        }
        const o = this.t4t;
        return e.filter(e =>
        {
            e = e.GetRoleId();
            return !t.IsMainRole(e) || o.includes(e)
        })
    }
    GetAllRoleCanAddToTeam()
    {
        for (const e of this.AllRoleConfigIdList)
            if (!this.Context.CanAddRoleToEditTeam(e)) return {
                CanAdd: !1,
                LimitRoleId: e
            };
        return {
            CanAdd: !0,
            LimitRoleId: 0
        }
    }
    PrintRoleSlotsDebugString()
    {
        for (let e = 1; e <= SceneTeamDefine_1.SCENE_TEAM_MAX_NUM; e++)
        {
            var t = this.GetSlot(e);
            t && Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, t.HasRole ? "[Formation] 槽位角色信息" : "[Formation] 槽位无角色", ["position", e], ["roleData", t.RoleData])
        }
    }
    Vqv()
    {
        var e = [];
        for (const r of this.Y3t.values())
        {
            var t = r.RoleData;
            t?.IsSelf && e.push(t)
        }
        return e
    }
    Hqv(e)
    {
        return RoleUtils_1.RoleUtils.IsTrialRole(e.ConfigId) ? e.TrialRoleConfig?.ParentId ?? e.ConfigId : e.ConfigId
    }
    CreateEmptyRoleData(e)
    {
        var t = e;
        r = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        o = ModelManager_1.ModelManager.PlayerInfoModel.GetAccountName();
        a = this.IsSelfReady;
        let n = 0;
        e = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(e), e && (n = e.SkinId);
        e = new BattleRoleData_1.BattleRoleData;
        return e.Init(r, t, n, 1, o, 0, !0, a), e
    }
}
exports.BattleTeamModel = BattleTeamModel;
//# sourceMappingURL=BattleTeamModel.js.map
