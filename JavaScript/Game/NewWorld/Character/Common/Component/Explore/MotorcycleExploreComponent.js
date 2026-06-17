"use strict";
var MotorcycleExploreComponent_1, __decorate = this && this.__decorate || function (e, t, i, o) {
    var n, s = arguments.length,
        r = s < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, o);
    else
        for (var h = e.length - 1; 0 <= h; h--)(n = e[h]) && (r = (s < 3 ? n(r) : 3 < s ? n(t, i, r) : n(t, i)) ||
            r);
    return 3 < s && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleExploreComponent = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../../../Effect/EffectSystem"),
    LevelGeneralCommons_1 = require("../../../../../LevelGamePlay/LevelGeneralCommons"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RoleSceneInteractController_1 = require("../../../../../Module/CombatMessage/RoleSceneInteractController"),
    FollowUtils_1 = require("../Abilities/Follow/FollowUtils"),
    InputDefine_1 = require("../Input/InputLayerFunction/InputDefine"),
    BaseExploreComponent_1 = require("./BaseExploreComponent"),
    InteractionTargetSelector_1 = require("./InteractionTargetSelector"),
    MotorcyclePlatformRotationDriver_1 = require("./MotorcyclePlatformRotationDriver"),
    defaultStateTagId = -1152559349,
    BATCH_PULL_COLLECTION_MAX_RADIUS = 5e3,
    BATCH_PULL_COLLECTION_MAX_COUNT = 15;
let MotorcycleExploreComponent = MotorcycleExploreComponent_1 =
    class MotorcycleExploreComponent extends BaseExploreComponent_1.BaseExploreComponent {
        constructor() {
            super(...arguments), this.VehiclePerformComponent = void 0, this.rtg = new InteractionTargetSelector_1
                .InteractionTargetSelector, this.Ioe = [], this.Qlg = !1, this.q_g = void 0, this
                .DetectedTargetLegalOnceFlag = !0, this.CCg = new Set, this.tvg = 0, this.j8 = 0, this.YJ0 =
                new MotorcyclePlatformRotationDriver_1.MotorcyclePlatformRotationDriver, this.pDg = void 0, this
                .PullingTargetEntityId = void 0, this.SimulatePullingTarget = void 0, this.A5g = void 0, this.vnC =
                void 0, this.AutoDetectDistance = 0, this.AutoDetectInterval = .5, this.DisableAutoDetectTags = [],
                this.LastAutoDetectTimeStamp = 0, this.h5r = e => {
                    this.DetectedTargetLegalOnceFlag = !1
                }, this.NEf = e => {
                    if (this.ActorComponent?.IsAutonomousProxy && MotorcycleExploreComponent_1.pCg.has(e))
                        if (this.FocusTarget?.Valid) {
                            this.IsHookEndByInterrupt = !1, this.SimulateInteractingTarget = void 0, this
                                .SimulateInteractingTargetLocation = void 0;
                            const t = this.FocusTarget;
                            t.BeHooked(e), e === InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION ? (this
                                .PullingTarget = t, this.Skg()) : (this.InteractingTarget = t, this
                                .SendHookMovePush()), this.SendHookTargetRequest(t, () => {
                                this.IsHookEndByInterrupt = !0;
                                for (const e of MotorcycleExploreComponent_1.pCg) this.SkillComponent
                                    ?.EndSkill(e, "(摩托车)探索组件请求服务器返回错误码");
                                Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 79,
                                    "(摩托车)探索组件请求服务器返回错误码", ["EntityConfigId", t.EntityConfigId])
                            }), this.CCg.add(e), this.zJ0(e)
                        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 79,
                            "使用探索技能时(摩托车)探索组件当前目标为空, 请检查技能Id配置", ["SkillId", e])
                }, this.BJe = (e, t, i) => {
                    t === InputDefine_1.SKILL_ID_MOTORCYCLE_PLATFORM_IDLE && i && ((i = this.InteractingTarget)
                        ?.Valid ? (this.YJ0.Begin(this, i), this.CCg.add(t), this.zJ0(t)) : Log_1.Log
                        .CheckError() && Log_1.Log.Error("Vehicle", 100, "摩托弹射钩锁进入平台 idle 时,关联的钩锁目标失效或未缓存", [
                            "SkillId", t
                        ], ["hasInteractingTarget", !!this.InteractingTarget], ["interactingTargetValid", !!
                            this.InteractingTarget?.Valid
                        ]))
                }, this.bJe = (e, t) => {
                    if (this.ActorComponent?.IsAutonomousProxy && MotorcycleExploreComponent_1.JJ0.has(t)) {
                        if (t === InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION) {
                            if (!this.PullingTarget) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle",
                                79, "使用探索技能时(摩托车)探索组件当前目标为空, 请检查技能Id配置", ["SkillId", t]))
                        } else if (t === InputDefine_1.SKILL_ID_MOTORCYCLE_PLATFORM_IDLE) this.InteractingTarget ||
                            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 100,
                                "摩托脱离弹射钩锁平台时，关联探索组件当前目标为空, 请检查技能Id配置", ["SkillId", t]);
                        else if (!this.InteractingTarget) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                            "Vehicle", 79, "使用探索技能时(摩托车)探索组件当前目标为空, 请检查技能Id配置", ["SkillId", t]));
                        this.Rug(t, "OnSkillEnd")
                    }
                }, this.vgl = (e, t) => {
                    e === this.Entity.Id && MotorcycleExploreComponent_1.JJ0.has(t) && (this
                        .IsHookEndByInterrupt = !0)
                }, this.Fm = (e, t) => {
                    if (this.InteractingTargetEntityId === t.Id) {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "(摩托车)探索组件当前交互目标实体被移除"), this
                            .InteractingTarget = void 0, this.YJ0.End(), this.IsHookEndByInterrupt = !0;
                        for (const i of this.CCg) i !== InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION && (this
                                .SkillComponent?.EndSkill(i, "(摩托车)探索组件当前交互目标实体被移除"), Log_1.Log.CheckError()) &&
                            Log_1.Log.Error("Vehicle", 79, "(摩托车)探索组件当前交互目标点在技能释放过程中被删除，请检查配置", ["EntityConfigId", t
                                .Entity.GetComponent(0)
                                ?.GetPbDataId()
                            ], ["SkillId", i]);
                        this.ZJ0(0)
                    }
                }, this.ntg = e => {
                    e.IsDriver && e.PassengerEntity && e.IsRolePassenger(!0) && (this.tvg = e.PassengerEntity.Id,
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "主控角色进入摩托车激活(摩托车)探索组件"), this
                        .OnExploreComponentEnable("OnVehicleBeenEntered"))
                }, this.IVf = e => {
                    e.IsDriver && this.tvg === e.PassengerEntity?.Id && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "Vehicle", 79, "主控角色离开摩托车关闭(摩托车)探索组件"), this.OnExploreComponentDisable(
                        "OnVehicleBeenLeaved"))
                }
        }
        get PullingTarget() {
            return this.ActorComponent?.IsAutonomousProxy ? this.pDg : this.SimulatePullingTarget
        }
        set PullingTarget(e) {
            this.pDg?.Valid && e !== this.pDg && this.pDg.ChangeHookPointState(0), this.pDg = e, this
                .PullingTargetEntityId = e?.Entity.Id
        }
        static get Dependencies() {
            return [...super.Dependencies, 250]
        }
        OnInitData() {
            super.OnInitData(), this.AutoDetectDistance = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "MotorcycleAutoDetectDistance") ?? 0, this.AutoDetectInterval = CommonParamById_1
                .configCommonParamById.GetFloatConfig("MotorcycleAutoDetectInterval") ?? .5;
            var e = CommonParamById_1.configCommonParamById.GetStringArrayConfig(
                "DisableFollowShooterAutoDetectedAwakeTags");
            return e && 0 < e.length && (this.DisableAutoDetectTags = e.map(e => GameplayTagUtils_1.GameplayTagUtils
                    .GetTagIdByName(e))), this.j8 = this.Entity.CheckGetComponent(0)
                ?.GetPlayerId() ?? 0, this.vnC = CommonParamById_1.configCommonParamById.GetStringConfig(
                    "MotorcycleBatchPullRangeEffectPath"), !0
        }
        OnStart() {
            return super.OnStart(), this.LogKey = "(摩托车)探索组件", this.rtg.InitForMotorcycle(this), this.q_g =
                ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(3), EventSystem_1.EventSystem
                .AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.ntg), EventSystem_1
                .EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.IVf),
                this.VehiclePerformComponent = this.Entity.GetComponent(250), this.VehiclePerformComponent.Driver &&
                this.VehiclePerformComponent.Driver === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity
                ?.Entity && this.OnExploreComponentEnable("(摩托车)探索组件OnStart时驾驶位为主控角色"), EventSystem_1.EventSystem
                .AddWithTarget(this.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.NEf), !0
        }
        OnEnd() {
            super.OnEnd(), this.stg(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1
                    .EEventName.OnVehicleBeenEntered, this.ntg), EventSystem_1.EventSystem.RemoveWithTarget(this
                    .Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.IVf), this
                .OnExploreComponentDisable("OnEnd");
            for (const e of this.CCg) this.SkillComponent?.EndSkill(e, "(摩托车)探索组件OnEnd");
            return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                .CharBeforeSkillWithTarget, this.NEf), !0
        }
        OnExploreComponentEnable(e) {
            return !!super.OnExploreComponentEnable(e) && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .ChangeVisionSkillByTab, this.h5r), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                    EventDefine_1.EEventName.OnSkillEnd, this.bJe), EventSystem_1.EventSystem.AddWithTarget(this
                    .Entity, EventDefine_1.EEventName.CharUseSkill, this.BJe), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.CharInterruptSkill, this.vgl), this.q_g
                ?.ChangeRouletteActivateStatus(!0), !0)
        }
        OnExploreComponentDisable(e) {
            return !!super.OnExploreComponentDisable(e) && (this.stg(), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.ChangeVisionSkillByTab, this.h5r), EventSystem_1.EventSystem
                .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd, this.bJe), EventSystem_1
                .EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharUseSkill, this.BJe),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharInterruptSkill, this.vgl), this
                .q_g?.ChangeRouletteActivateStatus(!1), this.YJ0.End(), !0)
        }
        OnExploreComponentTick(e) {
            this.oZg(), this.atg(), this.IsLockingTarget && !this.FocusTarget?.Valid && this.CancelLockTarget(
                "FocusTarget is Invalid", !0), this.YJ0.Tick(e)
        }
        CheckAllowLevelEventHighlightSkill() {
            return !this.IsLockingTarget
        }
        OnLevelEventHighlightSkillUpdate(e) {
            this.Qlg = e;
            var t = this.CurrentIconTagId,
                i = this.CurrentIconHighlightTagId;
            e ? (t && this.TagComponent.HasTag(t) && this.TagComponent.RemoveTag(t), i && this.TagComponent.HasTag(
                i) && this.TagComponent.RemoveTag(i)) : (t && !this.TagComponent.HasTag(t) && this.TagComponent
                .AddTag(t), i && !this.TagComponent.HasTag(i) && this.TagComponent.AddTag(i))
        }
        GetSkillIdByCurrentTarget() {
            let e = this.HighlightLogic.GetHighlightSkillId();
            if (0 === e && (this.FocusTargetLegal && this.FocusTarget)) switch (this.FocusTarget
                ?.GetHookInteractConfig()
                ?.Type) {
                case "FollowerShoot":
                    e = InputDefine_1.SKILL_ID_MOTORCYCLE_DRONE_SHOOT;
                    break;
                case "MotorPullInteract":
                    e = InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION;
                    break;
                case "PilotThrow":
                    e = InputDefine_1.SKILL_ID_MOTORCYCLE_PILOT_THROW;
                    break;
                case "CableWay":
                    e = InputDefine_1.SKILL_ID_MOTORCYCLE_CABLE_WAY;
                    break;
                case "MotorEject":
                    e = InputDefine_1.SKILL_ID_MOTORCYCLE_EJECT;
                    break;
                default:
                    e = InputDefine_1.SKILL_ID_MOTORCYCLE_FIX_HOOK
            }
            return e
        }
        TryPullCollection() {
            var e = this.PullingTarget;
            return !!e?.Valid && this.Lgf(e)
        }
        Lgf(e) {
            const t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity;
            let i = void 0;
            if (e.AllowBatchCollect) {
                i = [];
                var o = CommonParamById_1.configCommonParamById.GetFloatConfig(
                        "MotorcycleBatchPullCollectionRadius") ?? BATCH_PULL_COLLECTION_MAX_RADIUS,
                    n = (o > BATCH_PULL_COLLECTION_MAX_RADIUS && Log_1.Log.CheckError() && Log_1.Log.Error(
                            "Vehicle", 79, "(摩托车)探索组件批量拉取采集物范围超过最大限制, 检查配置", ["Radius", o]), CommonParamById_1
                        .configCommonParamById.GetIntConfig("MotorcycleBatchPullCollectionCount") ??
                        BATCH_PULL_COLLECTION_MAX_COUNT);
                n > BATCH_PULL_COLLECTION_MAX_COUNT && Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 79,
                        "(摩托车)探索组件批量拉取采集物数量超过最大限制, 检查配置", ["MaxCount", n]), ModelManager_1.ModelManager
                    .CreatureModel?.GetEntitiesInRangeWithLocation(e.HookLocation, o, 15, this.Ioe);
                for (const h of this.Ioe) {
                    var s = h.Entity.GetComponent(92);
                    if ("MotorPullInteract" === s?.HookInteractType && h.Id !== e.Entity.Id && (s && !s
                            .PullCollectionWithProgress)) {
                        if (!(i.length < n)) {
                            Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 79, "(摩托车)探索组件拉取采集物失败, 数量超过限制");
                            break
                        }
                        i.push(MathUtils_1.MathUtils.NumberToLong(s.ServerEntityId)), ControllerHolder_1
                            .ControllerHolder.BulletController.CreateBulletCustomTarget(t, "200300046", s
                                .HookTransform)
                    }
                }
            }
            const r = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
            if (e.PullCollectionWithProgress) {
                const l = () => {
                    Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 79,
                            "(摩托车)探索组件拉取采集物失败, 回退采集客户端预表现的隐藏实体操作", ["EntityConfigId", e?.EntityConfigId], [
                                "ServerEntityId", e?.ServerEntityId
                            ]), e.StopPullMove(), LevelGeneralCommons_1.LevelGeneralCommons
                        .RollbackDestroyState(e.EntityConfigId, defaultStateTagId)
                };
                return i && this.D5g(r, MathUtils_1.MathUtils.NumberToLong(0), i), e.StartPullMove(() => {
                    this.D5g(r, MathUtils_1.MathUtils.NumberToLong(e.ServerEntityId), void 0, l),
                        ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(t,
                            "200300046", e.HookTransform)
                })
            }
            return this.D5g(r, MathUtils_1.MathUtils.NumberToLong(e.ServerEntityId), i), !0
        }
        D5g(e, t, i, o) {
            var n = new Protocol_1.Aki.Protocol.snf;
            n.r6n = e, n.F4n = t, i && (n.lnf = i);
            const s = this.PullingTarget;
            Net_1.Net.Call(29187, n, e => {
                e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (Log_1.Log.CheckError() && Log_1.Log
                    .Error("Vehicle", 79, "RequestBatchCollect失败", ["Q4n", e.Q4n]), s === this
                    .PullingTarget && (this.PullingTarget = void 0), o?.())
            })
        }
        stg() {
            "MotorPullInteract" === this.PullingTarget?.GetHookInteractType() && this.PullingTarget.StopPullMove(),
                this.PullingTarget?.ChangeHookPointState(0), this.SendHookEndRequest(this.PullingTarget), this
                .PullingTarget = void 0
        }
        atg() {
            var e, t;
            ModelManager_1.ModelManager.CameraModel && !this.IsLockingTarget && (this.Qlg ? this.SetFocusTarget(
                void 0) : (this.rtg.TraceDebugEnabled = MotorcycleExploreComponent_1.TraceDebug, this.rtg
                .DetectBestTargetForMotorcycle(), e = this.rtg.DetectedTargetLegal && this
                .DetectedTargetLegalOnceFlag, t = this.rtg.DetectedTarget, this.FocusTarget !== t && (this
                    .DetectedTargetLegalOnceFlag = !0), this.FocusTarget === t && this.FocusTargetLegal ===
                e || (this.SetFocusTarget(t, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79,
                    "(摩托车)探索组件锁定钩锁点", ["PbDataId", t?.Entity.GetComponent(0)
                        ?.GetPbDataId()
                    ]))))
        }
        oZg() {
            if (!(Time_1.Time.WorldTimeSeconds - this.LastAutoDetectTimeStamp < this.AutoDetectInterval)) {
                this.LastAutoDetectTimeStamp = Time_1.Time.WorldTimeSeconds;
                let e = !1;
                if (!this.TagComponent?.HasAnyTag(this.DisableAutoDetectTags)) {
                    var t = (FollowUtils_1.FollowUtils.GetPlayerFollowShooter(this.j8)
                            ?.Entity?.CheckGetComponent(239))
                        ?.FollowShooterConfig?.LockOnConfig.AutoDetectEnableTagContainer;
                    if (!t || 0 === t.GameplayTags.Num()) return;
                    e = !!this.rtg.DetectEntityByRestrictTags(this.AutoDetectDistance, 511, t)
                }
                t = this.Entity.CheckGetComponent(0);
                t && FollowUtils_1.FollowUtils.SetPlayerFollowShooterEnable(t.GetPlayerId(), e, 2)
            }
        }
        OnDetectedTargetChanged(e) {
            e?.Valid && e !== this.FocusTarget && e.ChangeHookPointState(0), this.FocusTarget?.Valid && this
                .FocusTarget.ChangeHookPointState(this.FocusTargetLegal ? 1 : 2), void 0 !== this.FocusTarget &&
                this.FocusTargetLegal ? (this.HandleSkillIconLogic(!0, "(摩托车)探索组件当前选中的钩锁点有效"), this.U5g(this
                    .FocusTarget)) : (this.HandleSkillIconLogic(!1, "(摩托车)探索组件当前未选中点或者选中的点无效"), this.x5g(
                    "(摩托车)探索组件当前未选中点或者选中的点无效"))
        }
        U5g(e) {
            this.x5g("(摩托车)探索组件选中新目标时尝试移除旧目标的特效"), "MotorPullInteract" !== e.HookInteractType || StringUtils_1
                .StringUtils.IsEmpty(this.vnC) || (this.A5g = EffectSystem_1.EffectSystem.SpawnEffect(e.ActorComp
                    .Owner, e.ActorComp.ActorTransform, this.vnC,
                    "[MotorcycleExploreComponent.OnDetectedTargetChanged]", new EffectContext_1.EffectContext(e
                        .Entity.Id)))
        }
        x5g(e) {
            this.A5g && (EffectSystem_1.EffectSystem.StopEffectById(this.A5g, e, !0), this.A5g = void 0)
        }
        zJ0(e) {
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity, this.Fm) || (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Vehicle", 79, "(摩托车)探索组件添加RemoveEntity事件监听", ["SkillId", e]),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, this.Fm))
        }
        ZJ0(e) {
            0 < this.CCg.size || !EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity, this.Fm) || (
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "(摩托车)探索组件移除RemoveEntity事件监听", [
                    "SkillId", e
                ]), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity, this.Fm))
        }
        Rug(t, i) {
            if (this.CCg.has(t)) {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "(摩托车)探索组件技能结束", ["SkillId", t], ["Reason",
                    i]), this.CCg.delete(t);
                let e = void 0;
                if (t === InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION) e = this.PullingTarget, this
                    .PullingTarget = void 0;
                else {
                    if (t === InputDefine_1.SKILL_ID_MOTORCYCLE_EJECT) {
                        if (this.Entity.GetComponent(338)
                            ?.GetHasReachedTarget() && this.InteractingTarget?.Valid) return;
                        e = this.InteractingTarget
                    } else t === InputDefine_1.SKILL_ID_MOTORCYCLE_PLATFORM_IDLE ? (e = this.InteractingTarget, this
                        .YJ0.End()) : e = this.InteractingTarget;
                    this.InteractingTarget = void 0
                }
                e?.Valid && (e.ChangeHookPointState(0), this.SendHookEndRequest(e)), this.CancelLockTarget(
                    "DoSkillEnd", !1), this.ZJ0(t)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 79, "(摩托车)探索组件技能重复触发结束处理函数", ["SkillId", t],
                ["Reason", i])
        }
        Skg() {
            var e = this.PullingTarget;
            e?.Valid && this.ActorComponent?.IsAutonomousProxy && RoleSceneInteractController_1
                .RoleSceneInteractController.SendPullCollectionPush(this.Entity, e)
        }
    };
MotorcycleExploreComponent.TraceDebug = !1, MotorcycleExploreComponent.pCg = new Set([InputDefine_1
        .SKILL_ID_MOTORCYCLE_FIX_HOOK, InputDefine_1.SKILL_ID_MOTORCYCLE_CABLE_WAY, InputDefine_1
        .SKILL_ID_MOTORCYCLE_PILOT_THROW, InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION, InputDefine_1
        .SKILL_ID_MOTORCYCLE_EJECT
    ]), MotorcycleExploreComponent.JJ0 = new Set([...MotorcycleExploreComponent_1.pCg, InputDefine_1
        .SKILL_ID_MOTORCYCLE_PLATFORM_IDLE
    ]), MotorcycleExploreComponent = MotorcycleExploreComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(61)], MotorcycleExploreComponent), exports.MotorcycleExploreComponent =
    MotorcycleExploreComponent;
//# sourceMappingURL=MotorcycleExploreComponent.js.map
