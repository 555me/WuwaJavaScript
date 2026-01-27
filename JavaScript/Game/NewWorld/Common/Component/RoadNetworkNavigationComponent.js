"use strict";
var RoadNetworkNavigationComponent_1, __decorate = this && this.__decorate || function(t, e, i, s) {
    var h, o = arguments.length,
        r = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(h = t[n]) && (r = (o < 3 ? h(r) : 3 < o ? h(e, i, r) : h(e, i)) || r);
    return 3 < o && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoadNetworkNavigationComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    EffectContext_1 = require("../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    VehicleStreamDefine_1 = require("../../../Module/VehicleStream/VehicleStreamDefine"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    MIN_BUFFER_TIME_LENGTH = .02,
    MAX_BUFFER_TIME_LENGTH = 6e4,
    BLINK_MOVE_MIN_TIME = 4,
    HIT_INTERVAL = 3e3,
    COMMON_CONTEXT = "RoadNetworkNavigationComponent",
    INIT_VISIBLE_DISTANCE = 2e3;
let RoadNetworkNavigationComponent = RoadNetworkNavigationComponent_1 = class RoadNetworkNavigationComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.u1t = void 0, this.n$t = void 0, this.Nln = void 0, this.emn = void 0, this.Heg = void 0, this.jeg = void 0, this.wDe = 0, this.Wpo = 0, this._Af = !1, this.b1n = !1, this.ujf = !1, this.mXf = !1, this.$eg = !1, this.Weg = !1, this.Lo = void 0, this.mGf = void 0, this.cjf = void 0, this.jUn = 0, this.FY1 = 0, this.wY = 0, this.Qeg = 1, this.Keg = 0, this.djf = Transform_1.Transform.Create(), this.mjf = void 0, this.E$f = -1, this.I$f = void 0, this.vtg = void 0, this.GQf = new Map, this.fjf = t => {
            var e = this.GetVehicleTeamMember();
            e && (e.OnForceTick(t), this.IsTickOnPreMove()) && (this.Weg && 1 !== this.Qeg ? (this.Keg += t, ++this.wY % this.Qeg == 0 && (e.OnTick(0, this.Keg, this.Qeg), this.Keg = 0)) : e.OnTick(0, t, 1))
        }, this.ytg = () => {
            var t = this.Stg();
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "车流载具预制体:加载完毕", ["CreatureDataId", this.Wpo], ["PlayerInInitLocation", !t]), t ? this.Mtg() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "车流载具预制体:玩家在出生范围", ["CreatureDataId", this.Wpo]), this.vtg = TimerSystem_1.TimerSystem.Forever(this.Etg, 1e3))
        }, this.Etg = () => {
            this.Stg() && (TimerSystem_1.TimerSystem.Has(this.vtg) && TimerSystem_1.TimerSystem.Remove(this.vtg), Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "车流载具预制体:玩家离开出生范围", ["CreatureDataId", this.Wpo]), this.Mtg())
        }, this.cDm = () => {
            this.n$t?.SetupSceneInteractionWhenLoadCompleted(), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(this.Entity, !0, COMMON_CONTEXT), this.$eg = this.GetShowActor()?.WasRecentlyRenderedOnScreen() ?? !1;
            var t = this.n$t?.GetInteractionSkeletalMeshActor(),
                e = (this.emn = t?.SkeletalMeshComponent, this.Entity.GetComponent(89)),
                e = (e && e.SetRangeActorParent(t, !1, FNameUtil_1.FNameUtil.GetDynamicFName("BoostPad")), this.LaunchVehicle());
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "车流载具预制体:显示", ["CreatureDataId", this.Wpo], ["RecentlyRenderedOnScreen", this.$eg], ["LaunchSuccess", e]), e && this.Nln?.SetEnableMovementSync(!0, "RoadNetworkNavigationComponent Enable")
        }, this.FQf = t => {
            this.FFm && (t ? this.HasModelBuffer() && this.NQf(!1, 2) : this.NQf(!0, 2))
        }, this.fXf = t => {
            if (t.size)
                for (const e of t)
                    if (e === this.emn) return this.mXf = !0, void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "OnMotorcycleBaseMovementChanged", ["CreatureDataId", this.Wpo], ["baseMovement", e]));
            this.mXf = !1
        }, this.M6l = t => {
            t.VehicleEntity && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && EventSystem_1.EventSystem.AddWithTarget(t.VehicleEntity, EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.fXf)
        }, this.E6l = t => {
            t.VehicleEntity && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && EventSystem_1.EventSystem.RemoveWithTarget(t.VehicleEntity, EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.fXf)
        }, this.Ohn = () => {
            this.b1n = !0, this.emn?.SetCollisionEnabled(3), this.emn?.OnComponentHit.Add(this.OnComponentHit);
            var t = this.GetVehicleTeamMember();
            t && t.OnEnterPlayerRange()
        }, this.Fhn = () => {
            this.b1n = !1, this.emn?.SetCollisionEnabled(0), this.emn?.OnComponentHit.Remove(this.OnComponentHit);
            var t = this.GetVehicleTeamMember();
            t && t.OnLeavePlayerRange()
        }, this.OnComponentHit = (t, e, i, s, h) => {
            var o = this.gjf();
            !o || e !== o || TimeUtil_1.TimeUtil.GetServerTimeStamp() - this.FY1 < HIT_INTERVAL || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "摩托碰撞车流载具", ["CreatureDataId", this.Wpo], ["otherActor", e?.GetName()], ["IsPlayerStandOn", this.ujf]), this.FY1 = TimeUtil_1.TimeUtil.GetServerTimeStamp(), o = 201106, 0 === ModelManager_1.ModelManager.AchievementModel.GetAchievementData(o)?.GetFinishState() && ControllerHolder_1.ControllerHolder.AchievementController.RequestAchievementFinish(o), ModelManager_1.ModelManager.VehicleStreamModel.EnableDebug && UE.KismetSystemLibrary.DrawDebugSphere(t, h.ImpactPoint, 15, 12, ColorUtils_1.ColorUtils.LinearYellow, 1), this.cjf && (e = "[RoadNetworkNavigationComponent]", this.jUn && EffectSystem_1.EffectSystem.StopEffectById(this.jUn, e, !1), o = UE.KismetMathLibrary.WD_LocalToWorld(GlobalData_1.GlobalData.World, h.ImpactPoint), this.djf.SetLocation(o), this.jUn = this.hst(this.cjf, this.djf.ToUeTransform(), e)))
        }, this.OnEntityWasRecentlyRenderedOnScreenChange = t => {
            (this.$eg = t) || (this.Weg = !0, this.Keg = 0)
        }, this.FFm = void 0, this.OutTransformOffsetRef = (0, puerts_1.$ref)(void 0)
    }
    get SkeletalMeshComponentToWorld() {
        return this.E$f < Time_1.Time.Frame && this.emn?.IsValid() && (this.E$f = Time_1.Time.Frame, this.I$f = this.emn.D_K2_GetComponentToWorld()), this.I$f
    }
    OnInitData(t) {
        var e = t.GetParam(RoadNetworkNavigationComponent_1)[0],
            e = (this.Lo = e, this.Lo.ObstacleConfig.ExtraObstacleDetectionRange),
            e = ("Box" === e?.Type && (this.mGf = e), this.cjf = this.Lo.BasicConfig.HitEffect, this.mjf = new EffectContext_1.EffectContext(this.Entity.Id), this.wDe = t.PbDataId, this.Wpo = t.CreatureDataId, this.u1t = this.Entity.GetComponent(0), this.Nln = this.Entity.GetComponent(167), this.n$t = this.Entity.GetComponent(212), this.Heg = this.Entity.GetComponent(130), this.u1t.ComponentDataMap.get("bwm")?.bwm?.Q2m);
        return e && e.kLm && e.fom && ControllerHolder_1.ControllerHolder.VehicleStreamController.RegisterVehicleTeamMember(this.Wpo, this.wDe, e.kLm, e.qLm, e.fom, e.gom, Vector_1.Vector.Create(this.u1t.ServerStartLocation), Rotator_1.Rotator.Create(this.u1t.GetRotation()), this.Lo.BasicConfig), this.u1t.SetVisible(!1), !0
    }
    OnActivate() {
        var t;
        this.CheckCanLaunch() ? this.LaunchVehicle() && this.Nln?.SetEnableMovementSync(!0, "RoadNetworkNavigationComponent Enable") : EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompletedNew, this.ytg), this.Heg?.Valid && (t = this.Entity?.GameBudgetManagedToken, this.jeg = this.Heg.CreatePerceptionEvent(VehicleStreamDefine_1.COLLISION_AUDIO_ENABLE_RANGE, t, this.Ohn, this.Fhn)), ControllerHolder_1.ControllerHolder.ComponentForceTickController.RegisterPreMoveTick(this, this.fjf)
    }
    OnEnable() {
        ControllerHolder_1.ControllerHolder.ComponentForceTickController.RegisterPreMoveTick(this, this.fjf)
    }
    OnDisable(t) {
        ControllerHolder_1.ControllerHolder.ComponentForceTickController.UnregisterPreMoveTick(this)
    }
    OnEnd() {
        return this.b1n && this.Fhn(), ControllerHolder_1.ControllerHolder.ComponentForceTickController.UnregisterPreMoveTick(this), this.FFm?.IsValid() && this.FFm.SetComponentTickEnabled(!1), this.jeg && this.Heg?.DeletePerceptionEvent(this.jeg), !0
    }
    OnClear() {
        EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompletedNew, this.ytg) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompletedNew, this.ytg), EventSystem_1.EventSystem.HasWithTarget(this, EventDefine_1.EEventName.VehicleMemberBlockByTraceTarget, this.FQf) && EventSystem_1.EventSystem.RemoveWithTarget(this, EventDefine_1.EEventName.VehicleMemberBlockByTraceTarget, this.FQf);
        var t = this.gXf();
        return t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.fXf) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.fXf), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnEnterVehicle, this.M6l) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), ControllerHolder_1.ControllerHolder.VehicleStreamController.UnRegisterVehicleTeamMember(this.Wpo)
    }
    OnTick(t) {
        this._Af || (this._Af = !0, this.Entity.DistanceWithCamera > VehicleStreamDefine_1.COLLISION_AUDIO_ENABLE_RANGE ? this.Fhn() : this.Ohn());
        const e = this.GetVehicleTeamMember();
        e && (this.Weg ? (this.Weg = !1, TimerSystem_1.TimerSystem.Next(() => {
            e?.OnTick(2, t, this.Entity.GetTickInterval())
        })) : (this.IsTickOnPreMove() || e.OnTick(1, t, this.Entity.GetTickInterval()), this.Qeg = this.Entity.GetTickInterval()))
    }
    Stg() {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return !(!t || !this.n$t) && Vector_1.Vector.Distance(t.ActorLocationProxy, this.n$t.ActorLocationProxy) > INIT_VISIBLE_DISTANCE
    }
    Mtg() {
        this.u1t?.SetVisible(!0), this.n$t?.ToggleSceneInteractionVisible(!0, this.cDm, COMMON_CONTEXT)
    }
    LaunchVehicle() {
        var t;
        return !!this.emn && !!ControllerHolder_1.ControllerHolder.VehicleStreamController.LaunchVehicle(this.Wpo, this.emn) && (t = this.n$t?.Owner, this.FFm = t?.GetComponentByClass(UE.KuroSceneItemModelBufferComponent.StaticClass()), this.FFm?.IsValid() || (this.FFm = t?.AddComponentByClass(UE.KuroSceneItemModelBufferComponent.StaticClass(), !1, new UE.Transform, !1), this.FFm.SetUpMeshComponent(this.emn)), this.GQf.clear(), this.NQf(!0, 0), EventSystem_1.EventSystem.AddWithTarget(this, EventDefine_1.EEventName.VehicleMemberBlockByTraceTarget, this.FQf), this.CXf(), !0)
    }
    CXf() {
        var t = this.gXf();
        t && EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.fXf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l)
    }
    OnCharacterStandOn(t) {
        Global_1.Global.BaseCharacter && Global_1.Global.BaseCharacter.EntityId === t && (this.ujf = !0)
    }
    OnCharacterLeave(t) {
        Global_1.Global.BaseCharacter && Global_1.Global.BaseCharacter.EntityId === t && (this.ujf = !1)
    }
    gXf() {
        return ((Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity)?.GetComponent(242))?.VehicleEntity
    }
    gjf() {
        var t = this.gXf();
        if (t) return t.GetComponent(1)?.Owner
    }
    hst(t, e, i) {
        return EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World, e, t, i, this.mjf, 3, void 0, void 0)
    }
    GetConfig() {
        return this.Lo
    }
    GetActorComponent() {
        return this.n$t
    }
    GetActor() {
        return this.n$t?.Owner
    }
    GetSkeletalMeshComponent() {
        return this.emn
    }
    GetMoveSyncComponent() {
        return this.Nln
    }
    SetLocationAndRotation(t, e, i, s, h) {
        this.emn && 1 < h ? this.SetLocationAndRotatorWithKeepingModelBuffer(t, e, s, COMMON_CONTEXT) : this.n$t?.SetActorLocationAndRotation(t, e, COMMON_CONTEXT)
    }
    GetShowActor() {
        return this.n$t?.CurLevelPrefabShowActor
    }
    WasRecentlyRenderedOnScreen() {
        return this.$eg
    }
    GetVehicleTeamMember() {
        return ModelManager_1.ModelManager.VehicleStreamModel.GetVehicleTeamMember(this.Wpo)
    }
    IsInPerceptionRange() {
        return this.b1n
    }
    GetExtraBoxTrigger() {
        return this.mGf
    }
    IsTickOnPreMove() {
        return this.ujf || this.mXf || this.Weg
    }
    GetObstacleDetectionType() {
        return this.Lo?.ObstacleConfig?.ObstacleDetectionType
    }
    CheckCanLaunch() {
        return void 0 !== this.emn
    }
    SetLocationAndRotatorWithModelBuffer(t, e, i, s, h = !1) {
        var o;
        this.n$t ? this.FFm ? this.emn ? i < MIN_BUFFER_TIME_LENGTH ? (Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "ModelBuffer Time is Too Short", ["PbDataId", this.wDe], ["CreatureDataId", this.Wpo], ["timeLength", i]), this.n$t.SetActorLocationAndRotation(t, e, s + ".移动表现优化.Mesh缓动.没有缓动", h), this.StopModelBuffer()) : Math.abs(i) < MAX_BUFFER_TIME_LENGTH ? (this.FFm.BufferNowTime = 0, this.FFm.BufferTimeLength = i / 1e3, this.NQf(!0, 1), o = this.SkeletalMeshComponentToWorld, this.n$t.SetActorLocationAndRotationExceptSkeletalMesh(this.FFm, t, e, s + "移动表现优化，Mesh缓动", h), this.FFm.D_GetTransformOffsetInWorld(o, this.n$t.ActorTransform, this.OutTransformOffsetRef)) : Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "ModelBuffer Time is Too Long", ["PbDataId", this.wDe], ["CreatureDataId", this.Wpo], ["timeLength", i]) : this.n$t.SetActorLocationAndRotation(t, e, s + "移动表现优化，Mesh缓动", h) : Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "AnimationComp is undefined", ["PbDataId", this.wDe], ["CreatureDataId", this.Wpo], ["timeLength", i]) : Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "ActorComponent is undefined", ["PbDataId", this.wDe], ["CreatureDataId", this.Wpo], ["timeLength", i])
    }
    SetLocationAndRotatorWithKeepingModelBuffer(e, i, s, h, o = !0) {
        if (this.n$t)
            if (this.FFm)
                if (this.emn) {
                    var r = this.FFm.BufferTimeLength - this.FFm.BufferNowTime;
                    let t = s / 1e3;
                    0 < r && (t += r), t < MIN_BUFFER_TIME_LENGTH || t > BLINK_MOVE_MIN_TIME ? (this.HasModelBuffer() && this.StopModelBuffer(), this.n$t.SetActorLocationAndRotation(e, i, h + "bufferTime不合法", o)) : (r = this.emn.D_K2_GetComponentToWorld(), this.n$t.SetActorLocationAndRotationExceptSkeletalMesh(this.FFm, e, i, h, o), this.FFm.BufferNowTime = 0, this.FFm.BufferTimeLength = t, this.NQf(!0, 1), this.FFm.D_GetTransformOffsetInWorld(r, this.n$t.ActorTransform, this.OutTransformOffsetRef))
                } else this.n$t.SetActorLocationAndRotation(e, i, h + "移动表现优化，Mesh缓动", o);
        else Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "AnimationComp is undefined", ["PbDataId", this.wDe], ["CreatureDataId", this.Wpo], ["timeLength", s]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "ActorComponent is undefined", ["PbDataId", this.wDe], ["CreatureDataId", this.Wpo], ["timeLength", s])
    }
    StopModelBuffer() {
        this.FFm?.StopModelBuffer(), this.NQf(!1, 1)
    }
    HasModelBuffer() {
        return 0 < this.GetModelBufferTime()
    }
    GetModelBufferTime() {
        return this.FFm ? this.FFm.BufferTimeLength : 0
    }
    NQf(t, e) {
        this.FFm && (t ? (this.GQf.delete(e), this.GQf.size || this.FFm.SetComponentTickEnabled(!0)) : (this.GQf.set(e, !0), this.FFm.SetComponentTickEnabled(!1)))
    }
};
RoadNetworkNavigationComponent = RoadNetworkNavigationComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(338)], RoadNetworkNavigationComponent), exports.RoadNetworkNavigationComponent = RoadNetworkNavigationComponent;
//# sourceMappingURL=RoadNetworkNavigationComponent.js.map