"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefensePlayerController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
TowerDefenseEventController_1 = require("../../../Module/TowerDefenseEvent/TowerDefenseEventController");
FollowUtils_1 = require("../../../NewWorld/Character/Common/Component/Abilities/Follow/FollowUtils");
KscEntityHandle_1 = require("../../KscEntityHandle");
KscEnv_1 = require("../../KscEnv");
KscLog_1 = require("../../KscLog");
KscUtil_1 = require("../../KscUtil");
TDInputController_1 = require("../TDInput/TDInputController");
TDFollowerProxy_1 = require("./TDFollowerProxy");
TDPlayerModel_1 = require("./TDPlayerModel");
EKSC_REMOVE_REASON_FOLLOWER = new UE.FName("Follower");
class TowerDefensePlayerController
{
    static get Model()
    {
        return this.OMd
    }
    static OnInit()
    {
        return this.OMd || (this.OMd = new TDPlayerModel_1.TowerDefensePlayerModel), !0
    }
    static OnStart()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerEnableChange; this.xrh) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerFollowerEnableChange; this.xrh), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed; this.Kzm) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed; this.Kzm);
        this.Model.PendingRoleHandle = this.GetPlayerEntityHandle();
        this.Model.TowerDefenseWorldDone = !0;
        this.DoPossessRole(this.Model.PendingRoleHandle);
        var e = FollowUtils_1.FollowUtils.GetPlayerFollowShooter(ModelManager_1.ModelManager.CreatureModel.GetPlayerId());
        return e && this.CheckPlayerFollowerMatch(e) ? this.Xzm(e) : EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerPossessed; this.Xzm) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerFollowerPossessed; this.Xzm);
        this.TryInitKSCEnityt();
        this.ced(), !0
    }
    static SyncMainLocations(e)
    {
        this.Model.PossessedPlayerHandle?.SyncEntityLocation();
        this.Model.PossessedFollowerHandle?.SyncEntityLocation()
    }
    static OnClear()
    {
        return this.ded();
        this.ClearFollowerKSCData(), !(this.OMd = void 0)
    }
    static OnStop()
    {
        return this.ded(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerEnableChange; this.xrh) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerFollowerEnableChange; this.xrh), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed; this.Kzm) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed; this.Kzm), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerPossessed; this.Xzm) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerFollowerPossessed; this.Xzm);
        this.ClearFollowerKSCData();
        this.Model?.OnStop(), !0
    }
    static CheckPlayerFollowerMatch(e)
    {
        return void 0 !== e.Entity.GetComponent(0).TrapAuxiliaryConfigIds
    }
    static GetPlayerEntityHandle()
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        e = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(e)?.GetCurrentGroup()?.GetCurrentRole()?.CreatureDataId;
        return ModelManager_1.ModelManager.CreatureModel.GetEntity(e ?? 0)
    }
    static TryInitKSCEnityt()
    {
        var e;
        this.Model.TowerDefenseWorldDone && void 0 !== this.Model.PendingFollowerCreatureId && void 0 !== this.Model.PendingFollowers ? this.Model.HasInitKSCEntity ? KscLog_1.KscLog.Debug("Common", 86, KscEnv_1.KscEnv.KscWorld, "塔防尝试绑定辅助机KSC数据重复") : (this.Model.HasInitKSCEntity = !0; this.Model.PossessedFollowerHandle = new KscEntityHandle_1.KscEntityHandle(void 0; this.Model.PendingFollowerCreatureId); this.M9u(this.Model.PendingFollowers), void 0 === this.Model.CurrentFollowerProxyId ? (e = this.nWu())?.ProxyId && this.SetFollowerProxy(e.ProxyId) : this.SetFollowerProxy(this.Model.CurrentFollowerProxyId); this.EnablePlayerFollower(this.Model.CurrentFollowerEnable); this.DoPlayerFollowerEnableChange(this.Model.CurrentFollowerEnable), KscLog_1.KscLog.Debug("Common", 86, KscEnv_1.KscEnv.KscWorld, "塔防尝试绑定辅助机KSC数据成功")) : KscLog_1.KscLog.Debug("Common", 86, KscEnv_1.KscEnv.KscWorld, "塔防尝试绑定辅助机KSC数据失败,等待世界加载或者实体加载")
    }
    static qMd(e)
    {
        void 0 === this.Model.PendingFollowers && (this.Model.PendingFollowers = new Array);
        this.Model.PendingFollowers = e
    }
    static DoPossessRole(e)
    {
        KscEnv_1.KscEnv.KscWorld ? e?.Valid ? (KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防感知玩家角色", ["Spawned Player", e.Id]); this.E9u(e)) : KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防感知玩家角色,entity非法") : KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防感知玩家角色,世界非法")
    }
    static E9u(t)
    {
        var e;
        this.Model.PossessedPlayerHandle ? (e = this.Model.PossessedPlayerHandle.CreatureDataId; this.Model.PossessedPlayerHandle.CreatureDataId = t.CreatureDataId, TDInputController_1.TowerDefenseInputController.AddInputLayer(), KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防绑定玩家战斗实体刷新", ["old creature", e], ["new creature", t.CreatureDataId])) : (TDInputController_1.TowerDefenseInputController.AddInputLayer(), t.Entity ? (e = (t.Entity.GetComponent(3)?.Actor)?.D_GetTransform() ?? new UE.TransformDouble, ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AddEntityDt(t.CreatureDataId, TDPlayerModel_1.TowerDefensePlayerModel.PlayerEntityKey, void 0, e; e =>
        {
            this.Model.PossessedPlayerHandle = new KscEntityHandle_1.KscEntityHandle(e, t.CreatureDataId), KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防绑定玩家战斗实体", ["entity", t.Entity], ["creature", t.CreatureDataId])
        })) : KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防绑定玩家战斗实体失败"))
    }
    static GetPossessedPlayer()
    {
        return this.Model?.PossessedPlayerHandle
    }
    static GetPossessedPlayerEntity()
    {
        return this.Model?.PendingRoleHandle
    }
    static M9u(e)
    {
        void 0 === this.Model.PossessedFollowerProxies && (this.Model.PossessedFollowerProxies = new Map);
        this.Model.PossessedFollowerProxies.clear();
        for (const o of e)
        {
            var t = new TDFollowerProxy_1.TowerDefenseFollowerProxy(o);
            s = KscUtil_1.KscUtil.GetFollowerSkillIdsByProxy(o);
            i = KscUtil_1.KscUtil.GetFollowerPropertyIdByProxy(o);
            t.SkillIds = s;
            t.PropertyId = i;
            this.Model.PossessedFollowerProxies.set(o, t)
        }
    }
    static sWu(e)
    {
        return this.Model.PossessedFollowerProxies?.get(e)
    }
    static nWu()
    {
        var e = ((this.Model.PossessedFollowerProxies?.keys())?.next())?.value;
        if (void 0 !== e) return this.sWu(e)
    }
    static ced()
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e)?.GetComponent(229)?.AddTag(-1383501816)
    }
    static ded()
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e)?.GetComponent(229)?.RemoveTag(-1383501816)
    }
    static TogglePlayerFollower()
    {
        var e = this.IsPlayerFollowerEnabled();
        this.EnablePlayerFollower(!e)
    }
    static EnablePlayerFollower(e)
    {
        this.Model.CurrentFollowerEnable = e, FollowUtils_1.FollowUtils.SetPlayerFollowShooterEnable(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), e), e || (this.RemoveChargeEffect(); this.SetFollowerSKillAutoCast(!1, !0))
    }
    static DoPlayerFollowerEnableChange(t)
    {
        if (t && !1 === this.Model.PossessedFollowerHandle?.Valid && !this.Model.IsInFollowerInit)
        {
            var e = this.Model.PossessedFollowerHandle.CreatureDataId;
            const r = ModelManager_1.ModelManager.CreatureModel.GetEntity(e ?? 0)?.Entity;
            if (r)
            {
                KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防跟随物更新", ["entity", r]);
                var s = (r.GetComponent(3)?.Actor)?.D_GetTransform() ?? new UE.TransformDouble;
                i = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.EntityDataDt.get(TDPlayerModel_1.TowerDefensePlayerModel.FollowerEntityKey)?.[1];
                const l = r.GetComponent(0).ComponentDataMap.get("sEu")?.sEu;
                i && (this.Model.IsInFollowerInit = !0, ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity(
                {
                    CreatureId: e,
                    SimpleCombatId: TDPlayerModel_1.TowerDefensePlayerModel.FollowerEntityKey,
                    AssetPath: i,
                    PropertyId: 0,
                    Transform: s,
                    Buffs: l?.JHu,
                    FinishCallback: e =>
                    {
                        KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防跟随物绑定", ["entity", r], ["buff", l?.JHu], ["kscHandle";
this.Model.PossessedFollowerHandle], ["kscEntity", e]);
                        this.Model.PossessedFollowerHandle?.SetKscEntity(e);
                        this.k6d();
                        this.Upd();
                        this.ListenFollowerCDAttribute();
                        this.Model.IsInFollowerInit = !1
                    }
                }))
            }
            else KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防跟随物更新可用性;
                绑定实体不存在 ",["
                creatureId ",e])}else{KscLog_1.KscLog.Info("
                Common ",85,KscEnv_1.KscEnv.KscWorld,"
                塔防跟随物更新可用性 ",["
                isEnable ",t],["
                kscValid ";
                this.Model.PossessedFollowerHandle?.Valid]);
        i = this.Model.PossessedFollowerKscEntity;
        if (i)
        {
            i.SetActorHiddenInGame(!t);
            var s = (0, puerts_1.$ref)(void 0);
            o = (i.GetAttachedActors(s, !0), (0, puerts_1.$unref)(s));
            for (let e = 0; e < o.Num();
                ++e) o.Get(e).SetActorHiddenInGame(!t)
        }
    }
}
static k6d()
{
    var e = this.Model.PossessedFollowerKscEntity;
    t = this.I9u(e);
    if (t)
    {
        var s;
        e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetAllSkillDataDt();
        void 0 === this.Model.AllSkillId2SkillData ? this.Model.AllSkillId2SkillData = new Map : this.Model.AllSkillId2SkillData.clear();
        for ([, s] of e)
        {
            var i = s[0];
            o = s[1];
            r = i.Id;
            l = i.SkillId;
            n = i.OperateType;
            0 < l ? (KscLog_1.KscLog.Debug("Skill", 85, KscEnv_1.KscEnv.KscWorld, "跟随物技能初始化MontageSkill", ["rid", r], ["operateType", n], ["SkillId", l]); l = {
                SkillType: 1,
                SkillId: l,
                Time: i.PressTime,
                ChargeCueId: i.ChargeCueId,
                ChargeFullCueId: i.ChargeFullCueId,
                PsFeedback: i.PsFeedbackId,
                OperateType: i.OperateType
            }; this.Model.AllSkillId2SkillData.set(r, l)) : (l = KscUtil_1.KscUtil.AssetPath2Name(o)) ? void 0 === (o = t.get(l)) ? KscLog_1.KscLog.Info("Skill", 85, KscEnv_1.KscEnv.KscWorld, "跟随物技能初始化忽略,索引异常", ["rowId", r], ["name", l]) : (KscLog_1.KscLog.Debug("Skill", 85, KscEnv_1.KscEnv.KscWorld, "跟随物技能初始化", ["rid", r], ["name", l], ["index", o], ["operateType", n]); l = {
                SkillType: 0,
                SkillId: o,
                Time: i.PressTime,
                ChargeCueId: i.ChargeCueId,
                ChargeFullCueId: i.ChargeFullCueId,
                PsFeedback: i.PsFeedbackId,
                OperateType: i.OperateType
            }; this.Model.AllSkillId2SkillData.set(r, l)) : KscLog_1.KscLog.Info("Skill", 85, KscEnv_1.KscEnv.KscWorld, "跟随物技能初始化忽略,名称异常", ["rowId", r])
        }
    }
    else KscLog_1.KscLog.Warn("Skill", 85, KscEnv_1.KscEnv.KscWorld, "辅助机技能索引异常")
}
static SetFollowerProxy(e)
{
    var t;
    this.Model.CurrentFollowerProxyId = e;
    this.Model.PossessedFollowerProxies ? this.Model.PossessedFollowerProxies.size <= 0 ? KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机切换索引异常,没有捕获数据", ["id", e]) : (t = this.Model.PossessedFollowerProxies.get(e)) ? (KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机切换索引", ["proxy id", e], ["proxy", t]); this.Upd(); t = this.GetFollowerSkillRemainCD(e), KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "TZQ Debug", ["cd", t])) : KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机切换索引异常,找不到id", ["id", e]) : KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机数据未初始化完成,等待初始化完成", ["id", e])
}
static GetFollowerProxyId()
{
    return this.Model?.CurrentFollowerProxyId
}
static Upd()
{
    this.UnBindFollowerOperateSkills();
    var e = this.Model.PossessedFollowerKscEntity;
    this.BindFollowerOperateSkills(e; this.Model.CurrentFollowerProxyId);
    this.GMd(e; this.Model.CurrentFollowerProxyId);
    this.SetListenSkillCD(e; this.Model.CurrentFollowerProxyId);
    this.Bpd();
    this.RemoveChargeEffect();
    this.RefreshFollowerCue();
    this.SetFollowerState(0);
    this.ClearFollowerCdCue();
    this.RefreshFolloerCdCue();
    this.Model.IsInCharge = !1
}
static IsPlayerFollowerEnabled()
{
    return this.Model.PossessedFollowerEnabled
}
static DoPlayerFollowerCreate(e)
{
    var t;
    e && void 0 !== e.CreatureDataId ? void 0 === (t = e.Entity.GetComponent(0).TrapAuxiliaryConfigIds) ? KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机监听创建不匹配", ["entity", e.Entity], ["creatureId", e.CreatureDataId]) : (KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "检测到塔防辅助机实体加入", ["entity", e.Entity], ["configs", t]); this.Model.PendingFollowerCreatureId = e.CreatureDataId; this.qMd(t); this.TryInitKSCEnityt()) : KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防跟随物记录Id失败")
}
static DoPlayerFollowerDestroy()
{
    var e = this.Model.PossessedFollowerHandle?.CreatureDataId;
    KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防跟随物移除战斗实体", ["creatureId", e], ["kscEntity";
this.Model.PossessedFollowerHandle?.KscEntity]), e && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.RemoveEntity(e, EKSC_REMOVE_REASON_FOLLOWER);
    this.Model.PossessedFollowerHandle = void 0;
    this.UnBindFollowerOperateSkills()
}
static D_Fire(e, t)
{
    this.Model.PossessedFollowerKscEntity?.D_Fire(e, t)
}
static BeginSkillFollower(e)
{
    0 === e.SkillType ? this.BeginKSCSkillFollower(e) : this.BeginMontageSkillFollower(e)
}
static BeginKSCSkillFollower(e)
{
    var t = this.Model.PossessedFollowerActor;
    t && (t = t.D_GetTransform(); this.D_Fire(t, e.SkillId))
}
static bRd(e, t)
{
    var s;
    this.Model.CurrentFollowerProxyId && (s = this.GetFollowListenSkillData(this.Model.CurrentFollowerProxyId)) && s === e && (s = t?.GetGroupSkillCdInfo(e.SkillId)?.CurMaxCd) && 0 < s && this.OnFollowerEnterSkillCd(0, s)
}
static BeginMontageSkillFollower(t)
{
    var e = t.SkillId;
    s = this.Model.PossessedFollowerEntity?.GetComponent(45);
    const i = this.Model.PossessedFollowerEntity?.GetComponent(232);
    s && i && !i.IsSkillInCd(e) && s.Active ? s.BeginSkillAsync(e,
    {
        Reason: "TDPlayerController.BeginSkillFollower"
    }).then(e =>
    {
        e && this.bRd(t, i)
    }).catch(e =>
    {
        KscLog_1.KscLog.Warn("Load", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:播放技能异常", ["error", e])
    }) : KscLog_1.KscLog.Debug("Common", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:释放技能return", ["Active", s?.Active])
}
static GetFollowerSkillByOperateType(e, t)
{
    if (this.Model.BindFollowerSkills && 0 !== this.Model.BindFollowerSkills.size)
    {
        e = this.Model.BindFollowerSkills.get(e);
        if (void 0 !== e)
            for (const s of e)
                if (t >= s.Time) return s
    }
}
static RRd()
{
    var e = this.Model.BindFollowerSkills?.get(3);
    if (e)
        for (const t of e) 1 === t.SkillType && this.BeginMontageSkillFollower(t)
}
static SetFollowerSKillAutoCast(t, s)
{
    if (this.Model.IsInAutoCast !== t || s)
    {
        this.Model.IsInAutoCast = t, KscLog_1.KscLog.Debug("Input", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:自动射击", ["bEnable", t]);
        let e = !1;
        var i = this.Model.BindFollowerSkills?.get(3);
        if (i)
        {
            var o = this.Model.PossessedFollowerKscEntity;
            r = this.Model.PossessedFollowerEntity;
            if (o && r)
            {
                for (const l of i) 1 === l.SkillType ? (t && this.BeginMontageSkillFollower(l); e = !0) : o.SetSkillAutoCast(l.SkillId, t ? 1 : 2);
                (e || s) && (t ? (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharSkillCountChanged; this.OnCharSkillCountChanged) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharSkillCountChanged; this.OnCharSkillCountChanged), EventSystem_1.EventSystem.HasWithTarget(r, EventDefine_1.EEventName.OnSkillEnd; this.OnFollowerMontageSkillEnd) || EventSystem_1.EventSystem.AddWithTarget(r, EventDefine_1.EEventName.OnSkillEnd; this.OnFollowerMontageSkillEnd)) : (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharSkillCountChanged; this.OnCharSkillCountChanged) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharSkillCountChanged; this.OnCharSkillCountChanged), EventSystem_1.EventSystem.HasWithTarget(r, EventDefine_1.EEventName.OnSkillEnd; this.OnFollowerMontageSkillEnd) && EventSystem_1.EventSystem.RemoveWithTarget(r, EventDefine_1.EEventName.OnSkillEnd; this.OnFollowerMontageSkillEnd)))
            }
            else KscLog_1.KscLog.Warn("Input", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:自动射击更改失败")
        }
    }
}
static SetFollowerState(e)
{
    this.Model.FollowerState !== (this.Model.FollowerState = e) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshTrapDefensePsFeedback)
}
static ClearFollowerCdCue()
{
    if (this.Model.FollowerCdCueHandle)
    {
        var e = this.Model.PossessedFollowerEntity?.GetComponent(23);
        for (const t of this.Model.FollowerCdCueHandle) e?.RemoveCueByHandle(t);
        this.Model.FollowerCdCueHandle.length = 0
    }
}
static RemoveFollowerCue()
{
    if (this.Model.FollowCueHandle)
    {
        var e = this.Model.PossessedFollowerEntity?.GetComponent(23);
        for (const t of this.Model.FollowCueHandle) e?.RemoveCueByHandle(t);
        this.Model.FollowCueHandle.length = 0
    }
}
static RefreshFollowerCue()
{
    if (this.RemoveFollowerCue(); this.Model.CurrentFollowerProxyId)
    {
        var e = KscUtil_1.KscUtil.GetFollowerCueIds(this.Model.CurrentFollowerProxyId);
        if (KscLog_1.KscLog.Debug("Common", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:播放特效", ["cueIds", e]), e && !(e.length <= 0))
        {
            var t = this.Model.PossessedFollowerEntity?.GetComponent(23);
            if (t)
            {
                void 0 === this.Model.FollowCueHandle && (this.Model.FollowCueHandle = []);
                for (const i of e)
                {
                    var s = t.AddCue(i);
                    this.Model.FollowCueHandle?.push(s)
                }
            }
        }
    }
}
static SetPsFeedbackId(e)
{
    var t = this.Model.PsFeedbackId;
    this.Model.PsFeedbackId = e, KscLog_1.KscLog.Debug("Skill", 86, KscEnv_1.KscEnv.KscWorld, "SetPsFeedbackId", ["PsFeedbackId", e]), t !== e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshTrapDefensePsFeedback)
}
static RemoveChargeEffect()
{
    0 < this.Model.ChargeCueHandle && ((this.Model.PossessedFollowerEntity?.GetComponent(23))?.RemoveCueByHandle(this.Model.ChargeCueHandle); this.Model.ChargeCueHandle = 0);
    this.Model.LastSkillChargeFull = !1;
    this.Model.ChargeSkill = void 0;
    this.SetPsFeedbackId(void 0);
    this.Model.PsFeedbackId = void 0
}
static TryPlayCharageEffect(i, o)
{
    if (2 !== i) this.RemoveChargeEffect();
    else
    {
        var r = this.Model.BindFollowerSkills?.get(1);
        if (void 0 !== r && 0 !== r.length)
        {
            let e = !1;
            t = void 0;
            s = -1;
            if (o > r[0].Time) e = !0;
            t = r[0];
            s = 0;
            else
                for (let e = r.length - 1; 0 <= e; e--)
                    if (o <= r[e].Time)
                    {
                        t = r[e];
                        s = e;
                        break
                    } var i = this.Model;
            l = i.PossessedFollowerEntity?.GetComponent(23);
            void 0 !== l && (e && !i.LastSkillChargeFull && (i.LastSkillChargeFull = !0, 0 < t.ChargeFullCueId && l.AddCue(t.ChargeFullCueId,
            {
                Instant: !0
            }); this.SetPsFeedbackId(t.PsFeedback)), i.ChargeSkill !== t) && (i.ChargeSkill && 0 < i.ChargeSkill.ChargeFullCueId && l.AddCue(i.ChargeSkill.ChargeFullCueId,
            {
                Instant: !0
            }), 0 < i.ChargeCueHandle && (l.RemoveCueByHandle(i.ChargeCueHandle); i.ChargeCueHandle = 0), t?.ChargeCueId && 0 < t.ChargeCueId && (i.ChargeCueHandle = l.AddCue(t.ChargeCueId)); this.SetPsFeedbackId(r[s + 1]?.PsFeedback); i.ChargeSkill = t)
        }
    }
}
static I9u(e)
{
    if (e)
    {
        var t = e.GetSkillComp()?.Skills_;
        s = t?.Num();
        if (s)
        {
            var i = new Map;
            for (let e = 0; e < s;
                ++e)
            {
                var o = t.Get(e)?.DaSkill_;
                void 0 === o ? KscLog_1.KscLog.Info("Skill", 85, KscEnv_1.KscEnv.KscWorld, "获取跟随物<技能名,索引>忽略", ["index", e]) : (o = o.GetName(), KscLog_1.KscLog.Debug("Skill", 85, KscEnv_1.KscEnv.KscWorld, "获取跟随物<技能名,索引>", ["path", o], ["index", e]), i.set(o, e))
            }
            return i
        }
        KscLog_1.KscLog.Warn("Skill", 85, KscEnv_1.KscEnv.KscWorld, "获取跟随物<技能名,索引>异常,实体没有技能")
    }
    else KscLog_1.KscLog.Warn("Skill", 85, KscEnv_1.KscEnv.KscWorld, "获取跟随物<技能名,索引>异常,错误的逻辑实体")
}
static O6d(e)
{
    if (this.Model.PossessedFollowerProxies && !(this.Model.PossessedFollowerProxies.size <= 0)) return this.sWu(e)?.SkillIds
}
static BindFollowerOperateSkills(e, t)
{
    if (e)
        if (void 0 === t) KscLog_1.KscLog.Warn("Skill", 85, KscEnv_1.KscEnv.KscWorld, "跟随物输入非法的proxy id", ["kscEntity", e]);
        else
        {
            t = this.O6d(t);
            if (t)
            {
                void 0 === this.Model.BindFollowerSkills && (this.Model.BindFollowerSkills = new Map), void 0 === this.Model.SkillId2SkillData && (this.Model.SkillId2SkillData = new Map);
                for (const r of t)
                {
                    var s = this.Model.AllSkillId2SkillData?.get(r);
                    if (s)
                    {
                        var i = s.OperateType;
                        let e = this.Model.BindFollowerSkills.get(i);
                        void 0 === e && (e = []; this.Model.BindFollowerSkills.set(i, e)), KscLog_1.KscLog.Info("Skill", 85, KscEnv_1.KscEnv.KscWorld, "跟随物技能操作绑定", ["skillId", r], ["skillData", s]), e.push(s);
                        this.Model.SkillId2SkillData.set(r, s)
                    }
                    else KscLog_1.KscLog.Info("Skill", 86, KscEnv_1.KscEnv.KscWorld, "辅助机技能操作绑定失败", ["skillId", r])
                }
                for (var [, o] of this.Model.BindFollowerSkills) o.sort((e, t) => t.Time - e.Time)
            }
            else KscLog_1.KscLog.Warn("Skill", 85, KscEnv_1.KscEnv.KscWorld, "跟随物Proxy没有技能", ["kscEntity", e])
        }
    else KscLog_1.KscLog.Warn("Skill", 85, KscEnv_1.KscEnv.KscWorld, "跟随物锚定战斗实体非法")
}
static UnBindFollowerOperateSkills()
{
    KscLog_1.KscLog.Debug("Skill", 85, KscEnv_1.KscEnv.KscWorld, "跟随物技能操作清空");
    this.SetFollowerSKillAutoCast(!1, !0);
    this.Model.BindFollowerSkills?.clear();
    this.Model.SkillId2SkillData?.clear()
}
static ClearFollowerKSCData()
{
    this.RemoveChargeEffect();
    this.RemoveFollowerCue();
    this.ClearFollowerCdCue(), KscLog_1.KscLog.Debug("Skill", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:清理数据");
    var e = this.Model.PossessedFollowerKscEntity;
    e && (e.OnSkillCD?.Unbind(), e.OnSkillReady?.Unbind(); e = e.GetSkillComp()?.AttrSet_) && (this.DelegateSkillCoolDown && (e.RemoveAttrListen(117; this.DelegateSkillCoolDown); this.DelegateSkillCoolDown = void 0); this.DelegateSkillCoolDownChange) && (e.RemoveAttrListen(118; this.DelegateSkillCoolDownChange); this.DelegateSkillCoolDownChange = void 0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharSkillCountChanged; this.RefreshFolloerCdCue) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharSkillCountChanged; this.RefreshFolloerCdCue), (0, puerts_1.releaseManualReleaseDelegate)(TowerDefensePlayerController.kpd), (0, puerts_1.releaseManualReleaseDelegate)(TowerDefensePlayerController.Opd)
}
static ListenFollowerCDAttribute()
{
    var e = this.Model.PossessedFollowerKscEntity?.GetSkillComp()?.AttrSet_;
    e ? (this.DelegateSkillCoolDown = (0, puerts_1.toManualReleaseDelegate)(TowerDefensePlayerController.kpd), e.AssignAttrListen(117; this.DelegateSkillCoolDown); this.DelegateSkillCoolDownChange = (0, puerts_1.toManualReleaseDelegate)(TowerDefensePlayerController.Opd), e.AssignAttrListen(118; this.DelegateSkillCoolDownChange)) : KscLog_1.KscLog.Warn("Skill", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:监听CD属性异常")
}
static Bpd()
{
    var e = this.Model.PossessedFollowerKscEntity?.GetSkillComp();
    if (e)
    {
        var t = e.GetSkillCollDown();
        s = this.Model.PossessedFollowerEntity?.GetComponent(232);
        if (s)
        {
            e = this.Model.SkillId2SkillData;
            if (e)
            {
                KscLog_1.KscLog.Debug("Skill", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:更新蒙太奇技能CD", ["SkillCoolDown", t]);
                for (var [, i] of e) 1 === i.SkillType && s.ModifyCdInfo(i.SkillId, t)
            }
        }
    }
}
static GetFollowListenSkillData(e)
{
    var t = KscUtil_1.KscUtil.GetFollowerCdSkillByProxy(e);
    if (1 === t)
    {
        t = this.O6d(e);
        if (t && 1 === t.length) return this.Model.AllSkillId2SkillData?.get(t[0])
    }
}
static GetSkillDataByRowId(e)
{
    return this.Model.SkillId2SkillData?.get(e)
}
static SetListenSkillCD(e, t)
{
    var s;
    void 0 !== t && e ? (e.OnSkillCD?.Unbind(), e.OnSkillReady?.Unbind(), (s = this.GetFollowListenSkillData(t)) ? 0 === s.SkillType ? (KscLog_1.KscLog.Info("Skill", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机监听KSC技能CD", ["KSCSkillId", s.SkillId]); e.ListenCDSkillIndex = s.SkillId, e.OnSkillCD?.Bind(this.OnFollowerEnterSkillCd); e.ListenSkillReadyIndex = s.SkillId, e.OnSkillReady?.Bind(this.RefreshFolloerCdCue)) : EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharSkillCountChanged; this.RefreshFolloerCdCue) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharSkillCountChanged; this.RefreshFolloerCdCue) : EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharSkillCountChanged; this.RefreshFolloerCdCue) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharSkillCountChanged; this.RefreshFolloerCdCue)) : KscLog_1.KscLog.Warn("Skill", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机输入非法的proxy id", ["proxyId", t])
}
static GetFollowerSkillRemainCD(e)
{
    return this.Mad(e, !0)
}
static GetFollowerSkillCD(e)
{
    return this.Mad(e, !1)
}
static Mad(e, t)
{
    var s, i;
    o = this.GetFollowListenSkillData(e);
    return o ? (i = this.Model.PossessedFollowerKscEntity) ? 1 === o.SkillType ? void 0 === (s = (this.Model.PossessedFollowerEntity?.GetComponent(232))?.GetGroupSkillCdInfo(o.SkillId)) ? 0 : t ? s.CurRemainingCd : s.CurMaxCd : (i = (s = i.GetSkillComp()?.Skills_)?.Num(); o = o.SkillId, !i || i <= o ? (KscLog_1.KscLog.Warn("Skill", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机CDSkill不合法", ["proxyId", e]), 0) : (i = s.Get(o)) && i.IsValid() ? t ? i.GetSkillCoolDownRemain() : i.GetSkillCoolDownMax() : (KscLog_1.KscLog.Warn("Skill", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机技能不合法", ["proxyId", e]), 0)) : (KscLog_1.KscLog.Warn("Skill", 86, KscEnv_1.KscEnv.KscWorld, "塔防监听辅助机实体不存在", ["proxyId", e]), 0) : (KscLog_1.KscLog.Warn("Skill", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机没有CD技能", ["proxyId", e]), 0)
}
static GMd(e, t)
{
    var s;
    e ? void 0 === t ? KscLog_1.KscLog.Warn("Attr", 85, KscEnv_1.KscEnv.KscWorld, "跟随物输入非法的proxy id", ["kscEntity", e]) : (s = this.Model.PossessedFollowerProxies?.get(t)) ? void 0 === (s = s.PropertyId) ? KscLog_1.KscLog.Warn("Attr", 85, KscEnv_1.KscEnv.KscWorld, "跟随物proxy的属性数据异常", ["kscEntity", e], ["proxy id", t]) : ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController?.SetAttrs(e, s) : KscLog_1.KscLog.Warn("Attr", 85, KscEnv_1.KscEnv.KscWorld, "跟随物输入非法的proxy", ["kscEntity", e], ["proxy id", t]) : KscLog_1.KscLog.Warn("Attr", 85, KscEnv_1.KscEnv.KscWorld, "跟随物锚定战斗实体非法")
}
static aWu(e, t)
{
    var s;
    this.IsPlayerFollowerEnabled() ? 0 !== e && !this.Model.IsInCharge || (0 === e ? this.Model.IsInCharge = !0 : 1 === e && (this.Model.IsInCharge = !1); this.TryPlayCharageEffect(e, t); 0 === e && this.SetFollowerSKillAutoCast(!this.Model.IsInAutoCast, !1); s = this.GetFollowerSkillByOperateType(e, t), KscLog_1.KscLog.Debug("Input", 85, KscEnv_1.KscEnv.KscWorld, "塔防Commit:射击转发", ["op type", e], ["time", t], ["SkillData", s]), void 0 === s) || TowerDefensePlayerController.BeginSkillFollower(s) : (0 === e && !Info_1.Info.IsInTouch() || 1 === e && Info_1.Info.IsInTouch()) && (KscLog_1.KscLog.Info("Input", 85, KscEnv_1.KscEnv.KscWorld, "塔防输入层请求陷阱"), TowerDefenseEventController_1.TowerDefenseEventController.OccupyTrap())
}
static fid()
{
    var e, t;
    ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen(!1) && ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelDataHasShop() && (e = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetExploreSkillId()) && (e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetTrapDefenseItemByExploreToolId(e)) && (t = ModelManager_1.ModelManager.TrapDefenseModel?.BattleInventoryData.GetItemData(e.Id)) && !(t.InventoryCount <= 0) && ControllerHolder_1.ControllerHolder.TrapDefenseController.RequestTrapDefenseUseItem(e.Id)
}
static HandleUseItem()
{
    this.fid()
}
static HandleTowerDefenseCommitFast()
{
    this.aWu(0, 0)
}
static HandleTowerDefenseCommit(e, t)
{
    this.aWu(e, t)
}
static HandleTowerFollowerSelect(e)
{
    TowerDefenseEventController_1.TowerDefenseEventController.CancelCurrentPreviewTrap();
    this.SetFollowerProxy(e);
    this.EnablePlayerFollower(!0)
}
static PlayerDoSkill(e)
{
    var t = this.Model?.PendingRoleHandle?.Entity;
    t && this.DoSkill(t, e)
}
static DoSkill(e, t)
{
    var s;
    i = e.GetComponent(0)?.GetCreatureDataId();
    i ? (i = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.GetKscEntityHandle(i)) && i.Valid ? (i = i.KscEntity) && (i instanceof UE.KSC_Entity_AssistMachine ? (s = (e?.GetComponent(3))?.Actor) && (KscLog_1.KscLog.Debug("Input", 86, KscEnv_1.KscEnv.KscWorld, "塔防触发技能", ["entityId", e.Id], ["skillId", t]); e = s.D_GetTransform(), i.D_Fire(e, t)) : i.TryActiveSKill(t)) : KscLog_1.KscLog.Warn("Input", 86, KscEnv_1.KscEnv.KscWorld, "塔防触发技能失败:无绑定的kscEntity") : KscLog_1.KscLog.Warn("Input", 86, KscEnv_1.KscEnv.KscWorld, "塔防触发技能失败:无creatureId")
}
}
exports.TowerDefensePlayerController = TowerDefensePlayerController, (_a = TowerDefensePlayerController).OMd = void 0;
TowerDefensePlayerController.DelegateSkillCoolDown = void 0;
TowerDefensePlayerController.DelegateSkillCoolDownChange = void 0;
TowerDefensePlayerController.xrh = e =>
{
    KscEnv_1.KscEnv.KscWorld && _a.DoPlayerFollowerEnableChange(e)
};
TowerDefensePlayerController.Xzm = e =>
{
    _a.DoPlayerFollowerCreate(e)
};
TowerDefensePlayerController.Kzm = () =>
{
    _a.DoPlayerFollowerDestroy()
};
TowerDefensePlayerController.OnCharSkillCountChanged = e =>
{
    _a.RRd()
};
TowerDefensePlayerController.OnFollowerMontageSkillEnd = (e, t) =>
{
    _a.RRd()
};
TowerDefensePlayerController.RefreshFolloerCdCue = () =>
{
    var t = _a.Model.CurrentFollowerProxyId;
    if (t)
    {
        let e = 0;
        if ((e = 0 < _a.GetFollowerSkillRemainCD(t) ? 1 : 2) !== _a.Model.FollowerState)
        {
            _a.ClearFollowerCdCue();
            _a.SetFollowerState(e);
            var s = _a.Model.PossessedFollowerEntity?.GetComponent(23);
            t = KscUtil_1.KscUtil.GetFollowerCdCueIds(t, e);
            if (void 0 !== t && s)
            {
                void 0 === _a.Model.FollowerCdCueHandle && (_a.Model.FollowerCdCueHandle = []);
                for (const o of t)
                {
                    var i = s.AddCue(o);
                    _a.Model.FollowerCdCueHandle.push(i)
                }
            }
        }
    }
};
TowerDefensePlayerController.kpd = (e, t) =>
{
    KscLog_1.KscLog.Debug("Skill", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:OnFollowerCDChange"), _a.Bpd()
};
TowerDefensePlayerController.Opd = (e, t) =>
{
    KscLog_1.KscLog.Debug("Skill", 86, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:OnFollowerCDChange"), _a.Bpd()
};
TowerDefensePlayerController.OnFollowerEnterSkillCd = (e, t) =>
{
    KscLog_1.KscLog.Debug("Skill", 86, KscEnv_1.KscEnv.KscWorld, "塔防OnFollowerEnterSkillCd", ["cd", t]), _a.Model.CurrentFollowerProxyId && (_a.RefreshFolloerCdCue(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapFollowerSkillCd, _a.Model.CurrentFollowerProxyId, t))
};
//# sourceMappingURL=TDPlayerController.js.map
