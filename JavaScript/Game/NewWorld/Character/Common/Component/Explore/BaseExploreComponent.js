"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o) {
    var s, r = arguments.length,
        h = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, o);
    else
        for (var n = t.length - 1; 0 <= n; n--)(s = t[n]) && (h = (r < 3 ? s(h) : 3 < r ? s(e, i, h) : s(e, i)) ||
            h);
    return 3 < r && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BaseExploreComponent = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RoleSceneInteractController_1 = require("../../../../../Module/CombatMessage/RoleSceneInteractController"),
    FixHookClientLevelEventExecutor_1 = require("./FixHookClientLevelEventExecutor"),
    HighlightExploreSkillLogic_1 = require("./HighlightExploreSkillLogic");
let BaseExploreComponent = class BaseExploreComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComponent = void 0, this.SkillComponent = void 0, this.TagComponent =
            void 0, this.HighlightLogic = void 0, this.CurrentIconTagId = void 0, this
            .CurrentIconHighlightTagId = void 0, this.LevelEventLightingSkill = !1, this.Tug = void 0, this
            .InteractingTargetEntityId = void 0, this.FocusTargetInternal = void 0, this
            .FocusTargetLegalExceptSkill = !1, this.FocusTargetLegalInternal = !1, this
            .SimulateInteractingTarget = void 0, this.SimulateInteractingTargetLocation = void 0, this
            .SyncEnabled = !0, this.IsHookEndByInterrupt = !1, this.LogKey = "", this
            .ExploreComponentEnabled = !1, this.PendingHighlightSkill = void 0, this.IsLockingTarget = !1
    }
    get InteractingTarget() {
        return this.Tug
    }
    set InteractingTarget(t) {
        this.Tug?.Valid && t !== this.Tug && this.Tug.ChangeHookPointState(0), this.Tug = t, this
            .InteractingTargetEntityId = t?.Entity.Id
    }
    get FocusTarget() {
        return this.FocusTargetInternal
    }
    set FocusTarget(t) {
        this.FocusTargetInternal = t
    }
    get FocusTargetLegal() {
        return this.FocusTargetLegalInternal
    }
    set FocusTargetLegal(t) {
        this.FocusTargetLegalInternal = t
    }
    static get Dependencies() {
        return [1, 44, 221]
    }
    OnStart() {
        return this.ActorComponent = this.Entity.GetComponent(1), this.SkillComponent = this.Entity
            .GetComponent(44), this.TagComponent = this.Entity.GetComponent(221), this.CheckDisableComponent() ?
            this.Disable("CheckDisableComponent") : Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79,
                this.LogKey + "OnExploreComponentStart", ["ClientEntityId", this.Entity.Id], [
                    "PendingHighlightSkill", !!this.PendingHighlightSkill
                ]), !0
    }
    CheckDisableComponent() {
        return !1
    }
    OnEnd() {
        return this.CheckDisableComponent() || (this.HighlightLogic?.Dispose(), this.HighlightLogic = void 0), !
            0
    }
    OnTick(t) {
        this.ExploreComponentEnabled && this.OnExploreComponentTick(t)
    }
    OnExploreComponentEnable(t) {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, this.LogKey +
            "OnExploreComponentEnable", ["EntityId", this.Entity.Id], ["ExploreComponentEnabled", this
                .ExploreComponentEnabled
            ], ["Reason", t]), !this.ExploreComponentEnabled && (ModelManager_1.ModelManager.ExploreModel
            .RegisterExploreComponent(this), this.ExploreComponentEnabled = !0, this.InitHighlightHandle(),
            !0)
    }
    OnExploreComponentDisable(t) {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, this.LogKey +
            "OnExploreComponentDisable", ["EntityId", this.Entity.Id], ["ExploreComponentEnabled", this
                .ExploreComponentEnabled
            ], ["Reason", t]), !(!this.ExploreComponentEnabled || (this.InteractingTarget
            ?.ChangeHookPointState(0), this.SendHookEndRequest(this.InteractingTarget), this
            .InteractingTarget = void 0, this.CancelLockTarget("OnExploreComponentDisable", !0), this
            .ExploreComponentEnabled = !1))
    }
    OnExploreComponentTick(t) {}
    OnDetectedTargetChanged(t) {}
    ForceLockTarget(t, e) {
        return t?.Valid ? t === this.InteractingTarget ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character",
            79, this.LogKey + "锁定目标失败, 锁定目标和当前正在交互的目标相同", ["Reason", e]), !1) : (Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Character", 79, this.LogKey + "锁定目标", ["TargetEntityConfigId", t
                ?.EntityConfigId], ["Reason", e]), this.IsLockingTarget = !0, this
            .FocusTargetLegalExceptSkill = !0, this.SetFocusTarget(t, !0), !0) : (Log_1.Log.CheckWarn() &&
            Log_1.Log.Warn("Character", 79, this.LogKey + "锁定目标失败, 钩锁点实体不合法", ["EntityConfigId", t
                ?.EntityConfigId
            ], ["Reason", e]), !1)
    }
    CancelLockTarget(t, e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, this.LogKey + "取消目标锁定", ["Reason", t]), this
            .IsLockingTarget = !1, e && this.SetFocusTarget(void 0)
    }
    SetFocusTarget(t, e = !0) {
        var i = this.FocusTarget;
        this.FocusTargetLegal = !!t?.Valid && e, this.FocusTarget = t, Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "Character", 79, this.LogKey + "设置当前交互目标", ["TargetEntityConfigId", t?.EntityConfigId], [
                "TargetLegal", !!t?.Valid && e
            ], ["Type", t?.Valid ? t.GetHookInteractType() : "None"]), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.ExploreComponentTargetChanged), this.OnDetectedTargetChanged(i)
    }
    GetInteractingTargetLocation() {
        return this.ActorComponent?.IsAutonomousProxy ? this.InteractingTarget?.HookLocation : this
            .SimulateInteractingTarget?.HookLocation ?? this.SimulateInteractingTargetLocation
    }
    InitHighlightHandle() {
        this.HighlightLogic ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, this.LogKey +
            "高亮模块已经完成初始化", ["ClientEntityId", this.Entity.Id]) : (this.HighlightLogic =
            new HighlightExploreSkillLogic_1.HighlightExploreSkillLogic, this.HighlightLogic.Init(this),
            this.PendingHighlightSkill?.(), this.PendingHighlightSkill = void 0)
    }
    ShowHighlightExploreSkill(t, e, i, o, s, r, h) {
        this.HighlightLogic ? this.HighlightLogic.ShowHighlightExploreSkill(t, e, i, o, s, r, h) : (Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("Character", 79, this.LogKey +
                "尝试高亮探索技能时, 组件还未初始化完成, 缓存高亮操作, 考虑修改配置", ["ClientEntityId", this.Entity.Id], [
                    "ExploreToolId", t
                ], ["Duration", e]), this.PendingHighlightSkill = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, this.LogKey + "执行缓存的高亮操作", [
                    "ClientEntityId", this.Entity.Id
                ], ["ExploreToolId", t], ["Duration", e]), this.ShowHighlightExploreSkill(t, e, i, o, s,
                    r, h)
            })
    }
    HideHighlightExploreSkill() {
        this.HighlightLogic ? this.HighlightLogic.HideHighlightExploreSkill() : (Log_1.Log.CheckWarn() && Log_1
            .Log.Warn("Character", 79, this.LogKey + "尝试取消探索技能高亮时, 组件还未初始化完成, 考虑修改配置", ["ClientEntityId",
                this.Entity.Id
            ], ["PendingHighlightSkill", void 0 !== this.PendingHighlightSkill]), this
            .PendingHighlightSkill = void 0)
    }
    GetHighlightSkillId() {
        return this.HighlightLogic?.GetHighlightSkillId()
    }
    GetHighlightExploreToolId() {
        return this.HighlightLogic?.GetHighlightExploreToolId()
    }
    HandleSkillIconLogic(t, e) {
        var i = this.FocusTarget?.GetTagId(),
            o = this.FocusTarget?.GetHighlightTagId();
        this.LevelEventLightingSkill ? (this.CurrentIconTagId = i, this.CurrentIconHighlightTagId = o) : (this
            .UpdateHookIconTag(t, i, e), this.UpdateHookIconHighlightTag(t, o))
    }
    CheckAllowLevelEventHighlightSkill() {
        return !0
    }
    OnLevelEventHighlightSkillUpdate(t) {}
    UpdateHookIconTag(t, e, i) {
        var o = this.CurrentIconTagId;
        t ? (o && e !== o && this.TagComponent.HasTag(o) && (this.TagComponent.RemoveTag(o), Log_1.Log
            .CheckInfo()) && Log_1.Log.Info("Character", 79, this.LogKey + "添加定点钩索可用标签时删除旧的定点钩索标签", [
            "Reason", i
        ], ["EntityId", this.Entity.Id], ["OldTag", GameplayTagUtils_1.GameplayTagUtils
            .GetNameByTagId(o)
        ]), e && !this.TagComponent.HasTag(e) && (this.TagComponent.AddTag(e), this.CurrentIconTagId =
            e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Character", 79, this.LogKey + "添加定点钩索可用标签", [
            "Reason", i
        ], ["EntityId", this.Entity.Id], ["Tag", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(
            e)])) : this.CurrentIconTagId && this.TagComponent.HasTag(this.CurrentIconTagId) && (this
            .TagComponent.RemoveTag(this.CurrentIconTagId), this.CurrentIconTagId = void 0, Log_1.Log
            .CheckInfo()) && Log_1.Log.Info("Character", 79, this.LogKey + "删除定点钩索可用标签", ["Reason", i], [
            "EntityId", this.Entity.Id
        ], ["OldTag", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(o)])
    }
    UpdateHookIconHighlightTag(t, e) {
        var i = this.CurrentIconHighlightTagId;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, this.LogKey + "更新按钮高亮Tag", ["Add", t], [
            "EntityId", this.Entity.Id
        ], ["CurrentIconHighlightTagId", this.CurrentIconHighlightTagId], ["TryAddTagId", e], ["HasTag",
            e && this.TagComponent.HasTag(e)
        ]), 0 !== i && (t ? (i && e !== i && this.TagComponent.HasTag(i) && this.TagComponent.RemoveTag(i),
                e && !this.TagComponent.HasTag(e) && (this.TagComponent.AddTag(e), this
                    .CurrentIconHighlightTagId = e)) : this.CurrentIconHighlightTagId && this.TagComponent
            .HasTag(this.CurrentIconHighlightTagId) && (this.TagComponent.RemoveTag(this
                .CurrentIconHighlightTagId), this.CurrentIconHighlightTagId = void 0))
    }
    SendHookMovePush() {
        var t = this.InteractingTarget;
        t?.Valid && this.ActorComponent.IsAutonomousProxy && RoleSceneInteractController_1
            .RoleSceneInteractController.SendHookMovePush(this.Entity, t)
    }
    SendHookTargetRequest(e, i) {
        var t;
        e?.Valid && this.ActorComponent.IsAutonomousProxy && ((t = Protocol_1.Aki.Protocol.dms.create())
            .F4n = MathUtils_1.MathUtils.NumberToLong(e.Entity.GetComponent(0)
                .GetCreatureDataId()), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, this
                .LogKey + "SendHookTargetRequest", ["EntityConfigId", e.EntityConfigId]),
            FixHookClientLevelEventExecutor_1.FixHookClientLevelEventExecutor.ExecuteHookActions(0, e),
            Net_1.Net.Call(19182, t, t => {
                switch (t?.Q4n) {
                    case Protocol_1.Aki.Protocol.Q4n.KRs:
                    case Protocol_1.Aki.Protocol.Q4n.Proto_HookLockPointLocked:
                    case Protocol_1.Aki.Protocol.Q4n.Proto_HookLockPointConditionNotMet:
                        break;
                    case Protocol_1.Aki.Protocol.Q4n.Proto_ErrSceneEntityNotExist:
                        Log_1.Log.CheckError() && Log_1.Log.Error("Character", 79,
                            "SendHookTargetRequest错误, 钩锁点不存在", ["EntityConfigId", e.EntityConfigId],
                            ["ServerEntityId", e.ServerEntityId]);
                        break;
                    default:
                        Log_1.Log.CheckError() && Log_1.Log.Error("Character", 79,
                            "SendHookTargetRequest错误", ["EntityConfigId", e.EntityConfigId], [
                                "ServerEntityId", e.ServerEntityId
                            ], ["Q4n", t?.Q4n])
                }
                t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && i?.()
            }))
    }
    SendHookEndRequest(t) {
        if (t?.Valid && this.ActorComponent.IsAutonomousProxy) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, this.LogKey + "SendHookEndRequest", [
                "EntityConfigId", t.EntityConfigId
            ]);
            var e = t.Entity.GetComponent(0)
                .GetCreatureDataId();
            const i = Protocol_1.Aki.Protocol.DC_.create();
            if (i.F4n = MathUtils_1.MathUtils.NumberToLong(e), i.Zlh = this.IsHookEndByInterrupt ? Protocol_1
                .Aki.Protocol.Zlh.Proto_Midway : Protocol_1.Aki.Protocol.Zlh.Proto_Endpoint,
                FixHookClientLevelEventExecutor_1.FixHookClientLevelEventExecutor.ExecuteHookActions(this
                    .IsHookEndByInterrupt ? 1 : 2, t), Net_1.Net.Call(29303, i, t => {}), t
                .WillBeDestroyedAfterHook) {
                const i = Protocol_1.Aki.Protocol.Wgs.create();
                i.F4n = MathUtils_1.MathUtils.NumberToLong(e), Net_1.Net.Call(20887, i, t => {})
            } else t.WillBeHideAfterHook && ControllerHolder_1.ControllerHolder.CreatureController
                .SetEntityEnable(t.Entity, !1, this.LogKey + "SendHookEndRequest", !0)
        }
    }
};
BaseExploreComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(59)], BaseExploreComponent), exports
    .BaseExploreComponent = BaseExploreComponent;
//# sourceMappingURL=BaseExploreComponent.js.map
