"use strict";
var __decorate = this && this.__decorate || function(t, e, i, s) {
    var o, r = arguments.length,
        h = r < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(o = t[n]) && (h = (r < 3 ? o(h) : 3 < r ? o(e, i, h) : o(e, i)) || h);
    return 3 < r && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FollowShooterComponent = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    Quat_1 = require("../../../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    IComponent_1 = require("../../../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../../../Global"),
    InputController_1 = require("../../../../../../Input/InputController"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    LogReportController_1 = require("../../../../../../Module/LogReport/LogReportController"),
    LogReportDefine_1 = require("../../../../../../Module/LogReport/LogReportDefine"),
    ActorUtils_1 = require("../../../../../../Utils/ActorUtils"),
    GravityUtils_1 = require("../../../../../../Utils/GravityUtils"),
    FollowShooterDrone_1 = require("./FollowShooterDrone"),
    DELAY_DISAPPEAR_MAX_TIME = 5e3,
    lockOnTargetTag = 199201016,
    FOLLOW_SHOOTER_DEBUG_KEY = "FollowShooterComponent";
let FollowShooterComponent = class FollowShooterComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.EIe = void 0, this.tRr = void 0, this.Xte = void 0, this.n$t = void 0, this.Bkf = void 0, this.Bhh = void 0, this.ZY_ = new Map, this.ez_ = new Map, this.tz_ = new Array, this.$af = new Map, this.Waf = new Map, this.YIa = !1, this.VBa = void 0, this.dnm = void 0, this.FollowShooterConfig = void 0, this.LockableCategories = void 0, this.LockOnTarget = void 0, this.jx_ = !1, this.PlayerId = 0, this.IsPossessed = !1, this.IsAutonomousProxy = !1, this.LoadPromise = void 0, this.MaterialControllerHandles = new Set, this.IsWaitingForMaterialController = !1, this.IsEnable = !1, this.xie = () => {
            this.iz_(), this.rz_(), this._rl(), this.kUa()
        }, this.kUa = () => {
            this.CanEnable() ? this.FollowShooterConfig?.AutoEnable && this.SetEnable(!0) : this.SetEnable(!1)
        }, this.M6l = t => {
            this._rl()
        }, this.E6l = t => {
            this._rl()
        }, this.HWf = () => {
            var t, e = this.FollowShooterConfig?.LockOnConfig.CustomBulletTargetKey;
            e && !StringUtils_1.StringUtils.IsNothing(e) && (t = this.LockOnTarget?.deref())?.IsValid() && t.IsA(UE.KuroEntityActor.StaticClass()) && (t = t.EntityId, ModelManager_1.ModelManager.BulletModel.SetEntityIdByCustomKey(this.Entity.Id, e, t))
        }, this.oz_ = t => {
            if (this.Xte) {
                var e = (ModelManager_1.ModelManager.SceneTeamModel?.GetTeamItem(this.PlayerId, {
                        ParamType: 2,
                        IsControl: !0
                    })?.EntityHandle?.Entity)?.GetComponent(215),
                    t = this.ez_.get(t);
                if (t)
                    for (const s of t) {
                        var i = this.ZY_.get(s);
                        i && e?.HasAnyTag(i) ? this.Xte.HasExactTag(s) || this.Xte.AddTag(s) : this.Xte.RemoveTag(s)
                    }
            }
        }, this.Qaf = (t, e) => {
            var i = this.Waf.get(t);
            i && e && this.IsPossessed && (e = ((e = this.EIe?.GetSummonerId()) ? ModelManager_1.ModelManager.CreatureModel.GetEntity(e) : void 0)?.Entity?.CheckGetComponent(1))?.Owner?.IsValid() && this.n$t?.Owner?.IsValid() && (this.n$t.Owner.K2_AttachToActor(e.Owner, void 0, 2, 2, 1, !1), (e = e?.SkeletalMesh)?.IsValid()) && this.FollowShooterConfig?.IsValid() && FollowShooterDrone_1.FollowShooterDrone.SpecificOwnerSceneComponentExecute(this.Entity, this.FollowShooterConfig, i, FollowShooterDrone_1.FollowShooterDrone.AttachToByConfig.bind(FollowShooterDrone_1.FollowShooterDrone, e, t))
        }, this.par = (t, e, i) => {
            0 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(FOLLOW_SHOOTER_DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72, "FollowShooterComponent.OnAddMaterialController", ["Data", t.GetName()], ["UserData", e], ["Handle", i], ["Handles", this.MaterialControllerHandles]), this.IsWaitingForMaterialController && this.MaterialControllerHandles.add(i)
        }, this.var = t => {
            0 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(FOLLOW_SHOOTER_DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72, "FollowShooterComponent.OnRemoveMaterialController", ["Handle", t], ["Handles", this.MaterialControllerHandles]), this.IsWaitingForMaterialController && this.MaterialControllerHandles.delete(t) && 0 === this.MaterialControllerHandles.size && (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(this.Entity, !0, "OnRemoveMaterialController.SetEnable"), this.IsWaitingForMaterialController = !1)
        }
    }
    static get Dependencies() {
        return [41, 215, 3, 312]
    }
    OnInitData(t) {
        return super.OnInitData(t), this.EIe = this.Entity.GetComponent(0), this.PlayerId = this.EIe?.GetPlayerId() ?? 0, this.IsAutonomousProxy = this.PlayerId === ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), this.IsAutonomousProxy && (t = this.EIe?.GetPbEntityInitData())?.ComponentsData && (t = (0, IComponent_1.getComponent)(t.ComponentsData, "FollowShooterComponent")) && (this.LockableCategories = t.LockableCategories, this.Bhh = InputController_1.InputController.CreateInputLayer(5), this.LoadPromise = new CustomPromise_1.CustomPromise, ResourceSystem_1.ResourceSystem.LoadAsync(t.Config, UE.BP_FollowShooterConfig_C, t => {
            this.ResetConfig(t), this.LoadPromise?.SetResult(), this.LoadPromise = void 0
        })), !0
    }
    OnStart() {
        return super.OnStart(), this.IsAutonomousProxy && (this.tRr = this.Entity.GetComponent(41), this.Xte = this.Entity.GetComponent(215), this.n$t = this.Entity.GetComponent(3), this.Bkf = this.Entity.GetComponent(312), this.Bhh?.Start(this), this.dnm = new Map, this.FollowShooterConfig && this.zaf(this.FollowShooterConfig.LockOnConfig), this.n$t?.Actor.CharRenderingComponent) && (EventSystem_1.EventSystem.AddWithTarget(this.n$t.Actor.CharRenderingComponent, EventDefine_1.EEventName.OnAddMaterialController, this.par), EventSystem_1.EventSystem.AddWithTarget(this.n$t.Actor.CharRenderingComponent, EventDefine_1.EEventName.OnRemoveMaterialController, this.var)), !0
    }
    OnEnd() {
        this.UnPossessed(), this.VBa?.Remove(), this.VBa = void 0, this.Bhh && (InputController_1.InputController.RemoveInputLayer(this.Bhh), this.Bhh.Clear(), this.Bhh = void 0), this.dnm?.clear(), this.dnm = void 0;
        for (const t of this.$af.values()) t.EndTask();
        return this.$af.clear(), this.Waf.clear(), this.MaterialControllerHandles.clear(), this.IsWaitingForMaterialController = !1, this.n$t?.Actor.CharRenderingComponent && (EventSystem_1.EventSystem.HasWithTarget(this.n$t.Actor.CharRenderingComponent, EventDefine_1.EEventName.OnAddMaterialController, this.par) && EventSystem_1.EventSystem.RemoveWithTarget(this.n$t.Actor.CharRenderingComponent, EventDefine_1.EEventName.OnAddMaterialController, this.par), EventSystem_1.EventSystem.HasWithTarget(this.n$t.Actor.CharRenderingComponent, EventDefine_1.EEventName.OnRemoveMaterialController, this.var)) && EventSystem_1.EventSystem.RemoveWithTarget(this.n$t.Actor.CharRenderingComponent, EventDefine_1.EEventName.OnRemoveMaterialController, this.var), this.tRr = void 0, this.Xte = void 0, this.n$t = void 0, this.Bkf = void 0, this.PlayerId = 0, this.IsAutonomousProxy = !1, this.LoadPromise?.SetResult(), this.LoadPromise = void 0, this.IsEnable = !1, super.OnEnd()
    }
    OnTick(t) {
        var e = this.Bkf?.SelfCenterTimeDilation ?? 1;
        this.Pxl(e * t), this.T_e(e * t)
    }
    GetEnable() {
        return this.IsEnable
    }
    SetEnable(t) {
        if (this.FollowShooterConfig && this.IsAutonomousProxy && this.GetEnable() !== t)
            if (t) {
                if (this.CanEnable()) {
                    this.VBa?.Remove(), this.VBa = void 0, this.MaterialControllerHandles.clear(), this.IsEnable = !0, this.FollowShooterConfig.SetEntityEnableAfterMaterialController ? this.IsWaitingForMaterialController = !0 : ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(this.Entity, !0, "FollowShooterComponent.SetEnable"), this._rl();
                    for (let t = 0; t < this.FollowShooterConfig.AddTagsWhenEnable.Num(); ++t) {
                        var e = this.FollowShooterConfig.AddTagsWhenEnable.Get(t);
                        this.Xte?.AddTag(e.TagId), ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(this.PlayerId, e.TagId)
                    }
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, !0)
                }
            } else {
                this.Bhh && InputController_1.InputController.RemoveInputLayer(this.Bhh);
                for (let t = 0; t < this.FollowShooterConfig.AddTagsWhenEnable.Num(); ++t) {
                    var i = this.FollowShooterConfig.AddTagsWhenEnable.Get(t);
                    this.Xte?.RemoveTag(i.TagId), ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(this.PlayerId, i.TagId)
                }
                this.LockOnTarget = void 0, this.JIa(), this.YIa = !1, this.IsWaitingForMaterialController = !1, this.MaterialControllerHandles.clear(), this.IsEnable = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, !1), this.jx_ && (this.Xte?.RemoveTag(lockOnTargetTag), this.jx_ = !1), this.FollowShooterConfig && 0 < this.FollowShooterConfig.DelayDisappearMillisecond && this.FollowShooterConfig.DelayDisappearMillisecond <= DELAY_DISAPPEAR_MAX_TIME ? this.VBa || (this.VBa = TimerSystem_1.TimerSystem.Delay(() => {
                    this.VBa = void 0, ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(this.Entity, !1, "FollowShooterComponent.SetEnable")
                }, this.FollowShooterConfig.DelayDisappearMillisecond)) : ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(this.Entity, !1, "FollowShooterComponent.SetEnable")
            }
    }
    CanEnable() {
        if (1 !== ModelManager_1.ModelManager.SceneTeamModel.CurrentGroupType) return !1;
        if (!this.FollowShooterConfig) return !1;
        var e = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(215);
        if (!e) return !1;
        for (let t = 0; t < this.FollowShooterConfig.DisableWhenCurrentRoleHasTags.Num(); ++t) {
            var i = this.FollowShooterConfig.DisableWhenCurrentRoleHasTags.Get(t);
            if (e.HasTag(i.TagId)) return !1
        }
        return !0
    }
    Possessed() {
        if (this.FollowShooterConfig && this.IsAutonomousProxy && !this.IsPossessed) {
            this.IsPossessed = !0;
            for (let t = 0; t < this.FollowShooterConfig.AddTagsToPlayerWhenPossess.Num(); t++) {
                var e = this.FollowShooterConfig.AddTagsToPlayerWhenPossess.Get(t);
                ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(this.PlayerId, e.TagId)
            }
            this.tjc(), this.ijc(), this.iz_(), this.rz_(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeMode, this.kUa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateTeamGroupType, this.kUa), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.PreBulletCreateFromAnimNotify, this.HWf), this.FollowShooterConfig?.AutoEnable && this.SetEnable(!0);
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id);
            t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerFollowerPossessed, t)
        }
    }
    UnPossessed() {
        if (this.FollowShooterConfig && this.IsAutonomousProxy && this.IsPossessed) {
            this.IsPossessed = !1;
            for (let t = 0; t < this.FollowShooterConfig.AddTagsToPlayerWhenPossess.Num(); t++) {
                var e = this.FollowShooterConfig.AddTagsToPlayerWhenPossess.Get(t);
                ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(this.PlayerId, e.TagId)
            }
            this.SetEnable(!1), this.nz_(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeMode, this.kUa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateTeamGroupType, this.kUa), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.PreBulletCreateFromAnimNotify, this.HWf), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed)
        }
    }
    yUf(t) {
        this.ResetConfig(t);
        t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id);
        t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerFollowerConfigChanged, t)
    }
    ReloadConfig(t) {
        t = ResourceSystem_1.ResourceSystem.Load(t, UE.BP_FollowShooterConfig_C);
        t?.IsValid() && this.yUf(t)
    }
    async AsyncReloadConfig(t) {
        const e = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.BP_FollowShooterConfig_C, t => {
            e.SetResult(t)
        });
        t = await e.Promise;
        if (t?.IsValid()) return this.yUf(t), t
    }
    ResetConfig(e) {
        if (e?.IsValid()) {
            this.FollowShooterConfig = e, this.Bhh?.ClearInputActions();
            for (let t = 0; t < e.NeedInputActions.Num(); t++) {
                var i = e.NeedInputActions.Get(t),
                    s = i.State;
                this.Bhh?.RegisterInputAction([i.Action, s])
            }
            this.ZY_.clear(), this.ez_.clear(), this.iz_();
            var o = e.AddTagsWhenCurrentRoleHasAnyTags;
            for (let t = 0; t < o.Num(); t++) {
                var r = o.GetKey(t),
                    h = o.Get(r)?.GameplayTags;
                if (h) {
                    var n = new Set,
                        l = r.TagId;
                    this.ZY_.set(l, n);
                    for (let e = 0; e < h.Num(); e++) {
                        var a = h.Get(e).TagId;
                        n.add(a);
                        let t = this.ez_.get(a);
                        t || (t = new Set, this.ez_.set(a, t)), t.add(l)
                    }
                }
            }
            this.zaf(e.LockOnConfig)
        }
    }
    tjc() {
        if (this.n$t && this.FollowShooterConfig) {
            let t = void 0;
            var e;
            0 === this.FollowShooterConfig.BornTransform.OffsetTargetType ? t = this.n$t : 1 === this.FollowShooterConfig.BornTransform.OffsetTargetType && (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(1)), t?.Valid && ((e = Vector_1.Vector.Create()).FromUeVector(t.ActorTransform.TransformPositionNoScale(new UE.VectorDouble(this.FollowShooterConfig.BornTransform.Offset))), this.n$t.SetActorLocation(e.ToUeVector(), "UpdateBornPosition", !1))
        }
    }
    ijc() {
        if (this.FollowShooterConfig && 0 !== this.FollowShooterConfig.BornTransform.RotateType && this.n$t) {
            var t, e = this.Entity.GetComponent(46),
                i = e ? e.GravityUp : Vector_1.Vector.UpVectorProxy,
                s = Rotator_1.Rotator.Create();
            if (1 === this.FollowShooterConfig.BornTransform.RotateType) {
                var o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(1);
                if (!o?.Valid) return;
                s.DeepCopy(o.ActorRotationProxy)
            } else 2 === this.FollowShooterConfig.BornTransform.RotateType && (o = Vector_1.Vector.Create(), r = Vector_1.Vector.Create(), t = Vector_1.Vector.Create(), o.FromUeVector(Global_1.Global.CharacterCameraManager.D_GetCameraLocation()), r.FromUeVector(Global_1.Global.CharacterCameraManager.GetActorForwardVector()), o.AdditionEqual(r.MultiplyEqual(this.FollowShooterConfig.BornTransform.RotateCameraDistance)), t.DeepCopy(o), t.Subtraction(this.n$t.ActorLocationProxy, t), MathUtils_1.MathUtils.LookRotationForwardFirst(t, i, s));
            var r = Quat_1.Quat.Create(),
                h = Rotator_1.Rotator.Create(),
                n = Rotator_1.Rotator.Create(),
                o = !e || e.IsStandardGravity;
            o ? (h.DeepCopy(s), n.DeepCopy(this.n$t.ActorRotationProxy)) : (Quat_1.Quat.FindBetween(Vector_1.Vector.UpVectorProxy, i, r), GravityUtils_1.GravityUtils.GetRotatorInNormal(s, r, h), GravityUtils_1.GravityUtils.GetRotatorInNormal(this.n$t.ActorRotationProxy, r, n));
            for (let t = 0; t < this.FollowShooterConfig.BornTransform.RotateInvalidAxis.Num(); ++t) {
                var l = this.FollowShooterConfig.BornTransform.RotateInvalidAxis.Get(t);
                0 === l ? h.Roll = n.Roll : 1 === l ? h.Pitch = n.Pitch : 2 === l && (h.Yaw = n.Yaw)
            }
            o ? s.DeepCopy(h) : (r.Inverse(r), GravityUtils_1.GravityUtils.GetRotatorInGravity(h, r, s)), this.n$t.SetActorRotation(s.ToUeRotator(), "UpdateBornRotation", !1)
        }
    }
    rz_() {
        if (this.Xte) {
            var t, e, i = (ModelManager_1.ModelManager.SceneTeamModel?.GetTeamItem(this.PlayerId, {
                ParamType: 2,
                IsControl: !0
            })?.EntityHandle?.Entity)?.GetComponent(215);
            for ([t, e] of this.ZY_) i?.HasAnyTag(e) ? this.Xte.HasExactTag(t) || this.Xte.AddTag(t) : this.Xte.RemoveTag(t)
        }
    }
    zaf(e) {
        if (this.Xte && this.n$t && this.n$t.Owner?.IsValid()) {
            for (const t of this.$af.values()) t.EndTask();
            this.$af.clear(), this.Waf.clear();
            for (let t = 0; t < e.ArrayAutoAimConfig.Num(); t++) {
                var i = e.ArrayAutoAimConfig.Get(t);
                for (let t = 0; t < i.MapAttachToFollowingWhileHasTag.Num(); t++) {
                    var s = i.MapAttachToFollowingWhileHasTag.GetKey(t),
                        o = i.ShouldAimAtLockOnTargetName;
                    !FNameUtil_1.FNameUtil.IsNothing(o) && s && (o = s.TagId, this.Xte.HasTagAddOrRemoveListener(o, this.Qaf) || (s = this.Xte.ListenForTagAddOrRemove(o, this.Qaf)) && (this.$af.set(o, s), this.Waf.set(o, i.ShouldAimAtLockOnTargetName)))
                }
            }
        }
    }
    iz_() {
        if (this.FollowShooterConfig) {
            this.nz_();
            var e = (ModelManager_1.ModelManager.SceneTeamModel?.GetTeamItem(this.PlayerId, {
                ParamType: 2,
                IsControl: !0
            })?.EntityHandle?.Entity)?.GetComponent(215);
            if (e) {
                for (let t = 0; t < this.FollowShooterConfig.DisableWhenCurrentRoleHasTags.Num(); ++t) {
                    var i = this.FollowShooterConfig.DisableWhenCurrentRoleHasTags.Get(t),
                        i = e.ListenForTagAddOrRemove(i.TagId, this.kUa);
                    i && this.tz_.push(i)
                }
                for (const s of this.ez_.keys()) {
                    var t = e.ListenForTagAddOrRemove(s, this.oz_);
                    t && this.tz_.push(t)
                }
            }
        }
    }
    nz_() {
        for (const t of this.tz_) t.EndTask();
        this.tz_.length = 0
    }
    _rl() {
        if (this.GetEnable() && this.Bhh) {
            InputController_1.InputController.RemoveInputLayer(this.Bhh);
            var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
            let t = e?.Id;
            e = e?.Entity?.CheckGetComponent(242);
            (t = e && e.VehicleEntity?.Valid && e.VehicleEntity.GetComponent(264) ? e.VehicleEntity?.Id : t) && InputController_1.InputController.AddInputLayer(t, this.Bhh)
        }
    }
    ExecuteCommand(t) {
        var e;
        t && 1 === t.CommandType && (t = t.IntValue, e = this.LockOnTarget?.deref(), e = ActorUtils_1.ActorUtils.GetEntityByActor(e, !1), this.tRr.BeginSkillAsync(t, {
            Reason: "Follower Begin Skill",
            Target: e?.Entity
        }), this.YIa = !0)
    }
    JIa() {
        if (this.FollowShooterConfig?.NeedUploadData) {
            var e = new LogReportDefine_1.FollowShooterUseLogData;
            let t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(1)?.ActorLocationProxy;
            (t = t || this.n$t?.ActorLocationProxy) && (e.i_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.AreaId, e.i_father_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.Father, e.f_pos_x = t.X, e.f_pos_y = t.Y, e.f_pos_z = t.Z, e.i_has_target = this.YIa ? 1 : 0, LogReportController_1.LogReportController.UnitLogReport(e))
        }
    }
    Pxl(t) {
        this.GetEnable() && (this.LockOnTarget && !this.jx_ ? (this.Xte?.AddTag(lockOnTargetTag), this.jx_ = !0) : !this.LockOnTarget && this.jx_ && (this.Xte?.RemoveTag(lockOnTargetTag), this.jx_ = !1))
    }
    T_e(t) {
        var e;
        this.GetEnable() && this.FollowShooterConfig?.IsValid() && this.dnm && ((e = this.LockOnTarget?.deref())?.IsValid() ? FollowShooterDrone_1.FollowShooterDrone.UpdateRotationToAimAtLockOnTarget(this.Entity, e, this.dnm, this.FollowShooterConfig, t) : (e = this.n$t?.ActorGravityDirectProxy.MultiplyEqual(-1).ToUeVectorOld(), FollowShooterDrone_1.FollowShooterDrone.UpdateRotationToCameraForward(this.Entity, e ?? Vector_1.Vector.UpVector, this.FollowShooterConfig, t)))
    }
};
FollowShooterComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(234)], FollowShooterComponent), exports.FollowShooterComponent = FollowShooterComponent;
//# sourceMappingURL=FollowShooterComponent.js.map