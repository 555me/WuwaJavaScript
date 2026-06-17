"use strict";
var RoadNetworkNavigationComponent_1, __decorate = this && this.__decorate || function (t, e, i, s) {
    var h, o = arguments.length,
        r = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(h = t[n]) && (r = (o < 3 ? h(r) : 3 < o ? h(e, i, r) : h(e, i)) ||
            r);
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
    BLINK_MOVE_MIN_TIME = 4,
    HIT_INTERVAL = 3e3,
    COMMON_CONTEXT = "RoadNetworkNavigationComponent",
    INIT_VISIBLE_DISTANCE = 1e3;
let RoadNetworkNavigationComponent = RoadNetworkNavigationComponent_1 =
    class RoadNetworkNavigationComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.u1t = void 0, this.n$t = void 0, this.Nln = void 0, this.emn = void 0, this
                .XPg = void 0, this.YPg = void 0, this.fuC = !1, this.wDe = 0, this.Wpo = 0, this.y2f = !1, this
                .b1n = !1, this.wig = !1, this.M_g = !1, this.JPg = !1, this.zPg = !1, this.Lo = void 0, this.w6f =
                void 0, this.Pig = void 0, this.jUn = 0, this.FY1 = 0, this.wY = 0, this.ZPg = 1, this.eAg = 0, this
                .Aig = Transform_1.Transform.Create(), this.Dig = void 0, this.tog = -1, this.iog = void 0, this
                .aDg = void 0, this.Mag = new Map, this.fGr = (t, e) => {
                    this.fuC = t
                }, this.Uig = t => {
                    var e;
                    this.fuC || (e = this.GetVehicleTeamMember()) && (e.OnForceTick(t), this.IsTickOnPreMove()) && (
                        this.zPg && 1 !== this.ZPg ? (this.eAg += t, ++this.wY % this.ZPg == 0 && (e.OnTick(0,
                            this.eAg, this.ZPg), this.eAg = 0)) : e.OnTick(0, t, 1))
                }, this.hDg = () => {
                    var t = this.lDg();
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "车流载具预制体:加载完毕", [
                        "CreatureDataId", this.Wpo
                    ], ["PlayerInInitLocation", !t]), t ? this._Dg() : (Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("VehicleStream", 18, "车流载具预制体:玩家在出生范围", ["CreatureDataId", this.Wpo]), this.aDg =
                        TimerSystem_1.TimerSystem.Forever(this.uDg, 1e3))
                }, this.uDg = () => {
                    this.lDg() && (TimerSystem_1.TimerSystem.Has(this.aDg) && TimerSystem_1.TimerSystem.Remove(this
                        .aDg), Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18,
                        "车流载具预制体:玩家离开出生范围", ["CreatureDataId", this.Wpo]), this._Dg())
                }, this.wAm = () => {
                    this.JPg = this.GetShowActor()
                        ?.WasRecentlyRenderedOnScreen() ?? !1;
                    var t = this.n$t?.GetInteractionSkeletalMeshActor(),
                        e = (this.emn = t?.SkeletalMeshComponent, this.Entity.GetComponent(93)),
                        e = (e && e.SetRangeActorParent(t, !1, FNameUtil_1.FNameUtil.GetDynamicFName("BoostPad")),
                            this.LaunchVehicle());
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "车流载具预制体:显示", ["CreatureDataId",
                            this.Wpo
                        ], ["RecentlyRenderedOnScreen", this.JPg], ["LaunchSuccess", e]), e && this.Nln
                        ?.SetEnableMovementSync(!0, "RoadNetworkNavigationComponent Enable")
                }, this.Eag = t => {
                    this.n3m && (t ? this.HasModelBuffer() && this.Iag(!1, 2) : this.Iag(!0, 2))
                }, this.E_g = t => {
                    if (t.size)
                        for (const e of t)
                            if (e === this.emn) return this.M_g = !0, void(Log_1.Log.CheckDebug() && Log_1.Log
                                .Debug("VehicleStream", 18, "OnMotorcycleBaseMovementChanged", [
                                    "CreatureDataId", this.Wpo
                                ], ["baseMovement", e]));
                    this.M_g = !1
                }, this.M6l = t => {
                    t.VehicleEntity && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && EventSystem_1
                        .EventSystem.AddWithTarget(t.VehicleEntity, EventDefine_1.EEventName
                            .MotorcycleBaseMovementChanged, this.E_g)
                }, this.E6l = t => {
                    t.VehicleEntity && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && EventSystem_1
                        .EventSystem.RemoveWithTarget(t.VehicleEntity, EventDefine_1.EEventName
                            .MotorcycleBaseMovementChanged, this.E_g)
                }, this.Ohn = () => {
                    this.b1n = !0, this.emn?.SetCollisionEnabled(3), this.emn?.OnComponentHit.Add(this
                        .OnComponentHit);
                    var t = this.GetVehicleTeamMember();
                    t && t.OnEnterPlayerRange()
                }, this.Fhn = () => {
                    this.b1n = !1, this.emn?.SetCollisionEnabled(0), this.emn?.OnComponentHit.Remove(this
                        .OnComponentHit);
                    var t = this.GetVehicleTeamMember();
                    t && t.OnLeavePlayerRange()
                }, this.OnComponentHit = (t, e, i, s, h) => {
                    var o = this.xig();
                    !o || e !== o || TimeUtil_1.TimeUtil.GetServerTimeStamp() - this.FY1 < HIT_INTERVAL || (Log_1
                        .Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "摩托碰撞车流载具", ["CreatureDataId",
                            this.Wpo
                        ], ["otherActor", e?.GetName()], ["IsPlayerStandOn", this.wig]), this.FY1 = TimeUtil_1
                        .TimeUtil.GetServerTimeStamp(), o = 201106, 0 === ModelManager_1.ModelManager
                        .AchievementModel.GetAchievementData(o)
                        ?.GetFinishState() && ControllerHolder_1.ControllerHolder.AchievementController
                        .RequestAchievementFinish(o), ModelManager_1.ModelManager.VehicleStreamModel
                        .EnableDebug && UE.KismetSystemLibrary.DrawDebugSphere(t, h.ImpactPoint, 15, 12,
                            ColorUtils_1.ColorUtils.LinearYellow, 1), this.Pig && (e =
                            "[RoadNetworkNavigationComponent]", this.jUn && EffectSystem_1.EffectSystem
                            .StopEffectById(this.jUn, e, !1), o = UE.KismetMathLibrary.WD_LocalToWorld(
                                GlobalData_1.GlobalData.World, h.ImpactPoint), this.Aig.SetLocation(o), this
                            .jUn = this.hst(this.Pig, this.Aig.ToUeTransform(), e)))
                }, this.OnEntityWasRecentlyRenderedOnScreenChange = t => {
                    (this.JPg = t) || (this.zPg = !0, this.eAg = 0)
                }, this.n3m = void 0, this.OutTransformOffsetRef = (0, puerts_1.$ref)(void 0)
        }
        get SkeletalMeshComponentToWorld() {
            return this.tog < Time_1.Time.Frame && this.emn?.IsValid() && (this.tog = Time_1.Time.Frame, this.iog =
                this.emn.D_K2_GetComponentToWorld()), this.iog
        }
        OnInitData(t) {
            var e = t.GetParam(RoadNetworkNavigationComponent_1)[0],
                e = (this.Lo = e, this.Lo.ObstacleConfig.ExtraObstacleDetectionRange),
                e = ("Box" === e?.Type && (this.w6f = e), this.Pig = this.Lo.BasicConfig.HitEffect, this.Dig =
                    new EffectContext_1.EffectContext(this.Entity.Id), this.wDe = t.PbDataId, this.Wpo = t
                    .CreatureDataId, this.u1t = this.Entity.GetComponent(0), this.Nln = this.Entity.GetComponent(
                        172), this.n$t = this.Entity.GetComponent(218), this.XPg = this.Entity.GetComponent(135),
                    this.u1t.ComponentDataMap.get("$wm")
                    ?.$wm?.lqm);
            return e && e.uPm && e.fom && ControllerHolder_1.ControllerHolder.VehicleStreamController
                .RegisterVehicleTeamMember(this.Wpo, this.wDe, e.uPm, e.cPm, e.fom, e.gom, Vector_1.Vector.Create(
                        this.u1t.ServerStartLocation), Rotator_1.Rotator.Create(this.u1t.GetRotation()), this.Lo
                    .BasicConfig), this.u1t.SetVisible(!1), !0
        }
        OnActivate() {
            var t;
            this.CheckCanLaunch() ? this.LaunchVehicle() && this.Nln?.SetEnableMovementSync(!0,
                    "RoadNetworkNavigationComponent Enable") : EventSystem_1.EventSystem.OnceWithTarget(this.Entity,
                    EventDefine_1.EEventName.OnSceneInteractionLoadCompletedNew, this.hDg), this.XPg?.Valid && (t =
                    this.Entity?.GameBudgetManagedToken, this.YPg = this.XPg.CreatePerceptionEvent(
                        VehicleStreamDefine_1.COLLISION_AUDIO_ENABLE_RANGE, t, this.Ohn, this.Fhn)),
                ControllerHolder_1.ControllerHolder.ComponentForceTickController.RegisterPreMoveTick(this, this
                .Uig), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAbsoluteTimeStop, this.fGr)
        }
        OnEnable() {
            ControllerHolder_1.ControllerHolder.ComponentForceTickController.RegisterPreMoveTick(this, this.Uig)
        }
        OnDisable(t) {
            ControllerHolder_1.ControllerHolder.ComponentForceTickController.UnregisterPreMoveTick(this)
        }
        OnEnd() {
            return this.b1n && this.Fhn(), ControllerHolder_1.ControllerHolder.ComponentForceTickController
                .UnregisterPreMoveTick(this), this.n3m?.IsValid() && this.n3m.SetComponentTickEnabled(!1), this
                .YPg && this.XPg?.DeletePerceptionEvent(this.YPg), !0
        }
        OnClear() {
            EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionLoadCompletedNew, this.hDg) && EventSystem_1.EventSystem.RemoveWithTarget(
                    this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompletedNew, this.hDg),
                EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionShowCompleted, this.wAm) && EventSystem_1.EventSystem.RemoveWithTarget(this
                    .Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.wAm), EventSystem_1
                .EventSystem.HasWithTarget(this, EventDefine_1.EEventName.VehicleMemberBlockByTraceTarget, this
                .Eag) && EventSystem_1.EventSystem.RemoveWithTarget(this, EventDefine_1.EEventName
                    .VehicleMemberBlockByTraceTarget, this.Eag);
            var t = this.I_g();
            return t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName
                    .MotorcycleBaseMovementChanged, this.E_g) && EventSystem_1.EventSystem.RemoveWithTarget(t,
                    EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.E_g), EventSystem_1.EventSystem
                .Has(EventDefine_1.EEventName.OnEnterVehicle, this.M6l) && EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Has(EventDefine_1
                    .EEventName.OnLeaveVehicle, this.E6l) && EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                    .OnAbsoluteTimeStop, this.fGr) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnAbsoluteTimeStop, this.fGr), ControllerHolder_1.ControllerHolder.VehicleStreamController
                .UnRegisterVehicleTeamMember(this.Wpo)
        }
        OnTick(t) {
            if (!this.fuC) {
                this.y2f || (this.y2f = !0, this.Entity.DistanceWithCamera > VehicleStreamDefine_1
                    .COLLISION_AUDIO_ENABLE_RANGE ? this.Fhn() : this.Ohn());
                const e = this.GetVehicleTeamMember();
                e && (this.zPg ? (this.zPg = !1, TimerSystem_1.TimerSystem.Next(() => {
                    e?.OnTick(2, t, this.Entity.GetTickInterval())
                })) : (this.IsTickOnPreMove() || e.OnTick(1, t, this.Entity.GetTickInterval()), this.ZPg =
                    this.Entity.GetTickInterval()))
            }
        }
        lDg() {
            var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
            return !(!t || !this.n$t) && Vector_1.Vector.Distance(t.ActorLocationProxy, this.n$t
                .ActorLocationProxy) > INIT_VISIBLE_DISTANCE
        }
        _Dg() {
            this.u1t?.SetVisible(!0), EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionShowCompleted, this.wAm), ControllerHolder_1.ControllerHolder
                .CreatureController.SetEntityEnable(this.Entity, !0, COMMON_CONTEXT)
        }
        LaunchVehicle() {
            var t;
            return !!this.emn && !!ControllerHolder_1.ControllerHolder.VehicleStreamController.LaunchVehicle(this
                .Wpo, this.emn) && (t = this.n$t?.Owner, this.n3m = t?.GetComponentByClass(UE
                .KuroSceneItemModelBufferComponent.StaticClass()), this.n3m?.IsValid() || (this.n3m = t
                ?.AddComponentByClass(UE.KuroSceneItemModelBufferComponent.StaticClass(), !1, new UE
                    .Transform, !1), this.n3m.SetUpMeshComponent(this.emn)), this.Mag.clear(), this.Iag(!0,
                0), EventSystem_1.EventSystem.AddWithTarget(this, EventDefine_1.EEventName
                .VehicleMemberBlockByTraceTarget, this.Eag), this.T_g(), !0)
        }
        T_g() {
            var t = this.I_g();
            t && EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.MotorcycleBaseMovementChanged,
                    this.E_g), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l)
        }
        OnCharacterStandOn(t) {
            Global_1.Global.BaseCharacter && Global_1.Global.BaseCharacter.EntityId === t && (this.wig = !0)
        }
        OnCharacterLeave(t) {
            Global_1.Global.BaseCharacter && Global_1.Global.BaseCharacter.EntityId === t && (this.wig = !1)
        }
        I_g() {
            return ((Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity)
                    ?.GetComponent(246))
                ?.VehicleEntity
        }
        xig() {
            var t = this.I_g();
            if (t) return t.GetComponent(1)
                ?.Owner
        }
        hst(t, e, i) {
            return EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World, e, t, i, this.Dig,
                3, void 0, void 0)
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
            this.emn && 1 < h ? this.SetLocationAndRotatorWithKeepingModelBuffer(t, e, s, COMMON_CONTEXT) : this.n$t
                ?.SetActorLocationAndRotation(t, e, COMMON_CONTEXT)
        }
        GetShowActor() {
            return this.n$t?.CurLevelPrefabShowActor
        }
        WasRecentlyRenderedOnScreen() {
            return this.JPg
        }
        GetVehicleTeamMember() {
            return ModelManager_1.ModelManager.VehicleStreamModel.GetVehicleTeamMember(this.Wpo)
        }
        IsInPerceptionRange() {
            return this.b1n
        }
        GetExtraBoxTrigger() {
            return this.w6f
        }
        IsTickOnPreMove() {
            return this.wig || this.M_g || this.zPg
        }
        GetObstacleDetectionType() {
            return this.Lo?.ObstacleConfig?.ObstacleDetectionType
        }
        CheckCanLaunch() {
            return void 0 !== this.emn
        }
        SetLocationAndRotatorWithKeepingModelBuffer(e, i, s, h, o = !0) {
            if (this.n$t)
                if (this.n3m)
                    if (this.emn) {
                        var r = this.n3m.BufferTimeLength - this.n3m.BufferNowTime;
                        let t = s / 1e3;
                        0 < r && (t += r), t < MIN_BUFFER_TIME_LENGTH || t > BLINK_MOVE_MIN_TIME ? (this
                            .HasModelBuffer() && this.StopModelBuffer(), this.n$t.SetActorLocationAndRotation(e,
                                i, h + "bufferTime不合法", o)) : (r = this.emn.D_K2_GetComponentToWorld(), this.n$t
                            .SetActorLocationAndRotationExceptSkeletalMesh(this.n3m, e, i, h, o), this.n3m
                            .BufferNowTime = 0, this.n3m.BufferTimeLength = t, this.Iag(!0, 1), this.n3m
                            .D_GetTransformOffsetInWorld(r, this.n$t.ActorTransform, this.OutTransformOffsetRef)
                            )
                    } else this.n$t.SetActorLocationAndRotation(e, i, h + "移动表现优化，Mesh缓动", o);
            else Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "AnimationComp is undefined", [
                "PbDataId", this.wDe
            ], ["CreatureDataId", this.Wpo], ["timeLength", s]);
            else Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "ActorComponent is undefined", [
                "PbDataId", this.wDe
            ], ["CreatureDataId", this.Wpo], ["timeLength", s])
        }
        StopModelBuffer() {
            this.n3m?.StopModelBuffer(), this.Iag(!1, 1), ModelManager_1.ModelManager.VehicleStreamModel
                .EnableDebug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "StopModelBuffer", [
                    "CreatureDataId", this.Wpo
                ])
        }
        HasModelBuffer() {
            return 0 < this.GetModelBufferTime()
        }
        IsModelBufferCompTickEnabled() {
            return !!this.n3m && this.n3m.IsComponentTickEnabled()
        }
        GetModelBufferTime() {
            return this.n3m ? this.n3m.BufferTimeLength : 0
        }
        Iag(t, e) {
            this.n3m && (t ? (this.Mag.delete(e), this.Mag.size || this.n3m.IsComponentTickEnabled() || (this.n3m
                .SetComponentTickEnabled(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream",
                    18, "SetModelBufferComponentTickable", ["PbDataId", this.wDe], ["CreatureDataId",
                        this.Wpo
                    ], ["source", e], ["enable", !0]))) : (this.Mag.set(e, !0), this.n3m
                .IsComponentTickEnabled() && (this.n3m.SetComponentTickEnabled(!1), Log_1.Log
            .CheckDebug()) && Log_1.Log.Debug("VehicleStream", 18, "SetModelBufferComponentTickable", [
                    "PbDataId", this.wDe
                ], ["CreatureDataId", this.Wpo], ["source", e], ["enable", !1])))
        }
    };
RoadNetworkNavigationComponent = RoadNetworkNavigationComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(353)], RoadNetworkNavigationComponent), exports.RoadNetworkNavigationComponent =
    RoadNetworkNavigationComponent;
//# sourceMappingURL=RoadNetworkNavigationComponent.js.map
