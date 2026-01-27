"use strict";
var MotorcycleExploreComponent_1, __decorate = this && this.__decorate || function(e, t, i, o) {
    var n, s = arguments.length,
        r = s < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, o);
    else
        for (var h = e.length - 1; 0 <= h; h--)(n = e[h]) && (r = (s < 3 ? n(r) : 3 < s ? n(t, i, r) : n(t, i)) || r);
    return 3 < s && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleExploreComponent = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RoleSceneInteractController_1 = require("../../../../../Module/CombatMessage/RoleSceneInteractController"),
    InputDefine_1 = require("../Input/InputLayerFunction/InputDefine"),
    BaseExploreComponent_1 = require("./BaseExploreComponent"),
    InteractionTargetSelector_1 = require("./InteractionTargetSelector"),
    BATCH_PULL_COLLECTION_MAX_RADIUS = 5e3,
    BATCH_PULL_COLLECTION_MAX_NUM = 15;
let MotorcycleExploreComponent = MotorcycleExploreComponent_1 = class MotorcycleExploreComponent extends BaseExploreComponent_1.BaseExploreComponent {
    constructor() {
        super(...arguments), this.VehiclePerformComponent = void 0, this.M7f = new InteractionTargetSelector_1.InteractionTargetSelector, this.Ioe = [], this.VKf = !1, this.JKf = void 0, this.DetectedTargetLegalOnceFlag = !0, this.HXf = !0, this.MJf = new Set, this.zJf = 0, this.Atg = void 0, this.PullingTargetEntityId = void 0, this.SimulatePullingTarget = void 0, this.h5r = e => {
            this.DetectedTargetLegalOnceFlag = !1
        }, this.fyf = e => {
            if (this.ActorComponent?.IsAutonomousProxy && MotorcycleExploreComponent_1.EJf.has(e))
                if (this.FocusTarget?.Valid) {
                    this.IsHookEndByInterrupt = !1;
                    const i = this.FocusTarget;
                    i.BeHooked(e), e === InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION ? (this.PullingTarget = i, this.hig()) : (this.InteractingTarget = i, this.SendFixHookPush(), this.SendHookTargetRequest(() => {
                        var e = this.Entity.GetComponent(42);
                        this.IsHookEndByInterrupt = !0;
                        for (const t of MotorcycleExploreComponent_1.EJf) e.EndSkill(t, "(摩托车)探索组件请求服务器返回错误码");
                        Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 79, "(摩托车)探索组件请求服务器返回错误码", ["PbDataId", i.EntityConfigId])
                    })), this.HXf = !1, this.MJf.add(e), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity, this.Fm) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "(摩托车)探索组件添加RemoveEntity事件监听", ["SkillId", e]), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, this.Fm))
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 79, "使用探索技能时(摩托车)探索组件当前目标为空, 请检查技能Id配置", ["SkillId", e])
        }, this.bJe = (e, t) => {
            if (this.ActorComponent?.IsAutonomousProxy && MotorcycleExploreComponent_1.EJf.has(t)) {
                if (t === InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION) {
                    if (!this.PullingTarget) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 79, "使用探索技能时(摩托车)探索组件当前目标为空, 请检查技能Id配置", ["SkillId", t]))
                } else if (!this.InteractingTarget) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 79, "使用探索技能时(摩托车)探索组件当前目标为空, 请检查技能Id配置", ["SkillId", t]));
                this.jXf(t, "OnSkillEnd")
            }
        }, this.vgl = (e, t) => {
            e === this.Entity.Id && MotorcycleExploreComponent_1.EJf.has(t) && (this.IsHookEndByInterrupt = !0)
        }, this.Fm = (e, t) => {
            if (this.InteractingTargetEntityId === t.Id) {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "(摩托车)探索组件当前交互目标实体被移除"), this.InteractingTarget = void 0;
                var i = this.Entity.GetComponent(40);
                this.IsHookEndByInterrupt = !0;
                for (const o of this.MJf) o !== InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION && (i.EndSkill(o, "(摩托车)探索组件当前交互目标实体被移除"), Log_1.Log.CheckError()) && Log_1.Log.Error("Vehicle", 79, "(摩托车)探索组件当前交互目标点在技能释放过程中被删除，请检查配置", ["EntityConfigId", t.Entity.GetComponent(0)?.GetPbDataId()], ["SkillId", o])
            }
        }, this.I7f = e => {
            e.IsDriver && e.PassengerEntity && e.IsRolePassenger(!0) && (this.zJf = e.PassengerEntity.Id, Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "主控角色进入摩托车激活(摩托车)探索组件"), this.OnExploreComponentEnable("OnVehicleBeenEntered"))
        }, this.mOf = e => {
            e.IsDriver && this.zJf === e.PassengerEntity?.Id && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "主控角色离开摩托车关闭(摩托车)探索组件"), this.OnExploreComponentDisable("OnVehicleBeenLeaved"))
        }
    }
    get PullingTarget() {
        return this.ActorComponent?.IsAutonomousProxy ? this.Atg : this.SimulatePullingTarget
    }
    set PullingTarget(e) {
        this.Atg?.Valid && e !== this.Atg && this.Atg.ChangeHookPointState(0), this.Atg = e, this.PullingTargetEntityId = e?.Entity.Id
    }
    OnStart() {
        return super.OnStart(), this.LogKey = "(摩托车)探索组件", this.M7f.InitForMotorcycle(this), this.JKf = ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(3), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.I7f), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.mOf), this.VehiclePerformComponent = this.Entity.GetComponent(246), this.VehiclePerformComponent.Driver && this.VehiclePerformComponent.Driver === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity && this.OnExploreComponentEnable("(摩托车)探索组件OnStart时驾驶位为主控角色"), !0
    }
    OnEnd() {
        super.OnEnd(), this.T7f(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.I7f), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.mOf), this.OnExploreComponentDisable("OnEnd");
        var e = this.Entity.GetComponent(42);
        for (const t of this.MJf) e.EndSkill(t, "(摩托车)探索组件OnEnd");
        return !0
    }
    OnExploreComponentEnable(e) {
        return !!super.OnExploreComponentEnable(e) && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeVisionSkillByTab, this.h5r), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.fyf), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd, this.bJe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharInterruptSkill, this.vgl), this.JKf?.ChangeRouletteActivateStatus(!0), !0)
    }
    OnExploreComponentDisable(e) {
        return !!super.OnExploreComponentDisable(e) && (this.T7f(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeVisionSkillByTab, this.h5r), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.fyf), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd, this.bJe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharInterruptSkill, this.vgl), this.JKf?.ChangeRouletteActivateStatus(!1), !0)
    }
    OnExploreComponentTick() {
        this.b7f(), this.IsLockingTarget && !this.FocusTarget?.Valid && this.CancelLockTarget("FocusTarget is Invalid", !0)
    }
    CheckAllowLevelEventHighlightSkill() {
        return !this.IsLockingTarget
    }
    OnLevelEventHighlightSkillUpdate(e) {
        this.VKf = e;
        var t = this.CurrentIconTagId,
            i = this.CurrentIconHighlightTagId;
        e ? (t && this.TagComponent.HasTag(t) && this.TagComponent.RemoveTag(t), i && this.TagComponent.HasTag(i) && this.TagComponent.RemoveTag(i)) : (t && !this.TagComponent.HasTag(t) && this.TagComponent.AddTag(t), i && !this.TagComponent.HasTag(i) && this.TagComponent.AddTag(i))
    }
    GetSkillIdByCurrentTarget() {
        let e = this.HighlightLogic.GetHighlightSkillId();
        if (0 === e && (this.FocusTargetLegal && this.FocusTarget)) switch (this.FocusTarget?.GetHookInteractConfig()?.Type) {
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
            default:
                e = InputDefine_1.SKILL_ID_MOTORCYCLE_FIX_HOOK
        }
        return e
    }
    TryPullCollection() {
        var e = this.PullingTarget;
        return !!e?.Valid && this.G_f(e)
    }
    G_f(e) {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity,
            i = new Protocol_1.Aki.Protocol.bZm,
            o = (i.r6n = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), i.F4n = MathUtils_1.MathUtils.NumberToLong(e.ServerEntityId), []),
            n = (i.LZm = o, CommonParamById_1.configCommonParamById.GetFloatConfig("MotorcycleBatchPullCollectionRadius") ?? BATCH_PULL_COLLECTION_MAX_RADIUS),
            s = (n > BATCH_PULL_COLLECTION_MAX_RADIUS && Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 79, "(摩托车)探索组件批量拉取采集物范围超过最大限制, 检查配置", ["Radius", n]), CommonParamById_1.configCommonParamById.GetIntConfig("MotorcycleBatchPullCollectionCount") ?? BATCH_PULL_COLLECTION_MAX_NUM);
        s > BATCH_PULL_COLLECTION_MAX_NUM && Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 79, "(摩托车)探索组件批量拉取采集物数量超过最大限制, 检查配置", ["Count", s]), ModelManager_1.ModelManager.CreatureModel?.GetEntitiesInRangeWithLocation(e.HookLocation, n, 7, this.Ioe);
        for (const h of this.Ioe) {
            var r = h.Entity.GetComponent(88);
            if (h.Id === e.Entity.Id) r && !r.PullCollectionWithProgress && ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(t, "200300046", e.HookTransform);
            else if (r && "HookPullSoundBox" !== r.EntityType) {
                if (!(o.length < s)) {
                    Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 79, "(摩托车)探索组件拉取采集物失败, 数量超过限制");
                    break
                }
                o.push(MathUtils_1.MathUtils.NumberToLong(r.ServerEntityId)), ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(t, "200300046", r.HookTransform)
            }
        }
        return Net_1.Net.Call(29187, i, e => {}), e.StartPulledMove()
    }
    T7f() {
        "MotorPullInteract" === this.PullingTarget?.GetHookInteractType() && this.PullingTarget.StopPulledMove(), this.PullingTarget = void 0
    }
    b7f() {
        var e, t;
        ModelManager_1.ModelManager.CameraModel && !this.IsLockingTarget && (this.VKf ? this.SetFocusTarget(void 0) : (this.M7f.TraceDebugEnabled = MotorcycleExploreComponent_1.TraceDebug, this.M7f.DetectBestTargetForMotorcycle(), e = this.M7f.DetectedTargetLegal && this.DetectedTargetLegalOnceFlag, t = this.M7f.DetectedTarget, this.FocusTarget !== t && (this.DetectedTargetLegalOnceFlag = !0), this.FocusTarget === t && this.FocusTargetLegal === e || (this.SetFocusTarget(t, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "(摩托车)探索组件锁定钩锁点", ["PbDataId", t?.Entity.GetComponent(0)?.GetPbDataId()]))))
    }
    OnDetectedTargetChanged() {
        void 0 !== this.FocusTarget && this.FocusTargetLegal ? this.FocusTargetLegal ? this.HandleSkillIconLogic(!0, this.FocusTarget.GetTagId(), "(摩托车)探索组件当前选中的钩锁点有效, 且不需要切换技能") : this.HandleSkillIconLogic(!1, void 0, "(摩托车)探索组件当前选中的钩锁点无效，且不需要切换技能") : this.HandleSkillIconLogic(!1, void 0, "(摩托车)探索组件当前未选中点，且不需要切换技能")
    }
    jXf(e, t) {
        this.HXf || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "(摩托车)探索组件技能结束", ["SkillId", e], ["Reason", t]), this.HXf = !0, this.MJf.delete(e), e === InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION ? (this.PullingTarget?.Valid && this.PullingTarget.OnFixHookSkillEnd(), this.PullingTarget = void 0) : (this.SendHookEndRequest(), this.InteractingTarget?.Valid && this.InteractingTarget.OnFixHookSkillEnd(), this.InteractingTarget = void 0), this.CancelLockTarget("DoSkillEnd", !1), 0 === this.MJf.size && EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity, this.Fm) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "(摩托车)探索组件移除RemoveEntity事件监听", ["SkillId", e]), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity, this.Fm)))
    }
    hig() {
        var e = this.PullingTarget;
        e?.Valid && this.ActorComponent?.IsAutonomousProxy && RoleSceneInteractController_1.RoleSceneInteractController.SendPullCollectionPush(this.Entity, e)
    }
};
MotorcycleExploreComponent.TraceDebug = !1, MotorcycleExploreComponent.EJf = new Set([InputDefine_1.SKILL_ID_MOTORCYCLE_FIX_HOOK, InputDefine_1.SKILL_ID_MOTORCYCLE_CABLE_WAY, InputDefine_1.SKILL_ID_MOTORCYCLE_PILOT_THROW, InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION]), MotorcycleExploreComponent = MotorcycleExploreComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(57)], MotorcycleExploreComponent), exports.MotorcycleExploreComponent = MotorcycleExploreComponent;
//# sourceMappingURL=MotorcycleExploreComponent.js.map