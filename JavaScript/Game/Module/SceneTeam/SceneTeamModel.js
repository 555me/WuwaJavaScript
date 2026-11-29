"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneTeamModel = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Stats_1 = require("../../../Core/Common/Stats");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
TrialRoleInfoById_1 = require("../../../Core/Define/ConfigQuery/TrialRoleInfoById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
StatDefine_1 = require("../../Common/StatDefine");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterUtils_1 = require("../../NewWorld/Character/CharacterUtils");
CharacterUnifiedStateTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes");
RoleTeamComponent_1 = require("../../NewWorld/Character/Role/Component/RoleTeamComponent");
GameModePromise_1 = require("../../World/Define/GameModePromise");
WaitEntityTask_1 = require("../../World/Define/WaitEntityTask");
WorldGlobal_1 = require("../../World/WorldGlobal");
UiBlueprintFunctionLibrary_1 = require("../BpBridge/UiBlueprintFunctionLibrary");
RoleDefine_1 = require("../RoleUi/RoleDefine");
SceneTeamData_1 = require("./SceneTeamData");
SceneTeamDefine_1 = require("./SceneTeamDefine");
SceneTeamItem_1 = require("./SceneTeamItem");
class SceneTeamModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Xpo = void 0;
        this.$po = new Map;
        this.aPr = new Array;
        this.f9S = -1;
        this.Jpo = new Set;
        this.bhl = new Set;
        this.CurrentGroupType = void 0;
        this.Vpo = void 0;
        this.zpo = void 0;
        this.ziC = 0;
        this.YBi = void 0;
        this.IsTeamReady = !1;
        this.IsPhantomTeam = !1;
        this.PanelQteHandleId = 0;
        this.PanelQteRoleIdSet = new Set;
        this.PanelQteShowTrialRoleTips = !1;
        this.Wtc = -0;
        this.Qtc = -0;
        this.Zpo = void 0;
        this.LastEntityIsOnGround = !0;
        this.LoadTeamPromise = void 0;
        this.vwa = void 0;
        this.BKl = 0;
        this.Kq1 = !1;
        this.IsSeamlessUpdateTeam = !1;
        this.SeamlessUpdateTeamStartTime = 0;
        this.IsSeamlessUpdateTeamBlockInput = !1;
        this.SeamlessDelayRemoveEntityHandle = void 0;
        this.SeamlessWaitUpdateTeamTimer = void 0;
        this.Mwa = e =>
        {
            this.vwa !== e && (this.vwa = e)
        }
    }
    get ChangingRole()
    {
        return !(this.BKl <= 0 || Date.now() - this.BKl > SceneTeamDefine_1.CHANGING_ROLE_TIMEOUT && (this.BKl = 0, 1))
    }
    set ChangingRole(e)
    {
        this.Kq1 = e;
        this.BKl = e ? Date.now() : 0
    }
    OnInit()
    {
        return this.Qtc = CommonParamById_1.configCommonParamById.GetFloatConfig("change_role_cooldown");
        this.ResetChangeRoleCooldown();
        this.Xpo = Stats_1.Stat.Create("SceneTeamModel.OnChangeRoleStat", "", StatDefine_1.BATTLESTAT_GROUP);
        this._Mm(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGlobalFootstepMaterialChange; this.Mwa), !0
    }
    OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGlobalFootstepMaterialChange; this.Mwa), !0
    }
    OnLeaveLevel()
    {
        return this.FinishSeamlessUpdateTeam();
        this.ResetChangeRoleCooldown(), ModelManager_1.ModelManager.SeamlessTravelModel.IsSeamlessTravel || this.evo(), !0
    }
    OnChangeMode()
    {
        return this.FinishSeamlessUpdateTeam();
        this.ResetChangeRoleCooldown();
        this.evo(), !0
    }
    evo()
    {
        this.Zpo = void 0;
        for (const e of this.$po.values()) e.Clear();
        this.$po.clear();
        for (const t of this.aPr) t.Reset();
        this.aPr.length = 0;
        this.f9S = -1;
        this.Jpo.clear();
        this.bhl.clear();
        this.PanelQteHandleId = 0;
        this.PanelQteRoleIdSet.clear();
        this.Vpo = void 0;
        this.YBi = void 0;
        this.IsPhantomTeam = !1;
        this.zpo = void 0;
        this.LoadTeamPromise?.SetResult(!1);
        this.LoadTeamPromise = void 0;
        this._Mm()
    }
    FinishSeamlessUpdateTeam()
    {
        this.IsSeamlessUpdateTeam = !1;
        this.SeamlessUpdateTeamStartTime = 0;
        this.IsSeamlessUpdateTeamBlockInput && (this.IsSeamlessUpdateTeamBlockInput = !1, ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag());
        var e = this.SeamlessDelayRemoveEntityHandle;
        e && (ControllerHolder_1.ControllerHolder.CreatureController.DelayRemoveEntityFinished(e); this.SeamlessDelayRemoveEntityHandle = void 0)
    }
    SwitchGroup(t, r; i = !1; o = !1)
    {
        var a = this.$po.get(t);
        if (a)
        {
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "切换编队组", ["PlayerId", t], ["GroupType", r]), r !== a.GetCurrentGroupType())
            {
                this.uMl(t, a, r);
                let e = o;
                e || (a = this.CurrentGroupType; e = this.DGl(a, r));
                this.tvo(e, i)
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneTeam", 49, "切换编队组玩家不存在", ["PlayerId", t])
    }
    uMl(e, t, r)
    {
        t.SwitchGroup(r);
        e === ModelManager_1.ModelManager.PlayerInfoModel.GetId() && (this.CurrentGroupType = r; this.IsPhantomTeam = 2 === r, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUpdateTeamGroupType))
    }
    UpdateGroupData(e, t)
    {
        let r = this.$po.get(e);
        r || (r = SceneTeamData_1.SceneTeamPlayer.Create(e); this.$po.set(e, r)), r.UpdateGroup(t.GroupType, t.GroupRoleList, t.CurrentRoleId, t.LivingState ?? 1, t.IsFixedLocation ?? !1), r.RefreshEntityEnable();
        t.GroupType === this.$po.get(e)?.GetCurrentGroupType() && this.tvo(!0)
    }
    UpdateGroupDataAndSwitchGroup(e, t)
    {
        let r = this.$po.get(e);
        r || (r = SceneTeamData_1.SceneTeamPlayer.Create(e); this.$po.set(e, r));
        var i = t.GroupType;
        r.UpdateGroup(i, t.GroupRoleList, t.CurrentRoleId, t.LivingState ?? 1, t.IsFixedLocation ?? !1);
        this.uMl(e, r, i), r.RefreshEntityEnable();
        this.tvo(!0)
    }
    AddRoleAndSwitchGroup(e, t, r)
    {
        var i;
        o = this.$po.get(e);
        o && (i = o.GetGroup(t)) && 2 !== i.GetLivingState() && (i.AddRoleList(r); this.uMl(e, o, t), o.RefreshEntityEnable(); this.tvo(!0))
    }
    UpdateAllPlayerData(t)
    {
        var r = [];
        for (const l of this.$po.keys())
        {
            let e = !1;
            for (const _ of t)
                if (_.PlayerId === l)
                {
                    e = !0;
                    break
                } e || r.push(l)
        }
        for (const f of r) this.$po.get(f)?.Clear();
        this.$po.delete(f);
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        i = this.CurrentGroupType;
        for (const c of t)
        {
            var o = c.PlayerId;
            a = c.CurrentGroupType;
            let t = this.$po.get(o);
            t || (t = SceneTeamData_1.SceneTeamPlayer.Create(o); this.$po.set(o, t));
            var n = t.GetCurrentGroup()?.GetCurrentRole()?.RoleId;
            s = e === o && this.Kq1;
            this.uMl(o, t, a);
            for (const m of c.Groups)
            {
                let e = m.CurrentRoleId;
                if (s && m.GroupType === a)
                    for (const d of m.GroupRoleList)
                        if (d.RoleId === n)
                        {
                            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "更新编队组数据时，覆盖服务端当前角色", ["ServerRoleId", e], ["ClientRoleId", n]);
                            e = n;
                            break
                        } t.UpdateGroup(m.GroupType, m.GroupRoleList, e, m.LivingState ?? 1, m.IsFixedLocation ?? !1)
            }
            t.RefreshEntityEnable()
        }
        var h = this.CurrentGroupType;
        i = this.DGl(i, h);
        this.tvo(i)
    }
    DGl(e = 0; t = 0)
    {
        return t === e || SceneTeamDefine_1.needInheritTypeSet.has(e) || SceneTeamDefine_1.needInheritTypeSet.has(t)
    }
    UpdateGroupLivingStates(e, t)
    {
        var r = this.$po.get(e);
        if (r)
            for (var [i, o] of t) r.GetGroup(i)?.UpdateLivingState(o)
    }
    tvo(a; n = !1)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "刷新出战编队，开始");
        this._Mm();
        this.RefreshLastTransform();
        this.aPr.length = 0;
        this.f9S = -1;
        this.Jpo.clear();
        this.SeamlessWaitUpdateTeamTimer && (this.SeamlessWaitUpdateTeamTimer.Remove(); this.SeamlessWaitUpdateTeamTimer = void 0);
        this.Vpo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "刷新出战编队，中断等待"); this.Vpo.Cancel());
        this.ziC = Date.now();
        let s = void 0;
        h = !1;
        var e = [];
        const l = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        for (const m of ModelManager_1.ModelManager.GameModeModel.IsMulti ? ModelManager_1.ModelManager.OnlineModel.GetAllWorldTeamPlayer() : [l])
        {
            var t = this.$po.get(m)?.GetCurrentGroup();
            r = t?.GetRoleList();
            if (r && 0 !== r.length)
            {
                m === l && (h = !t.IsFixedLocation);
                var i = t.GetGroupType();
                o = t.GetCurrentRole();
                for (const d of r)
                {
                    var _, f;
                    c = d.CreatureDataId;
                    c <= 0 || (f = d.RoleId; _ = d === o; f = SceneTeamItem_1.SceneTeamItem.Create(i, m, f, c); this.aPr.push(f); this.Jpo.add(m), e.push(c), f.IsMyRole() ? _ && (s = f) : f.SetRemoteIsControl(_))
                }
            }
        }
        this.GetTeamItems(!0).length <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneTeam", 49, "刷新出战编队，当前玩家无角色实体") : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "刷新出战编队，等待加载开始"); this.Vpo = WaitEntityTask_1.WaitEntityTask.Create("SceneTeamModel.TeamGoBattle", e; e =>
        {
            e || Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneTeam", 49, "刷新出战编队，加载角色失败"), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "刷新出战编队，等待加载结束");
            this.RefreshLastTransform();
            this.Bvl(a);
            var e = s?.EntityHandle;
            t = this.YBi?.EntityHandle;
            r = (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBeforeUpdateSceneTeam, e, t), e?.Entity);
            if (r?.Valid && r.Active && r.GetComponent(229)?.HasAnyTag([-1384309247, -1388400236]) && (h = !1), s && s.CanControl()) e && e.Id === t?.Id ? this.YBi = s : (0 < s.GetGroupType() && ControllerHolder_1.ControllerHolder.SceneTeamController.SendSwitchRole(s); this.ChangeRole(s.GetCreatureDataId(),
            {
                UseGoBattleSkill: n,
                AllowRefreshTransform: h
            }));
            else
            {
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneTeam", 49, "刷新出战编队，当前角色不可上阵");
                for (const i of this.aPr)
                    if (i.IsMyRole() && i.CanControl())
                    {
                        if (s?.IsDead())
                        {
                            const o = s.EntityHandle?.Entity;
                            o && (o.DisableByKey(1, !0); o.GetComponent(106)?.SetTeamTag(2))
                        }
                        return ControllerHolder_1.ControllerHolder.SceneTeamController.RequestChangeRole(i.GetCreatureDataId(),
                        {
                            FilterSameRole: !1
                        }), void this.pHs()
                    } if (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneTeam", 49, "刷新出战编队，未找到存活角色"), s)
                {
                    this.ChangeRole(s.GetCreatureDataId(),
                    {
                        ForceChangeRole: !0,
                        AllowRefreshTransform: !0
                    });
                    const o = s.EntityHandle?.Entity;
                    o?.DisableByKey(1, !0)
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneTeam", 49, "刷新出战编队，数据错误，当前玩家找不到可上阵角色", ["CurrentRole";
this.$po.get(l)?.GetCurrentGroup()?.GetCurrentRole()])
            }
            this.pHs()
        }, -1))
    }
    Bvl(e)
    {
        var t;
        this.YBi && ((t = this.YBi.EntityHandle?.Entity) && Global_1.Global.BaseCharacter?.IsValid() ? e || (this.GetTeamPlayerData(ModelManager_1.ModelManager.CreatureModel.GetPlayerId())?.IsRoleOnStageWithoutControl(this.YBi.GetCreatureDataId()) || (t.DisableByKey(1, !0); t.GetComponent(106)?.SetTeamTag(2)); this.YBi = void 0) : this.YBi = void 0)
    }
    pHs()
    {
        0 < this.SeamlessUpdateTeamStartTime && this.ziC > this.SeamlessUpdateTeamStartTime && this.FinishSeamlessUpdateTeam();
        this.Vpo = void 0;
        this.IsTeamReady = !0;
        this.LoadTeamPromise?.SetResult(!0);
        this.LoadTeamPromise = void 0;
        this.ivo(), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "刷新出战编队，结束")
    }
    ivo()
    {
        var e = this.CurrentGroupType;
        if (e && !SceneTeamDefine_1.innerGroupType.includes(e))
        {
            if (!ModelManager_1.ModelManager.GameModeModel.IsMulti && 1 === e)
            {
                var t = this.zpo ?? [];
                r = [];
                for (const a of this.GetTeamItems()) r.push(a.GetConfigId);
                for (let e = 0; e < SceneTeamDefine_1.SCENE_TEAM_MAX_NUM; e++)
                {
                    var i = t[e];
                    o = r[e];
                    i !== o && (i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotRoleChange, i), o) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotRoleChange, o)
                }
                this.zpo = r
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUpdateSceneTeam), GlobalData_1.GlobalData.GameInstance && GlobalData_1.GlobalData.BpEventManager.当编队更新时.Broadcast()
        }
    }
    OnAddEntity(e)
    {
        if (ModelManager_1.ModelManager.GameModeModel.IsMulti)
        {
            e = e.Entity.GetComponent(0);
            if (e.GetEntityType() === Protocol_1.Aki.Protocol.kks.X4S)
            {
                var t, r;
                i = e.GetCreatureDataId();
                o = ModelManager_1.ModelManager.CreatureModel;
                for (const a of this.GetTeamItems()) i === a.GetCreatureDataId() && (t = o.GetEntity(i)?.Entity; r = o.GetScenePlayerData(a.GetPlayerId())?.IsRemoteSceneLoading(), t && r) && t.DisableByKey(1, !0);
                if (ModelManager_1.ModelManager.SceneTeamModel.IsTeamReady)
                    for (const n of this.aPr)
                        if (n.GetCreatureDataId() === i) return Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "更新联机场景队伍"), n.UpdateEntityHandle(), void this.ivo()
            }
        }
    }
    OnRemoveEntity(e)
    {
        var t = e.Entity;
        r = t.GetComponent(0).GetCreatureDataId();
        this.bhl.delete(r);
        e.Id === this.GetCurrentEntity?.Id && (this.LastEntityIsOnGround = t.GetComponent(118).PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground, ModelManager_1.ModelManager.GameModeModel.IsMulti || this.RefreshLastTransform(); this._Mm())
    }
    _Mm()
    {
        this.IsTeamReady = !1;
        this.LoadTeamPromise || (this.LoadTeamPromise = new GameModePromise_1.GameModePromise)
    }
    AddPreloadEntity(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "添加预加载角色实体", ["CreatureDataId", e]);
        this.bhl.add(e)
    }
    GetPreloadEntityData(e)
    {
        var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        for (const o of this.bhl)
        {
            var r = ModelManager_1.ModelManager.CreatureModel.GetEntity(o);
            i = r?.Entity;
            if (i?.Valid)
            {
                i = i.GetComponent(0);
                if (i && i.GetPlayerId() === t)
                {
                    i = i.GetRoleId();
                    if (this.Ghl(i, e)) return [o, r]
                }
            }
        }
    }
    Ghl(e, t)
    {
        if (e === t) return !0;
        if (e > RoleDefine_1.ROBOT_DATA_MIN_ID && TrialRoleInfoById_1.configTrialRoleInfoById.GetConfig(e)?.GroupId === t) return !0;
        return !1
    }
    get GetCurrentTeamItem()
    {
        return this.YBi
    }
    get GetCurrentEntity()
    {
        return this.YBi?.EntityHandle
    }
    get GetPhysMaterial()
    {
        return this.vwa
    }
    GetTeamLength(e = !1)
    {
        if (e) return this.aPr.length;
        if (!(0 <= this.f9S))
        {
            let e = 0;
            for (const t of this.aPr) t.IsMecha() || e++;
            this.f9S = e
        }
        return this.f9S
    }
    GetTeamPlayerSize()
    {
        return this.Jpo.size
    }
    GetTeamItem(e, t)
    {
        for (const r of this.aPr)
            if (this.ovo(r, e, t)) return r
    }
    ovo(e, t, r)
    {
        if (r.OnlyMyRole && !e.IsMyRole()) return !1;
        if (r.IsControl && !e.IsControl()) return !1;
        if (!r.IncludeMecha && e.IsMecha()) return !1;
        if (void 0 !== r.OwnerPlayerId && r.OwnerPlayerId !== e.GetPlayerId()) return !1;
        switch (r.ParamType)
        {
            case 0:
                return e.GetConfigId === t;
            case 1:
                return e.EntityHandle?.Id === t;
            case 2:
                return e.GetPlayerId() === t;
            case 3:
                return e.GetCreatureDataId() === t;
            default:
                return !1
        }
    }
    GetTeamItems(e = !1; t = !1)
    {
        var r = [];
        for (const i of this.aPr) e && !i.IsMyRole() || !t && i.IsMecha() || r.push(i);
        return r
    }
    GetTeamItemsByPlayer(e; t = !1)
    {
        var r = [];
        for (const i of this.aPr) !t && i.IsMecha() || i.GetPlayerId() === e && r.push(i);
        return r
    }
    GetTeamRoleConfigIdList(e = !1; t = !1; r = !1)
    {
        var i = [];
        for (const o of this.aPr) e && !o.IsMyRole() || !r && o.IsMecha() || i.push(t ? ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(o.GetConfigId) : o.GetConfigId);
        return i
    }
    GetTeamEntities(e = !1; t = !1)
    {
        var r;
        i = [];
        for (const o of this.aPr) e && !o.IsMyRole() || !t && o.IsMecha() || (r = o.EntityHandle) && i.push(r);
        return i
    }
    GetAllGroupEntities(e)
    {
        var t = [];
        e = this.$po.get(e);
        if (e)
        {
            var r = ModelManager_1.ModelManager.CreatureModel;
            for (const o of e.GetGroupList())
                for (const a of o.GetRoleList())
                {
                    var i = r.GetEntity(a.CreatureDataId);
                    i?.IsInit && t.push(i)
                }
        }
        return t
    }
    GetTeamItemsInRange(e, t; r = !0)
    {
        var i;
        o = [];
        a = t * t;
        for (const n of this.aPr) !n.EntityHandle?.Entity || !r && n.IsMecha() || (i = ModelManager_1.ModelManager.CreatureModel.GetScenePlayerData(n.GetPlayerId())?.GetLocation()) && Vector_1.Vector.DistSquared(e, i) <= a && o.push(n);
        return o
    }
    GetTeamPlayerData(e)
    {
        return this.$po.get(e)
    }
    HasPhantomRole()
    {
        for (const e of this.GetTeamItems(!0))
            if (2 === ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e.GetConfigId)?.RoleType) return !0;
        return !1
    }
    ChangeRole(e; t = void 0)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "开始切换角色", ["CreatureDataId", e]);
        var r, i, o, a, n, s, h;
        l = this.GetTeamItem(e,
        {
            ParamType: 3,
            IncludeMecha: !0
        });
        l && l.IsMyRole() ? (r = t?.ForceChangeRole ?? !1, l.CanControl(r) ? (r = this.GetCurrentTeamItem?.EntityHandle, (i = l.EntityHandle) ? (o = ModelManager_1.ModelManager.PlayerInfoModel.GetId(); this.$po.get(o)?.GetCurrentGroup()?.SetCurrentRole(l.GetCreatureDataId()); this.YBi = l, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBeforeChangeRole, i, r); o = t?.UseGoBattleSkill ?? !1; l = t?.CoolDown ?? 0; a = t?.GoDownWaitSkillEnd ?? !1; n = t?.AllowRefreshTransform ?? !i.Entity?.Active; s = t?.ForceInheritTransform ?? !0; h = t?.AiPossessWhenGoDown ?? !1; this.Xpo.Start(), RoleTeamComponent_1.RoleTeamComponent.OnChangeRole(r, i, o, l, a, n, s, h); this.SwitchMechaDriver(i, r, t?.MechaDriverPoly ?? 0); this.Xpo.Stop(), r && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRoleGoDown, r.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnChangeRole, i, r)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneTeam", 49, "角色实体无效", ["CreatureDataId", e])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneTeam", 49, "角色不允许操控", ["CreatureDataId", e])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneTeam", 49, "队伍实例不存在或非本机角色", ["CreatureDataId", e])
    }
    SwitchMechaDriver(e, t, r)
    {
        switch (r)
        {
            case 0:
                break;
            case 2:
                CharacterUtils_1.CharacterUtils.SetMechaDriver(e.CreatureDataId);
                break;
            case 1:
                t && CharacterUtils_1.CharacterUtils.SetMechaDriver(t.CreatureDataId);
                break;
            case 4:
                CharacterUtils_1.CharacterUtils.RestoreMechaDriver();
                break;
            case 3:
                CharacterUtils_1.CharacterUtils.ClearMechaDriver()
        }
    }
    OtherPlayerChangeRole(e, t)
    {
        this.$po.get(e)?.GetCurrentGroup()?.SetCurrentRole(t)
    }
    RefreshLastTransform()
    {
        var e = this.GetCurrentEntity;
        e?.Valid ? (e = ControllerHolder_1.ControllerHolder.CharacterController.GetActor(e))?.IsValid() ? (e = e.D_GetTransform(); this.Zpo = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneTeam", 49, "刷新继承位置信息成功", ["transform", e.ToString()])) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneTeam", 49, "刷新继承位置信息时，当前角色Actor已失效") : Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneTeam", 49, "刷新继承位置信息时，当前角色实体已失效")
    }
    SetLastTransform(e)
    {
        this.Zpo = e
    }
    GetSpawnTransform()
    {
        var r = this.Zpo;
        if (r) return r;
        r = this.GetCurrentEntity;
        if (r?.Valid) return r.Entity.GetComponent(3).Actor.D_GetTransform();
        r = GlobalData_1.GlobalData.World;
        if (r)
        {
            let e = void 0;
            t = void 0;
            var i = UiBlueprintFunctionLibrary_1.UiBlueprintFunctionLibrary.TestSceneLoadBornMode();
            i = (0 === i ? (e = UiBlueprintFunctionLibrary_1.UiBlueprintFunctionLibrary.TempLocation.ToUeVector(), (t = UiBlueprintFunctionLibrary_1.UiBlueprintFunctionLibrary.TempRotator.ToUeRotator()).Roll = 0; t.Pitch = 0) : 1 === i && (i = (0, puerts_1.$ref)(void 0), UE.GameplayStatics.GetAllActorsOfClass(r, UE.PlayerStart.StaticClass(), i); r = (0, puerts_1.$unref)(i).Get(0).D_GetTransform(); e = r.GetLocation(); t = r.Rotator()), UE.KismetMathLibrary.MakeTransformDouble(e, t, new UE.Vector(1, 1, 1)));
            return i
        }
    }
    GetChangeRoleCooldown()
    {
        return this.Wtc
    }
    ResetChangeRoleCooldown()
    {
        this.Wtc = this.Qtc
    }
    UpdateChangeRoleCooldown(e)
    {
        this.Wtc = e
    }
    RoleDeathEnded(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "开始执行队伍角色死亡逻辑", ["EntityId", e]);
        var t, r, i;
        e = this.GetTeamItem(e,
        {
            ParamType: 1,
            IncludeMecha: !0
        });
        o = e?.EntityHandle?.Entity;
        o ? (t = e.GetGroupType(); r = e.GetPlayerId(), (r = this.$po.get(r)?.GetCurrentGroup()) && t === r.GetGroupType() ? 2 === r.GetLivingState() || e.IsAutoRole() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "隐藏死亡角色"), o.DisableByKey(1, !0)) : o.GetComponent(3)?.IsAutonomousProxy ? 3 === (i = o.GetComponent(106))?.GetTeamState() ? (o.GetComponent(54)?.SetAiEnableByPlayerControl(!1), i?.OnGoDownAction()) : (o = this.GetCurrentTeamItem) ? o.IsDead() ? (i = this.FindDeadReplaceRole(e)) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "前台角色死亡进行切人", ["CreatureDataId", i]), ControllerHolder_1.ControllerHolder.SceneTeamController.RequestChangeRole(i,
        {
            GoBattleInvincible: !0
        })) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "当前角色未死亡") : Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "死亡时编队无当前角色") : Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "非逻辑主控死亡不进行切人") : Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "死亡角色非玩家当前编队", ["DeadGroupType", t], ["CurrentGroupType", r?.GetGroupType()])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "无法获取死亡角色Entity")
    }
    FindDeadReplaceRole(e)
    {
        if (e.IsMecha())
        {
            var e = CharacterUtils_1.CharacterUtils.GetMechaDriver();
            t = this.GetTeamItem(e,
            {
                ParamType: 3
            });
            if (t && t.CanControl()) return e
        }
        return this.FindFirstItemCanGoBattle()
    }
    FindFirstItemCanGoBattle()
    {
        for (const e of this.GetTeamItems(!0))
            if (e.CanControl()) return e.GetCreatureDataId()
    }
    IsAllDid(e = !1)
    {
        for (const t of this.aPr)
            if ((e || !t.IsMecha()) && !t.IsDead()) return !1;
        return !0
    }
    GetCurrentGroupLivingState(e)
    {
        e = this.$po.get(e)?.GetCurrentGroup();
        return e ? e.GetLivingState() : 0
    }
    GetGroupLivingState(e, t)
    {
        e = this.$po.get(e)?.GetGroup(t);
        return e ? e.GetLivingState() : 0
    }
    InitializeOfflineSceneTeam(e, t, r)
    {
        if (1 !== UE.Actor.GetKuroNetMode())
        {
            var i = [ControllerHolder_1.ControllerHolder.CreatureController.GenUniqueId(), ControllerHolder_1.ControllerHolder.CreatureController.GenUniqueId(), ControllerHolder_1.ControllerHolder.CreatureController.GenUniqueId()];
            o = 100003;
            a = [0 < e ? e : o, 0 < t ? t : o, 0 < r ? r : o];
            n = this.GetSpawnTransform();
            if (n)
            {
                const f = [];
                var s = a.length;
                let t = s;
                for (let e = 1; e <= s;
                    ++e)
                {
                    var h = i[e - 1];
                    const c = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
                    var l = a[e - 1];
                    _ = Protocol_1.Aki.Protocol.c3s.create();
                    _.s5n = MathUtils_1.MathUtils.NumberToLong(h);
                    _.l8n = WorldGlobal_1.WorldGlobal.ToTsVector(n.GetLocation());
                    _._8n = WorldGlobal_1.WorldGlobal.ToTsRotator(n.GetRotation().Rotator());
                    _.rVn = !0;
                    _.W5n = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
                    _.zHn = Protocol_1.Aki.Protocol.kks.X4S;
                    _.ZHn = Protocol_1.Aki.Protocol.rLs.Y4S;
                    _.v9n = a[e - 1];
                    const m = ControllerHolder_1.ControllerHolder.CreatureController.CreateEntity(_, "InitializeOfflineSceneTeam");
                    _ = new SceneTeamData_1.SceneTeamRole;
                    _.CreatureDataId = h;
                    _.RoleId = l, f.push(_), ControllerHolder_1.ControllerHolder.CreatureController.LoadEntityAsync(m; e =>
                    {
                        e && (t--, (e = m?.Entity) && (e.CheckGetComponent(106)?.SetTeamTag(2), e.DisableByKey(1, !0)); 0 === t) && (this.UpdateGroupData(c,
                        {
                            GroupType: 1,
                            GroupRoleList: f,
                            CurrentRoleId: f[0].RoleId
                        }); this.SwitchGroup(c, 1))
                    })
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("SceneTeam", 49, "初始化失败队伍失败，GetSpawnTransform为空。")
        }
    }
}
exports.SceneTeamModel = SceneTeamModel;
//# sourceMappingURL=SceneTeamModel.js.map
