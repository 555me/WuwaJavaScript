"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TowerDefensePlayerController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    TowerDefenseEventController_1 = require("../../../Module/TowerDefenseEvent/TowerDefenseEventController"),
    FollowFunctionLibrary_1 = require("../../../NewWorld/Character/Common/Component/Abilities/Follow/FollowFunctionLibrary"),
    KscEntityHandle_1 = require("../../KscEntityHandle"),
    KscEnv_1 = require("../../KscEnv"),
    KscLog_1 = require("../../KscLog"),
    KscUtil_1 = require("../../KscUtil"),
    TDInputController_1 = require("../TDInput/TDInputController"),
    TDFollowerProxy_1 = require("./TDFollowerProxy"),
    TDPlayerModel_1 = require("./TDPlayerModel"),
    EKSC_REMOVE_REASON_FOLLOWER = new UE.FName("Follower");
class TowerDefensePlayerController {
    static get Model() {
        return this.OMd
    }
    static OnInit() {
        return this.OMd || (this.OMd = new TDPlayerModel_1.TowerDefensePlayerModel), !0
    }
    static OnStart() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed, this.vQm) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed, this.vQm), this.Model.PendingRoleHandle = this.GetPlayerEntityHandle(), this.Model.TowerDefenseWorldDone = !0, this.DoPossessRole(this.Model.PendingRoleHandle);
        var t = FollowFunctionLibrary_1.FollowFunctionLibrary.GetPlayerFollowShooter(ModelManager_1.ModelManager.CreatureModel.GetPlayerId());
        return t && this.CheckPlayerFollowerMatch(t) ? this.yQm(t) : EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerPossessed, this.yQm) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerFollowerPossessed, this.yQm), this.TryInitKSCEnityt(), this.ced(), !0
    }
    static SyncMainLocations(t) {
        this.Model.PossessedPlayerHandle?.SyncEntityLocation(), this.Model.PossessedFollowerHandle?.SyncEntityLocation()
    }
    static OnClear() {
        return this.ded(), this.ClearFollowerKSCData(), !(this.OMd = void 0)
    }
    static OnStop() {
        return this.ded(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed, this.vQm) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed, this.vQm), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerPossessed, this.yQm) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerFollowerPossessed, this.yQm), this.ClearFollowerKSCData(), this.Model?.OnStop(), !0
    }
    static CheckPlayerFollowerMatch(t) {
        return void 0 !== t.Entity.GetComponent(0).TrapAuxiliaryConfigIds
    }
    static GetPlayerEntityHandle() {
        var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
            t = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(t)?.GetCurrentGroup()?.GetCurrentRole()?.CreatureDataId;
        return ModelManager_1.ModelManager.CreatureModel.GetEntity(t ?? 0)
    }
    static TryInitKSCEnityt() {
        var t;
        this.Model.TowerDefenseWorldDone && void 0 !== this.Model.PendingFollowerCreatureId && void 0 !== this.Model.PendingFollowers && !this.Model.HasInitKSCEntity && (this.Model.HasInitKSCEntity = !0, this.Model.PossessedFollowerHandle = new KscEntityHandle_1.KscEntityHandle(void 0, this.Model.PendingFollowerCreatureId), this.M9u(this.Model.PendingFollowers), void 0 === this.Model.CurrentFollowerProxyId ? (t = this.nWu())?.ProxyId && this.SetFollowerProxy(t.ProxyId) : this.SetFollowerProxy(this.Model.CurrentFollowerProxyId), this.EnablePlayerFollower(this.Model.CurrentFollowerEnable), this.DoPlayerFollowerEnableChange(this.Model.CurrentFollowerEnable))
    }
    static qMd(t) {
        void 0 === this.Model.PendingFollowers && (this.Model.PendingFollowers = new Array), this.Model.PendingFollowers = t
    }
    static DoPossessRole(t) {
        KscEnv_1.KscEnv.KscWorld ? t?.Valid ? (KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防感知玩家角色", ["Spawned Player", t.Id]), this.E9u(t)) : KscLog_1.KscLog.Warn("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防感知玩家角色,entity非法") : KscLog_1.KscLog.Warn("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防感知玩家角色,世界非法")
    }
    static E9u(e) {
        var t;
        this.Model.PossessedPlayerHandle ? (t = this.Model.PossessedPlayerHandle.CreatureDataId, this.Model.PossessedPlayerHandle.CreatureDataId = e.CreatureDataId, TDInputController_1.TowerDefenseInputController.AddInputLayer(), KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防绑定玩家战斗实体刷新", ["old creature", t], ["new creature", e.CreatureDataId])) : (TDInputController_1.TowerDefenseInputController.AddInputLayer(), e.Entity ? (t = (e.Entity.GetComponent(3)?.Actor)?.D_GetTransform() ?? new UE.TransformDouble, ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AddEntityDt(e.CreatureDataId, TDPlayerModel_1.TowerDefensePlayerModel.PlayerEntityKey, void 0, t, t => {
            this.Model.PossessedPlayerHandle = new KscEntityHandle_1.KscEntityHandle(t, e.CreatureDataId), KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防绑定玩家战斗实体", ["entity", e.Entity], ["creature", e.CreatureDataId])
        })) : KscLog_1.KscLog.Warn("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防绑定玩家战斗实体失败"))
    }
    static GetPossessedPlayer() {
        return this.Model?.PossessedPlayerHandle
    }
    static GetPossessedPlayerEntity() {
        return this.Model?.PendingRoleHandle
    }
    static M9u(t) {
        void 0 === this.Model.PossessedFollowerProxies && (this.Model.PossessedFollowerProxies = new Map), this.Model.PossessedFollowerProxies.clear();
        for (const o of t) {
            var e = new TDFollowerProxy_1.TowerDefenseFollowerProxy(o),
                i = KscUtil_1.KscUtil.GetFollowerSkillIdsByProxy(o),
                s = KscUtil_1.KscUtil.GetFollowerPropertyIdByProxy(o);
            e.SkillIds = i, e.PropertyId = s, this.Model.PossessedFollowerProxies.set(o, e)
        }
    }
    static sWu(t) {
        return this.Model.PossessedFollowerProxies?.get(t)
    }
    static nWu() {
        var t = ((this.Model.PossessedFollowerProxies?.keys())?.next())?.value;
        if (void 0 !== t) return this.sWu(t)
    }
    static ced() {
        var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)?.GetComponent(215)?.AddTag(-1383501816)
    }
    static ded() {
        var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)?.GetComponent(215)?.RemoveTag(-1383501816)
    }
    static TogglePlayerFollower() {
        var t = this.IsPlayerFollowerEnabled();
        this.EnablePlayerFollower(!t)
    }
    static EnablePlayerFollower(t) {
        this.Model.CurrentFollowerEnable = t, FollowFunctionLibrary_1.FollowFunctionLibrary.SetPlayerFollowShooterEnable(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), t), t || (this.RemoveChargeEffect(), this.SetFollowerSKillAutoCast(!1, !0))
    }
    static DoPlayerFollowerEnableChange(e) {
        if (e && !1 === this.Model.PossessedFollowerHandle?.Valid && !this.Model.IsInFollowerInit) {
            var t = this.Model.PossessedFollowerHandle.CreatureDataId;
            const r = ModelManager_1.ModelManager.CreatureModel.GetEntity(t ?? 0)?.Entity;
            if (r) {
                KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防跟随物更新", ["entity", r]);
                var i = (r.GetComponent(3)?.Actor)?.D_GetTransform() ?? new UE.TransformDouble,
                    s = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.EntityDataDt.get(TDPlayerModel_1.TowerDefensePlayerModel.FollowerEntityKey)?.[1];
                const n = r.GetComponent(0).ComponentDataMap.get("sEu")?.sEu;
                s && (this.Model.IsInFollowerInit = !0, ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity({
                    CreatureId: t,
                    SimpleCombatId: TDPlayerModel_1.TowerDefensePlayerModel.FollowerEntityKey,
                    AssetPath: s,
                    PropertyId: 0,
                    Transform: i,
                    Buffs: n?.JHu,
                    FinishCallback: t => {
                        KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防跟随物绑定", ["entity", r], ["buff", n?.JHu], ["kscHandle", this.Model.PossessedFollowerHandle], ["kscEntity", t]), this.Model.PossessedFollowerHandle?.SetKscEntity(t), this.k6d(), this.Upd(), this.ListenFollowerCDAttribute(), this.Model.IsInFollowerInit = !1
                    }
                }))
            } else KscLog_1.KscLog.Warn("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防跟随物更新可用性;绑定实体不存在", ["creatureId", t])
        } else {
            KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防跟随物更新可用性", ["isEnable", e], ["kscValid", this.Model.PossessedFollowerHandle?.Valid]);
            s = this.Model.PossessedFollowerKscEntity;
            if (s) {
                s.SetActorHiddenInGame(!e);
                var i = (0, puerts_1.$ref)(void 0),
                    o = (s.GetAttachedActors(i, !0), (0, puerts_1.$unref)(i));
                for (let t = 0; t < o.Num(); ++t) o.Get(t).SetActorHiddenInGame(!e)
            }
        }
    }
    static k6d() {
        var t = this.Model.PossessedFollowerKscEntity,
            e = this.I9u(t);
        if (e) {
            var i, t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetAllSkillDataDt();
            void 0 === this.Model.AllSkillId2SkillData ? this.Model.AllSkillId2SkillData = new Map : this.Model.AllSkillId2SkillData.clear();
            for ([, i] of t) {
                var s = i[0],
                    o = i[1],
                    r = s.Id,
                    n = s.SkillId;
                s.OperateType;
                0 < n ? (n = {
                    SkillType: 1,
                    SkillId: n,
                    Time: s.PressTime,
                    ChargeCueId: s.ChargeCueId,
                    ChargeFullCueId: s.ChargeFullCueId,
                    PsFeedback: s.PsFeedbackId,
                    OperateType: s.OperateType
                }, this.Model.AllSkillId2SkillData.set(r, n)) : (n = KscUtil_1.KscUtil.AssetPath2Name(o)) ? void 0 === (o = e.get(n)) ? KscLog_1.KscLog.Info("Skill", 84, KscEnv_1.KscEnv.KscWorld, "跟随物技能初始化忽略,索引异常", ["rowId", r], ["name", n]) : (n = {
                    SkillType: 0,
                    SkillId: o,
                    Time: s.PressTime,
                    ChargeCueId: s.ChargeCueId,
                    ChargeFullCueId: s.ChargeFullCueId,
                    PsFeedback: s.PsFeedbackId,
                    OperateType: s.OperateType
                }, this.Model.AllSkillId2SkillData.set(r, n)) : KscLog_1.KscLog.Info("Skill", 84, KscEnv_1.KscEnv.KscWorld, "跟随物技能初始化忽略,名称异常", ["rowId", r])
            }
        } else KscLog_1.KscLog.Warn("Skill", 84, KscEnv_1.KscEnv.KscWorld, "辅助机技能索引异常")
    }
    static SetFollowerProxy(t) {
        var e;
        this.Model.CurrentFollowerProxyId = t, this.Model.PossessedFollowerProxies ? this.Model.PossessedFollowerProxies.size <= 0 ? KscLog_1.KscLog.Warn("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防辅助机切换索引异常,没有捕获数据", ["id", t]) : (e = this.Model.PossessedFollowerProxies.get(t)) ? (KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防辅助机切换索引", ["proxy id", t], ["proxy", e]), this.Upd(), e = this.GetFollowerSkillRemainCD(t), KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "TZQ Debug", ["cd", e])) : KscLog_1.KscLog.Warn("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防辅助机切换索引异常,找不到id", ["id", t]) : KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防辅助机数据未初始化完成,等待初始化完成", ["id", t])
    }
    static GetFollowerProxyId() {
        return this.Model?.CurrentFollowerProxyId
    }
    static Upd() {
        this.UnBindFollowerOperateSkills();
        var t = this.Model.PossessedFollowerKscEntity;
        this.BindFollowerOperateSkills(t, this.Model.CurrentFollowerProxyId), this.GMd(t, this.Model.CurrentFollowerProxyId), this.SetListenSkillCD(t, this.Model.CurrentFollowerProxyId), this.Bpd(), this.RemoveChargeEffect(), this.RefreshFollowerCue(), this.SetFollowerState(0), this.ClearFollowerCdCue(), this.RefreshFolloerCdCue(), this.Model.IsInCharge = !1
    }
    static IsPlayerFollowerEnabled() {
        return this.Model.PossessedFollowerEnabled
    }
    static DoPlayerFollowerCreate(t) {
        var e;
        t && void 0 !== t.CreatureDataId ? void 0 === (e = t.Entity.GetComponent(0).TrapAuxiliaryConfigIds) ? KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防辅助机监听创建不匹配", ["entity", t.Entity], ["creatureId", t.CreatureDataId]) : (KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "检测到塔防辅助机实体加入", ["entity", t.Entity], ["configs", e]), this.Model.PendingFollowerCreatureId = t.CreatureDataId, this.qMd(e), this.TryInitKSCEnityt()) : KscLog_1.KscLog.Warn("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防跟随物记录Id失败")
    }
    static DoPlayerFollowerDestroy() {
        var t = this.Model.PossessedFollowerHandle?.CreatureDataId;
        KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "塔防跟随物移除战斗实体", ["creatureId", t], ["kscEntity", this.Model.PossessedFollowerHandle?.KscEntity]), t && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.RemoveEntity(t, EKSC_REMOVE_REASON_FOLLOWER), this.Model.PossessedFollowerHandle = void 0, this.UnBindFollowerOperateSkills()
    }
    static D_Fire(t, e) {
        this.Model.PossessedFollowerKscEntity?.D_Fire(t, e)
    }
    static BeginSkillFollower(t) {
        0 === t.SkillType ? this.BeginKSCSkillFollower(t) : this.BeginMontageSkillFollower(t)
    }
    static BeginKSCSkillFollower(t) {
        var e = this.Model.PossessedFollowerActor;
        e && (e = e.D_GetTransform(), this.D_Fire(e, t.SkillId))
    }
    static bRd(t, e) {
        var i;
        this.Model.CurrentFollowerProxyId && (i = this.GetFollowListenSkillData(this.Model.CurrentFollowerProxyId)) && i === t && (i = e?.GetGroupSkillCdInfo(t.SkillId)?.CurMaxCd) && 0 < i && this.OnFollowerEnterSkillCd(0, i)
    }
    static BeginMontageSkillFollower(e) {
        var t = e.SkillId,
            i = this.Model.PossessedFollowerEntity?.GetComponent(40);
        const s = this.Model.PossessedFollowerEntity?.GetComponent(218);
        i && s && !s.IsSkillInCd(t) && i.Active && i.BeginSkillAsync(t, {
            Reason: "TDPlayerController.BeginSkillFollower"
        }).then(t => {
            t && this.bRd(e, s)
        }).catch(t => {
            KscLog_1.KscLog.Warn("Load", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:播放技能异常", ["error", t])
        })
    }
    static GetFollowerSkillByOperateType(t, e) {
        if (this.Model.BindFollowerSkills && 0 !== this.Model.BindFollowerSkills.size) {
            t = this.Model.BindFollowerSkills.get(t);
            if (void 0 !== t)
                for (const i of t)
                    if (e >= i.Time) return i
        }
    }
    static RRd() {
        var t = this.Model.BindFollowerSkills?.get(3);
        if (t)
            for (const e of t) 1 === e.SkillType && this.BeginMontageSkillFollower(e)
    }
    static SetFollowerSKillAutoCast(e, i) {
        if (this.Model.IsInAutoCast !== e || i) {
            this.Model.IsInAutoCast = e;
            let t = !1;
            var s = this.Model.BindFollowerSkills?.get(3);
            if (s) {
                var o = this.Model.PossessedFollowerKscEntity,
                    r = this.Model.PossessedFollowerEntity;
                if (o && r) {
                    for (const n of s) 1 === n.SkillType ? (e && this.BeginMontageSkillFollower(n), t = !0) : o.SetSkillAutoCast(n.SkillId, e ? 1 : 2);
                    (t || i) && (e ? (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharSkillCountChanged, this.OnCharSkillCountChanged) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharSkillCountChanged, this.OnCharSkillCountChanged), EventSystem_1.EventSystem.HasWithTarget(r, EventDefine_1.EEventName.OnSkillEnd, this.OnFollowerMontageSkillEnd) || EventSystem_1.EventSystem.AddWithTarget(r, EventDefine_1.EEventName.OnSkillEnd, this.OnFollowerMontageSkillEnd)) : (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharSkillCountChanged, this.OnCharSkillCountChanged) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharSkillCountChanged, this.OnCharSkillCountChanged), EventSystem_1.EventSystem.HasWithTarget(r, EventDefine_1.EEventName.OnSkillEnd, this.OnFollowerMontageSkillEnd) && EventSystem_1.EventSystem.RemoveWithTarget(r, EventDefine_1.EEventName.OnSkillEnd, this.OnFollowerMontageSkillEnd)))
                } else KscLog_1.KscLog.Warn("Input", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:自动射击更改失败")
            }
        }
    }
    static SetFollowerState(t) {
        this.Model.FollowerState !== (this.Model.FollowerState = t) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshTrapDefensePsFeedback)
    }
    static ClearFollowerCdCue() {
        if (this.Model.FollowerCdCueHandle) {
            var t = this.Model.PossessedFollowerEntity?.GetComponent(21);
            for (const e of this.Model.FollowerCdCueHandle) t?.RemoveCueByHandle(e);
            this.Model.FollowerCdCueHandle.length = 0
        }
    }
    static RemoveFollowerCue() {
        if (this.Model.FollowCueHandle) {
            var t = this.Model.PossessedFollowerEntity?.GetComponent(21);
            for (const e of this.Model.FollowCueHandle) t?.RemoveCueByHandle(e);
            this.Model.FollowCueHandle.length = 0
        }
    }
    static RefreshFollowerCue() {
        if (this.RemoveFollowerCue(), this.Model.CurrentFollowerProxyId) {
            var t = KscUtil_1.KscUtil.GetFollowerCueIds(this.Model.CurrentFollowerProxyId);
            if (t && !(t.length <= 0)) {
                var e = this.Model.PossessedFollowerEntity?.GetComponent(21);
                if (e) {
                    void 0 === this.Model.FollowCueHandle && (this.Model.FollowCueHandle = []);
                    for (const s of t) {
                        var i = e.AddCue(s);
                        this.Model.FollowCueHandle?.push(i)
                    }
                }
            }
        }
    }
    static SetPsFeedbackId(t) {
        this.Model.PsFeedbackId !== (this.Model.PsFeedbackId = t) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshTrapDefensePsFeedback)
    }
    static RemoveChargeEffect() {
        0 < this.Model.ChargeCueHandle && ((this.Model.PossessedFollowerEntity?.GetComponent(21))?.RemoveCueByHandle(this.Model.ChargeCueHandle), this.Model.ChargeCueHandle = 0), this.Model.LastSkillChargeFull = !1, this.Model.ChargeSkill = void 0, this.SetPsFeedbackId(void 0), this.Model.PsFeedbackId = void 0
    }
    static TryPlayCharageEffect(s, o) {
        if (2 !== s) this.RemoveChargeEffect();
        else {
            var r = this.Model.BindFollowerSkills?.get(1);
            if (void 0 !== r && 0 !== r.length) {
                let t = !1,
                    e = void 0,
                    i = -1;
                if (o > r[0].Time) t = !0, e = r[0], i = 0;
                else
                    for (let t = r.length - 1; 0 <= t; t--)
                        if (o <= r[t].Time) {
                            e = r[t], i = t;
                            break
                        } var s = this.Model,
                    n = s.PossessedFollowerEntity?.GetComponent(21);
                void 0 !== n && (t && !s.LastSkillChargeFull && (s.LastSkillChargeFull = !0, 0 < e.ChargeFullCueId && n.AddCue(e.ChargeFullCueId, {
                    Instant: !0
                }), this.SetPsFeedbackId(e.PsFeedback)), s.ChargeSkill !== e) && (s.ChargeSkill && 0 < s.ChargeSkill.ChargeFullCueId && n.AddCue(s.ChargeSkill.ChargeFullCueId, {
                    Instant: !0
                }), 0 < s.ChargeCueHandle && (n.RemoveCueByHandle(s.ChargeCueHandle), s.ChargeCueHandle = 0), e?.ChargeCueId && 0 < e.ChargeCueId && (s.ChargeCueHandle = n.AddCue(e.ChargeCueId)), this.SetPsFeedbackId(r[i + 1]?.PsFeedback), s.ChargeSkill = e)
            }
        }
    }
    static I9u(t) {
        if (t) {
            var e = t.GetSkillComp()?.Skills_,
                i = e?.Num();
            if (i) {
                var s = new Map;
                for (let t = 0; t < i; ++t) {
                    var o = e.Get(t)?.DaSkill_;
                    void 0 === o ? KscLog_1.KscLog.Info("Skill", 84, KscEnv_1.KscEnv.KscWorld, "获取跟随物<技能名,索引>忽略", ["index", t]) : (o = o.GetName(), s.set(o, t))
                }
                return s
            }
            KscLog_1.KscLog.Warn("Skill", 84, KscEnv_1.KscEnv.KscWorld, "获取跟随物<技能名,索引>异常,实体没有技能")
        } else KscLog_1.KscLog.Warn("Skill", 84, KscEnv_1.KscEnv.KscWorld, "获取跟随物<技能名,索引>异常,错误的逻辑实体")
    }
    static O6d(t) {
        if (this.Model.PossessedFollowerProxies && !(this.Model.PossessedFollowerProxies.size <= 0)) return this.sWu(t)?.SkillIds
    }
    static BindFollowerOperateSkills(t, e) {
        if (t)
            if (void 0 === e) KscLog_1.KscLog.Warn("Skill", 84, KscEnv_1.KscEnv.KscWorld, "跟随物输入非法的proxy id", ["kscEntity", t]);
            else {
                e = this.O6d(e);
                if (e) {
                    void 0 === this.Model.BindFollowerSkills && (this.Model.BindFollowerSkills = new Map), void 0 === this.Model.SkillId2SkillData && (this.Model.SkillId2SkillData = new Map);
                    for (const r of e) {
                        var i = this.Model.AllSkillId2SkillData?.get(r);
                        if (i) {
                            var s = i.OperateType;
                            let t = this.Model.BindFollowerSkills.get(s);
                            void 0 === t && (t = [], this.Model.BindFollowerSkills.set(s, t)), KscLog_1.KscLog.Info("Skill", 84, KscEnv_1.KscEnv.KscWorld, "跟随物技能操作绑定", ["skillId", r], ["skillData", i]), t.push(i), this.Model.SkillId2SkillData.set(r, i)
                        } else KscLog_1.KscLog.Info("Skill", 85, KscEnv_1.KscEnv.KscWorld, "辅助机技能操作绑定失败", ["skillId", r])
                    }
                    for (var [, o] of this.Model.BindFollowerSkills) o.sort((t, e) => e.Time - t.Time)
                } else KscLog_1.KscLog.Warn("Skill", 84, KscEnv_1.KscEnv.KscWorld, "跟随物Proxy没有技能", ["kscEntity", t])
            }
        else KscLog_1.KscLog.Warn("Skill", 84, KscEnv_1.KscEnv.KscWorld, "跟随物锚定战斗实体非法")
    }
    static UnBindFollowerOperateSkills() {
        this.SetFollowerSKillAutoCast(!1, !0), this.Model.BindFollowerSkills?.clear(), this.Model.SkillId2SkillData?.clear()
    }
    static ClearFollowerKSCData() {
        this.RemoveChargeEffect(), this.RemoveFollowerCue(), this.ClearFollowerCdCue();
        var t = this.Model.PossessedFollowerKscEntity;
        t && (t.OnSkillCD?.Unbind(), t.OnSkillReady?.Unbind(), t = t.GetSkillComp()?.AttrSet_) && (this.DelegateSkillCoolDown && (t.RemoveAttrListen(117, this.DelegateSkillCoolDown), this.DelegateSkillCoolDown = void 0), this.DelegateSkillCoolDownChange) && (t.RemoveAttrListen(118, this.DelegateSkillCoolDownChange), this.DelegateSkillCoolDownChange = void 0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharSkillCountChanged, this.RefreshFolloerCdCue) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharSkillCountChanged, this.RefreshFolloerCdCue), (0, puerts_1.releaseManualReleaseDelegate)(TowerDefensePlayerController.kpd), (0, puerts_1.releaseManualReleaseDelegate)(TowerDefensePlayerController.Opd)
    }
    static ListenFollowerCDAttribute() {
        var t = this.Model.PossessedFollowerKscEntity?.GetSkillComp()?.AttrSet_;
        t ? (this.DelegateSkillCoolDown = (0, puerts_1.toManualReleaseDelegate)(TowerDefensePlayerController.kpd), t.AssignAttrListen(117, this.DelegateSkillCoolDown), this.DelegateSkillCoolDownChange = (0, puerts_1.toManualReleaseDelegate)(TowerDefensePlayerController.Opd), t.AssignAttrListen(118, this.DelegateSkillCoolDownChange)) : KscLog_1.KscLog.Warn("Skill", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机:监听CD属性异常")
    }
    static Bpd() {
        var t = this.Model.PossessedFollowerKscEntity?.GetSkillComp();
        if (t) {
            var e = t.GetSkillCollDown(),
                i = this.Model.PossessedFollowerEntity?.GetComponent(218);
            if (i) {
                t = this.Model.SkillId2SkillData;
                if (t)
                    for (var [, s] of t) 1 === s.SkillType && i.ModifyCdInfo(s.SkillId, e)
            }
        }
    }
    static GetFollowListenSkillData(t) {
        var e = KscUtil_1.KscUtil.GetFollowerCdSkillByProxy(t);
        if (1 === e) {
            e = this.O6d(t);
            if (e && 1 === e.length) return this.Model.AllSkillId2SkillData?.get(e[0])
        }
    }
    static GetSkillDataByRowId(t) {
        return this.Model.SkillId2SkillData?.get(t)
    }
    static SetListenSkillCD(t, e) {
        var i;
        void 0 !== e && t ? (t.OnSkillCD?.Unbind(), t.OnSkillReady?.Unbind(), (i = this.GetFollowListenSkillData(e)) ? 0 === i.SkillType ? (KscLog_1.KscLog.Info("Skill", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机监听KSC技能CD", ["KSCSkillId", i.SkillId]), t.ListenCDSkillIndex = i.SkillId, t.OnSkillCD?.Bind(this.OnFollowerEnterSkillCd), t.ListenSkillReadyIndex = i.SkillId, t.OnSkillReady?.Bind(this.RefreshFolloerCdCue)) : EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharSkillCountChanged, this.RefreshFolloerCdCue) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharSkillCountChanged, this.RefreshFolloerCdCue) : EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharSkillCountChanged, this.RefreshFolloerCdCue) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharSkillCountChanged, this.RefreshFolloerCdCue)) : KscLog_1.KscLog.Warn("Skill", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机输入非法的proxy id", ["proxyId", e])
    }
    static GetFollowerSkillRemainCD(t) {
        return this.Mad(t, !0)
    }
    static GetFollowerSkillCD(t) {
        return this.Mad(t, !1)
    }
    static Mad(t, e) {
        var i, s, o = this.GetFollowListenSkillData(t);
        return o ? (s = this.Model.PossessedFollowerKscEntity) ? 1 === o.SkillType ? void 0 === (i = (this.Model.PossessedFollowerEntity?.GetComponent(218))?.GetGroupSkillCdInfo(o.SkillId)) ? 0 : e ? i.CurRemainingCd : i.CurMaxCd : (s = (i = s.GetSkillComp()?.Skills_)?.Num(), o = o.SkillId, !s || s <= o ? (KscLog_1.KscLog.Warn("Skill", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机CDSkill不合法", ["proxyId", t]), 0) : (s = i.Get(o)) && s.IsValid() ? e ? s.GetSkillCoolDownRemain() : s.GetSkillCoolDownMax() : (KscLog_1.KscLog.Warn("Skill", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机技能不合法", ["proxyId", t]), 0)) : (KscLog_1.KscLog.Warn("Skill", 85, KscEnv_1.KscEnv.KscWorld, "塔防监听辅助机实体不存在", ["proxyId", t]), 0) : (KscLog_1.KscLog.Warn("Skill", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机没有CD技能", ["proxyId", t]), 0)
    }
    static GMd(t, e) {
        var i;
        t ? void 0 === e ? KscLog_1.KscLog.Warn("Attr", 84, KscEnv_1.KscEnv.KscWorld, "跟随物输入非法的proxy id", ["kscEntity", t]) : (i = this.Model.PossessedFollowerProxies?.get(e)) ? void 0 === (i = i.PropertyId) ? KscLog_1.KscLog.Warn("Attr", 84, KscEnv_1.KscEnv.KscWorld, "跟随物proxy的属性数据异常", ["kscEntity", t], ["proxy id", e]) : ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController?.SetAttrs(t, i) : KscLog_1.KscLog.Warn("Attr", 84, KscEnv_1.KscEnv.KscWorld, "跟随物输入非法的proxy", ["kscEntity", t], ["proxy id", e]) : KscLog_1.KscLog.Warn("Attr", 84, KscEnv_1.KscEnv.KscWorld, "跟随物锚定战斗实体非法")
    }
    static aWu(t, e) {
        this.IsPlayerFollowerEnabled() ? 0 !== t && !this.Model.IsInCharge || (0 === t ? this.Model.IsInCharge = !0 : 1 === t && (this.Model.IsInCharge = !1), this.TryPlayCharageEffect(t, e), 0 === t && this.SetFollowerSKillAutoCast(!this.Model.IsInAutoCast, !1), void 0 === (e = this.GetFollowerSkillByOperateType(t, e))) || TowerDefensePlayerController.BeginSkillFollower(e) : (0 === t && !Info_1.Info.IsInTouch() || 1 === t && Info_1.Info.IsInTouch()) && (KscLog_1.KscLog.Info("Input", 84, KscEnv_1.KscEnv.KscWorld, "塔防输入层请求陷阱"), TowerDefenseEventController_1.TowerDefenseEventController.OccupyTrap())
    }
    static fid() {
        var t, e;
        ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen(!1) && ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelDataHasShop() && (t = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetExploreSkillId()) && (t = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetTrapDefenseItemByExploreToolId(t)) && (e = ModelManager_1.ModelManager.TrapDefenseModel?.BattleInventoryData.GetItemData(t.Id)) && !(e.InventoryCount <= 0) && ControllerHolder_1.ControllerHolder.TrapDefenseController.RequestTrapDefenseUseItem(t.Id)
    }
    static HandleUseItem() {
        this.fid()
    }
    static HandleTowerDefenseCommitFast() {
        this.aWu(0, 0)
    }
    static HandleTowerDefenseCommit(t, e) {
        this.aWu(t, e)
    }
    static HandleTowerFollowerSelect(t) {
        TowerDefenseEventController_1.TowerDefenseEventController.CancelCurrentPreviewTrap(), this.SetFollowerProxy(t), this.EnablePlayerFollower(!0)
    }
    static PlayerDoSkill(t) {
        var e = this.Model?.PendingRoleHandle?.Entity;
        e && this.DoSkill(e, t)
    }
    static DoSkill(t, e) {
        var i = t.GetComponent(0)?.GetCreatureDataId();
        i ? (i = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.GetKscEntityHandle(i)) && i.Valid ? (i = i.KscEntity) && (i instanceof UE.KSC_Entity_AssistMachine ? (t = (t?.GetComponent(3))?.Actor) && (t = t.D_GetTransform(), i.D_Fire(t, e)) : i.TryActiveSKill(e)) : KscLog_1.KscLog.Warn("Input", 85, KscEnv_1.KscEnv.KscWorld, "塔防触发技能失败:无绑定的kscEntity") : KscLog_1.KscLog.Warn("Input", 85, KscEnv_1.KscEnv.KscWorld, "塔防触发技能失败:无creatureId")
    }
}
exports.TowerDefensePlayerController = TowerDefensePlayerController, (_a = TowerDefensePlayerController).OMd = void 0, TowerDefensePlayerController.DelegateSkillCoolDown = void 0, TowerDefensePlayerController.DelegateSkillCoolDownChange = void 0, TowerDefensePlayerController.xrh = t => {
    KscEnv_1.KscEnv.KscWorld && _a.DoPlayerFollowerEnableChange(t)
}, TowerDefensePlayerController.yQm = t => {
    _a.DoPlayerFollowerCreate(t)
}, TowerDefensePlayerController.vQm = () => {
    _a.DoPlayerFollowerDestroy()
}, TowerDefensePlayerController.OnCharSkillCountChanged = t => {
    _a.RRd()
}, TowerDefensePlayerController.OnFollowerMontageSkillEnd = (t, e) => {
    _a.RRd()
}, TowerDefensePlayerController.RefreshFolloerCdCue = () => {
    var e = _a.Model.CurrentFollowerProxyId;
    if (e) {
        let t = 0;
        if ((t = 0 < _a.GetFollowerSkillRemainCD(e) ? 1 : 2) !== _a.Model.FollowerState) {
            _a.ClearFollowerCdCue(), _a.SetFollowerState(t);
            var i = _a.Model.PossessedFollowerEntity?.GetComponent(21),
                e = KscUtil_1.KscUtil.GetFollowerCdCueIds(e, t);
            if (void 0 !== e && i) {
                void 0 === _a.Model.FollowerCdCueHandle && (_a.Model.FollowerCdCueHandle = []);
                for (const o of e) {
                    var s = i.AddCue(o);
                    _a.Model.FollowerCdCueHandle.push(s)
                }
            }
        }
    }
}, TowerDefensePlayerController.kpd = (t, e) => {
    _a.Bpd()
}, TowerDefensePlayerController.Opd = (t, e) => {
    _a.Bpd()
}, TowerDefensePlayerController.OnFollowerEnterSkillCd = (t, e) => {
    _a.Model.CurrentFollowerProxyId && (_a.RefreshFolloerCdCue(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapFollowerSkillCd, _a.Model.CurrentFollowerProxyId, e))
};
//# sourceMappingURL=TDPlayerController.js.map