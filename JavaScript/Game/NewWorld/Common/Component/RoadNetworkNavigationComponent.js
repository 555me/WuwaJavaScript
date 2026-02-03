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
    BLINK_MOVE_MIN_TIME = 4,
    HIT_INTERVAL = 3e3,
    COMMON_CONTEXT = "RoadNetworkNavigationComponent",
    INIT_VISIBLE_DISTANCE = 1e3;
let RoadNetworkNavigationComponent = RoadNetworkNavigationComponent_1 = class RoadNetworkNavigationComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.u1t = void 0, this.n$t = void 0, this.Nln = void 0, this.emn = void 0, this.jPg = void 0, this.$Pg = void 0, this.u$g = !1, this.wDe = 0, this.Wpo = 0, this.v2f = !1, this.b1n = !1, this.Lig = !1, this.S_g = !1, this.WPg = !1, this.QPg = !1, this.Lo = void 0, this.L6f = void 0, this.wig = void 0, this.jUn = 0, this.FY1 = 0, this.wY = 0, this.KPg = 1, this.XPg = 0, this.Pig = Transform_1.Transform.Create(), this.Aig = void 0, this.eog = -1, this.tog = void 0, this.tDg = void 0, this.cag = new Map, this.fGr = (t, e) => {
            this.u$g = t
        }, this.Dig = t => {
            var e;
            this.u$g || (e = this.GetVehicleTeamMember()) && (e.OnForceTick(t), this.IsTickOnPreMove()) && (this.QPg && 1 !== this.KPg ? (this.XPg += t, ++this.wY % this.KPg == 0 && (e.OnTick(0, this.XPg, this.KPg), this.XPg = 0)) : e.OnTick(0, t, 1))
        }, this.iDg = () => {
            var t = this.rDg();
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "车流载具预制体:加载完毕", ["CreatureDataId", this.Wpo], ["PlayerInInitLocation", !t]), t ? this.oDg() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "车流载具预制体:玩家在出生范围", ["CreatureDataId", this.Wpo]), this.tDg = TimerSystem_1.TimerSystem.Forever(this.nDg, 1e3))
        }, this.nDg = () => {
            this.rDg() && (TimerSystem_1.TimerSystem.Has(this.tDg) && TimerSystem_1.TimerSystem.Remove(this.tDg), Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "车流载具预制体:玩家离开出生范围", ["CreatureDataId", this.Wpo]), this.oDg())
        }, this.wAm = () => {
            this.WPg = this.GetShowActor()?.WasRecentlyRenderedOnScreen() ?? !1;
            var t = this.n$t?.GetInteractionSkeletalMeshActor(),
                e = (this.emn = t?.SkeletalMeshComponent, this.Entity.GetComponent(91)),
                e = (e && e.SetRangeActorParent(t, !1, FNameUtil_1.FNameUtil.GetDynamicFName("BoostPad")), this.LaunchVehicle());
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "车流载具预制体:显示", ["CreatureDataId", this.Wpo], ["RecentlyRenderedOnScreen", this.WPg], ["LaunchSuccess", e]), e && this.Nln?.SetEnableMovementSync(!0, "RoadNetworkNavigationComponent Enable")
        }, this.dag = t => {
            this.n3m && (t ? this.HasModelBuffer() && this.mag(!1, 2) : this.mag(!0, 2))
        }, this.M_g = t => {
            if (t.size)
                for (const e of t)
                    if (e === this.emn) return this.S_g = !0, void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "OnMotorcycleBaseMovementChanged", ["CreatureDataId", this.Wpo], ["baseMovement", e]));
            this.S_g = !1
        }, this.M6l = t => {
            t.VehicleEntity && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && EventSystem_1.EventSystem.AddWithTarget(t.VehicleEntity, EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.M_g)
        }, this.E6l = t => {
            t.VehicleEntity && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && EventSystem_1.EventSystem.RemoveWithTarget(t.VehicleEntity, EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.M_g)
        }, this.Ohn = () => {
            this.b1n = !0, this.emn?.SetCollisionEnabled(3), this.emn?.OnComponentHit.Add(this.OnComponentHit);
            var t = this.GetVehicleTeamMember();
            t && t.OnEnterPlayerRange()
        }, this.Fhn = () => {
            this.b1n = !1, this.emn?.SetCollisionEnabled(0), this.emn?.OnComponentHit.Remove(this.OnComponentHit);
            var t = this.GetVehicleTeamMember();
            t && t.OnLeavePlayerRange()
        }, this.OnComponentHit = (t, e, i, s, h) => {
            var o = this.Uig();
            !o || e !== o || TimeUtil_1.TimeUtil.GetServerTimeStamp() - this.FY1 < HIT_INTERVAL || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "摩托碰撞车流载具", ["CreatureDataId", this.Wpo], ["otherActor", e?.GetName()], ["IsPlayerStandOn", this.Lig]), this.FY1 = TimeUtil_1.TimeUtil.GetServerTimeStamp(), o = 201106, 0 === ModelManager_1.ModelManager.AchievementModel.GetAchievementData(o)?.GetFinishState() && ControllerHolder_1.ControllerHolder.AchievementController.RequestAchievementFinish(o), ModelManager_1.ModelManager.VehicleStreamModel.EnableDebug && UE.KismetSystemLibrary.DrawDebugSphere(t, h.ImpactPoint, 15, 12, ColorUtils_1.ColorUtils.LinearYellow, 1), this.wig && (e = "[RoadNetworkNavigationComponent]", this.jUn && EffectSystem_1.EffectSystem.StopEffectById(this.jUn, e, !1), o = UE.KismetMathLibrary.WD_LocalToWorld(GlobalData_1.GlobalData.World, h.ImpactPoint), this.Pig.SetLocation(o), this.jUn = this.hst(this.wig, this.Pig.ToUeTransform(), e)))
        }, this.OnEntityWasRecentlyRenderedOnScreenChange = t => {
            (this.WPg = t) || (this.QPg = !0, this.XPg = 0)
        }, this.n3m = void 0, this.OutTransformOffsetRef = (0, puerts_1.$ref)(void 0)
    }
    get SkeletalMeshComponentToWorld() {
        return this.eog < Time_1.Time.Frame && this.emn?.IsValid() && (this.eog = Time_1.Time.Frame, this.tog = this.emn.D_K2_GetComponentToWorld()), this.tog
    }
    OnInitData(t) {
        var e = t.GetParam(RoadNetworkNavigationComponent_1)[0],
            e = (this.Lo = e, this.Lo.ObstacleConfig.ExtraObstacleDetectionRange),
            e = ("Box" === e?.Type && (this.L6f = e), this.wig = this.Lo.BasicConfig.HitEffect, this.Aig = new EffectContext_1.EffectContext(this.Entity.Id), this.wDe = t.PbDataId, this.Wpo = t.CreatureDataId, this.u1t = this.Entity.GetComponent(0), this.Nln = this.Entity.GetComponent(169), this.n$t = this.Entity.GetComponent(214), this.jPg = this.Entity.GetComponent(132), this.u1t.ComponentDataMap.get("$wm")?.$wm?.lqm);
        return e && e.uPm && e.fom && ControllerHolder_1.ControllerHolder.VehicleStreamController.RegisterVehicleTeamMember(this.Wpo, this.wDe, e.uPm, e.cPm, e.fom, e.gom, Vector_1.Vector.Create(this.u1t.ServerStartLocation), Rotator_1.Rotator.Create(this.u1t.GetRotation()), this.Lo.BasicConfig), this.u1t.SetVisible(!1), !0
    }
    OnActivate() {
        var t;
        this.CheckCanLaunch() ? this.LaunchVehicle() && this.Nln?.SetEnableMovementSync(!0, "RoadNetworkNavigationComponent Enable") : EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompletedNew, this.iDg), this.jPg?.Valid && (t = this.Entity?.GameBudgetManagedToken, this.$Pg = this.jPg.CreatePerceptionEvent(VehicleStreamDefine_1.COLLISION_AUDIO_ENABLE_RANGE, t, this.Ohn, this.Fhn)), ControllerHolder_1.ControllerHolder.ComponentForceTickController.RegisterPreMoveTick(this, this.Dig), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAbsoluteTimeStop, this.fGr)
    }
    OnEnable() {
        ControllerHolder_1.ControllerHolder.ComponentForceTickController.RegisterPreMoveTick(this, this.Dig)
    }
    OnDisable(t) {
        ControllerHolder_1.ControllerHolder.ComponentForceTickController.UnregisterPreMoveTick(this)
    }
    OnEnd() {
        return this.b1n && this.Fhn(), ControllerHolder_1.ControllerHolder.ComponentForceTickController.UnregisterPreMoveTick(this), this.n3m?.IsValid() && this.n3m.SetComponentTickEnabled(!1), this.$Pg && this.jPg?.DeletePerceptionEvent(this.$Pg), !0
    }
    OnClear() {
        EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompletedNew, this.iDg) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompletedNew, this.iDg), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.wAm) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.wAm), EventSystem_1.EventSystem.HasWithTarget(this, EventDefine_1.EEventName.VehicleMemberBlockByTraceTarget, this.dag) && EventSystem_1.EventSystem.RemoveWithTarget(this, EventDefine_1.EEventName.VehicleMemberBlockByTraceTarget, this.dag);
        var t = this.E_g();
        return t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.M_g) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.M_g), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnEnterVehicle, this.M6l) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnAbsoluteTimeStop, this.fGr) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAbsoluteTimeStop, this.fGr), ControllerHolder_1.ControllerHolder.VehicleStreamController.UnRegisterVehicleTeamMember(this.Wpo)
    }
    OnTick(t) {
        if (!this.u$g) {
            this.v2f || (this.v2f = !0, this.Entity.DistanceWithCamera > VehicleStreamDefine_1.COLLISION_AUDIO_ENABLE_RANGE ? this.Fhn() : this.Ohn());
            const e = this.GetVehicleTeamMember();
            e && (this.QPg ? (this.QPg = !1, TimerSystem_1.TimerSystem.Next(() => {
                e?.OnTick(2, t, this.Entity.GetTickInterval())
            })) : (this.IsTickOnPreMove() || e.OnTick(1, t, this.Entity.GetTickInterval()), this.KPg = this.Entity.GetTickInterval()))
        }
    }
    rDg() {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return !(!t || !this.n$t) && Vector_1.Vector.Distance(t.ActorLocationProxy, this.n$t.ActorLocationProxy) > INIT_VISIBLE_DISTANCE
    }
    oDg() {
        this.u1t?.SetVisible(!0), EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.wAm), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(this.Entity, !0, COMMON_CONTEXT)
    }
    LaunchVehicle() {
        var t;
        return !!this.emn && !!ControllerHolder_1.ControllerHolder.VehicleStreamController.LaunchVehicle(this.Wpo, this.emn) && (t = this.n$t?.Owner, this.n3m = t?.GetComponentByClass(UE.KuroSceneItemModelBufferComponent.StaticClass()), this.n3m?.IsValid() || (this.n3m = t?.AddComponentByClass(UE.KuroSceneItemModelBufferComponent.StaticClass(), !1, new UE.Transform, !1), this.n3m.SetUpMeshComponent(this.emn)), this.cag.clear(), this.mag(!0, 0), EventSystem_1.EventSystem.AddWithTarget(this, EventDefine_1.EEventName.VehicleMemberBlockByTraceTarget, this.dag), this.I_g(), !0)
    }
    I_g() {
        var t = this.E_g();
        t && EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.M_g), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l)
    }
    OnCharacterStandOn(t) {
        Global_1.Global.BaseCharacter && Global_1.Global.BaseCharacter.EntityId === t && (this.Lig = !0)
    }
    OnCharacterLeave(t) {
        Global_1.Global.BaseCharacter && Global_1.Global.BaseCharacter.EntityId === t && (this.Lig = !1)
    }
    E_g() {
        return ((Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity)?.GetComponent(242))?.VehicleEntity
    }
    Uig() {
        var t = this.E_g();
        if (t) return t.GetComponent(1)?.Owner
    }
    hst(t, e, i) {
        return EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World, e, t, i, this.Aig, 3, void 0, void 0)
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
        return this.WPg
    }
    GetVehicleTeamMember() {
        return ModelManager_1.ModelManager.VehicleStreamModel.GetVehicleTeamMember(this.Wpo)
    }
    IsInPerceptionRange() {
        return this.b1n
    }
    GetExtraBoxTrigger() {
        return this.L6f
    }
    IsTickOnPreMove() {
        return this.Lig || this.S_g || this.QPg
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
                    0 < r && (t += r), t < MIN_BUFFER_TIME_LENGTH || t > BLINK_MOVE_MIN_TIME ? (this.HasModelBuffer() && this.StopModelBuffer(), this.n$t.SetActorLocationAndRotation(e, i, h + "bufferTime不合法", o)) : (r = this.emn.D_K2_GetComponentToWorld(), this.n$t.SetActorLocationAndRotationExceptSkeletalMesh(this.n3m, e, i, h, o), this.n3m.BufferNowTime = 0, this.n3m.BufferTimeLength = t, this.mag(!0, 1), this.n3m.D_GetTransformOffsetInWorld(r, this.n$t.ActorTransform, this.OutTransformOffsetRef))
                } else this.n$t.SetActorLocationAndRotation(e, i, h + "移动表现优化，Mesh缓动", o);
        else Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "AnimationComp is undefined", ["PbDataId", this.wDe], ["CreatureDataId", this.Wpo], ["timeLength", s]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "ActorComponent is undefined", ["PbDataId", this.wDe], ["CreatureDataId", this.Wpo], ["timeLength", s])
    }
    StopModelBuffer() {
        this.n3m?.StopModelBuffer(), this.mag(!1, 1), ModelManager_1.ModelManager.VehicleStreamModel.EnableDebug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "StopModelBuffer", ["CreatureDataId", this.Wpo])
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
    mag(t, e) {
        this.n3m && (t ? (this.cag.delete(e), this.cag.size || this.n3m.IsComponentTickEnabled() || (this.n3m.SetComponentTickEnabled(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "SetModelBufferComponentTickable", ["PbDataId", this.wDe], ["CreatureDataId", this.Wpo], ["source", e], ["enable", !0]))) : (this.cag.set(e, !0), this.n3m.IsComponentTickEnabled() && (this.n3m.SetComponentTickEnabled(!1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("VehicleStream", 18, "SetModelBufferComponentTickable", ["PbDataId", this.wDe], ["CreatureDataId", this.Wpo], ["source", e], ["enable", !1])))
    }
};
RoadNetworkNavigationComponent = RoadNetworkNavigationComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(340)], RoadNetworkNavigationComponent), exports.RoadNetworkNavigationComponent = RoadNetworkNavigationComponent;
//# sourceMappingURL=RoadNetworkNavigationComponent.js.map