"use strict";
var SceneItemNoRenderPortalComponent_1, __decorate = this && this.__decorate || function(e, t, r, i) {
    var o, a = arguments.length,
        s = a < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, r, i);
    else
        for (var n = e.length - 1; 0 <= n; n--)(o = e[n]) && (s = (a < 3 ? o(s) : 3 < a ? o(t, r, s) : o(t, r)) || s);
    return 3 < a && s && Object.defineProperty(t, r, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemNoRenderPortalComponent = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../../../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    LevelGamePlayController_1 = require("../../../../LevelGamePlay/LevelGamePlayController"),
    LevelGeneralContextDefine_1 = require("../../../../LevelGamePlay/LevelGeneralContextDefine"),
    LevelGeneralNetworks_1 = require("../../../../LevelGamePlay/LevelGeneralNetworks"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ScrollingTipsController_1 = require("../../../../Module/ScrollingTips/ScrollingTipsController"),
    TeleportTransitionHelper_1 = require("../../../../Module/Teleport/TeleportTransitionHelper"),
    ActorUtils_1 = require("../../../../Utils/ActorUtils"),
    GravityUtils_1 = require("../../../../Utils/GravityUtils"),
    PortalUtils_1 = require("../../../../Utils/PortalUtils"),
    CustomMovementDefine_1 = require("../../../Character/Common/Component/Move/CustomMovementDefine"),
    SceneItemManipulableCastProjectileState_1 = require("../../Manipulate/SceneItemManipulableCastProjectileState"),
    SceneItemManipulableCastState_1 = require("../../Manipulate/SceneItemManipulableCastState"),
    INVALID_ENTITY = 0,
    TELEPORT_TRIGGER_REF = "TeleportTrigger",
    PORTAL_DEBUG_KEY = "Portal",
    PORTAL_TELEPORT_OFFSET = 200,
    PORTAL_TELEPORT_VEHICLE_OFFSET = 400,
    NO_LOADING_SCREEN_EFFECT_MAX_INTERVAL = 1e3;
class NoRenderPortalTeleportParam {
    constructor(e, t, r, i, o) {
        this.OtherActor = e, this.IsRole = t, this.VehicleEntity = r, this.InPortalComp = i, this.AfterTeleportTransform = o, this.OriginEnableMovementSync = !1, this.AfterTeleportGravityDirect = void 0
    }
}
let SceneItemNoRenderPortalComponent = SceneItemNoRenderPortalComponent_1 = class SceneItemNoRenderPortalComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.sSl = Vector_1.Vector.Create(), this.ETg = Vector_1.Vector.Create(), this.IIl = "A", this.wDe = 0, this.Wpo = 0, this.TIl = INVALID_ENTITY, this.Tln = INVALID_ENTITY, this.ActorComp = void 0, this.Eel = void 0, this.Rd_ = void 0, this.cbm = 0, this.R0n = void 0, this.Rnn = () => {
            this.xka(), this.LIl()
        }, this._ln = (e, t) => {
            var r;
            t?.Valid && (r = t.Entity.GetComponent(0)?.GetPbDataId()) && this.TIl === r && (EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.RemoveEntity, this._ln) && EventSystem_1.EventSystem.RemoveWithTargetUseKey(this, t, EventDefine_1.EEventName.RemoveEntity, this._ln), this.RIl())
        }, this.dbm = void 0, this.Lll = void 0
    }
    get IsPortalPrepared() {
        return this.mbm(1)
    }
    get IsPortalConnected() {
        return this.mbm(2)
    }
    mbm(e) {
        return !!(this.cbm & e)
    }
    fbm(e, t) {
        t ? this.cbm |= e : this.cbm &= ~e
    }
    GetPbDataId() {
        return this.wDe
    }
    GetCreatureDataId() {
        return this.Wpo
    }
    GetPortalModel() {
        return this.IIl
    }
    GetTargetCreatureDataId() {
        return this.Tln
    }
    SetTargetCreatureDataId(e) {
        this.Tln = e
    }
    OnInitData(e) {
        var t = e.GetParam(SceneItemNoRenderPortalComponent_1)[0];
        return this.R0n = t, "Static" === this.R0n.Config.Type && (this.TIl = this.R0n.Config.LinkPortalEntityId), this.IIl = this.R0n.Config.PortalModel, e.EntityData && (this.wDe = e.EntityData?.v9n), this.Wpo = this.Entity.GetComponent(0).GetCreatureDataId(), !0
    }
    OnStart() {
        return this.ActorComp = this.Entity.GetComponent(214), !0
    }
    OnActivate() {
        return this.ActorComp?.Valid && (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.Rnn) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.Rnn), this.ActorComp?.GetIsSceneInteractionLoadCompleted()) && this.Rnn(), !0
    }
    OnEnd() {
        return EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.Rnn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.Rnn), this.RIl(), this.R6a(), !(this.Eel = void 0)
    }
    OnDisable(e) {
        this.Entity.IsInit && (this.RIl(), this.R6a())
    }
    U6a() {
        var e;
        return !!(4 & this.Entity.Flag && this.ActorComp && this.ActorComp?.GetIsSceneInteractionLoadCompleted() && (e = this.ActorComp.CreatureData.GetEntityOnlineInteractType(), LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(e, !1)))
    }
    xka() {
        !this.U6a() || this.IsPortalPrepared || (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition && this.GetOrCreateWpStreamingPortal(), this.fbm(1, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39, "无画面传送门: PreparePortal Success", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe], ["PlaneTransform", this.ActorComp?.ActorTransform], ["PortalStateFlags", this.cbm]))
    }
    R6a() {
        this.IsPortalPrepared && (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition && this.gbm(), this.fbm(1, !1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("SceneItem", 39, "无画面传送门: UnPreparePortal Success", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe], ["PortalStateFlags", this.cbm])
    }
    CanConnectPortal() {
        var e;
        return !!(4 & this.Entity.Flag) && !(!this.ActorComp?.GetIsSceneInteractionLoadCompleted() || (e = this.ActorComp.CreatureData.GetEntityOnlineInteractType(), !LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(e, !1)) || !this.IsPortalPrepared || !(e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.TIl)?.Entity)?.GetComponent(1) || (e = e.GetComponent(229)) && !e.IsPortalPrepared)
    }
    LIl() {
        var e, t, r;
        this.CanConnectPortal() && !this.IsPortalConnected && (e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.TIl))?.Valid && (t = e.Entity.GetComponent(0).GetCreatureDataId(), r = e.Entity.GetComponent(229), this.SetTargetCreatureDataId(t), r?.SetTargetCreatureDataId(this.GetCreatureDataId()), this.Cbm(r?.GetOrCreateWpStreamingPortal()), r?.Cbm(this.GetOrCreateWpStreamingPortal()), this.AfterConnectPair(), r?.AfterConnectPair(), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity, this._ln) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, e, EventDefine_1.EEventName.RemoveEntity, this._ln))
    }
    RIl() {
        var e;
        this.IsPortalConnected && (e = (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.TIl)?.Entity)?.GetComponent(229), this.SetTargetCreatureDataId(0), e?.SetTargetCreatureDataId(0), this.Cbm(void 0), e?.Cbm(void 0), this.AfterDisconnectPair(), e?.AfterDisconnectPair())
    }
    AfterConnectPair() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39, "无画面传送门: AfterConnectPair", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe]), this.fbm(2, !0), this.Nla()
    }
    AfterDisconnectPair() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39, "无画面传送门: AfterDisconnectPair", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe]), this.fbm(2, !1), this.tTa()
    }
    GetOrCreateWpStreamingPortal() {
        if (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition) {
            if (!this.dbm?.IsValid()) {
                let e = this.GetTeleportToSelfTransformProxy();
                e = e || Transform_1.Transform.Create(this.ActorComp?.ActorTransform), this.dbm = ActorSystem_1.ActorSystem.Get(UE.WorldPartitionStreamingPortal.StaticClass(), e.ToUeTransform(), this.ActorComp?.Owner)
            }
            return this.dbm
        }
    }
    gbm() {
        ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition && (this.dbm?.IsValid() && (this.dbm.GetTargetStreamingSourceComponent()?.IsValid() && this.dbm.SetTargetStreamingSourceComponent(void 0), ActorSystem_1.ActorSystem.Put("SceneItemNoRenderPortalComponent.ClearWpStreamingPortal", this.dbm)), this.dbm = void 0)
    }
    Cbm(e) {
        ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition && this.dbm?.IsValid() && this.dbm.SetTargetStreamingSourceComponent(e?.GetStreamingSourceComponent())
    }
    GetTriggerActor() {
        if (this.Eel) return this.Eel;
        var e = this.ActorComp?.GetInteractionMainActor();
        if (e) {
            e = e.GetActorByKey(TELEPORT_TRIGGER_REF);
            if (e) return this.Eel = e
        }
    }
    GetTriggerComp() {
        var e = this.GetTriggerActor();
        if (e) return e.GetComponentByClass(UE.ShapeComponent.StaticClass())
    }
    GetTeleportToSelfTransformProxy() {
        var e = this.GetTriggerActor();
        if (e) {
            var t = this.R0n?.Config.TeleportToSelfPos;
            if (t) return this.Rd_ || (this.Rd_ = Transform_1.Transform.Create()), this.Rd_.SetScale3D(Vector_1.Vector.OneVectorProxy), this.Rd_.GetLocation().FromConfigVector(t), this.Rd_.SetRotation(e.K2_GetActorRotation().Quaternion()), this.Rd_
        }
    }
    Nla() {
        var e = this.GetTriggerActor(),
            t = this.GetTriggerComp();
        e && t && (t.SetUseCCD(!0), e.OnActorBeginOverlap.Add((e, t) => {
            this.Fla(t)
        }))
    }
    tTa() {
        var e = this.GetTriggerActor(),
            t = this.GetTriggerComp();
        e?.OnActorBeginOverlap.Clear(), t?.SetUseCCD(!1)
    }
    Fla(t) {
        var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        if (r) {
            var i = r.GetComponent(242);
            let e = void 0;
            if ((e = (i?.IsDriver ? i?.VehicleEntity?.GetComponent(247) : r.GetComponent(3))?.Actor) && t && (t === e || t instanceof UE.BP_BaseItem_C))
                if (SceneItemNoRenderPortalComponent_1.P6a.has(t)) Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: actor正在传送中，不允许重复触发", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe]);
                else {
                    r = r.GetComponent(70);
                    if (!r?.GetHoldingEntity() || t !== r?.GetHoldingActor()) {
                        var r = ActorUtils_1.ActorUtils.GetEntityByActor(t),
                            o = r?.Entity?.GetComponent(1),
                            o = (o?.ResetAllCachedTime(), o ? this.Ull(o) : this.dIa(t));
                        if (i?.IsDriver || o) {
                            o = this.lFl(t);
                            if (o)
                                if (this.Dll(t, t === e)) {
                                    if (r?.Valid) {
                                        o = r.Entity.GetComponent(167);
                                        if (o && o.CurrentState instanceof SceneItemManipulableCastProjectileState_1.SceneItemManipulatableCastProjectileState) return
                                    }
                                    t !== this.ActorComp?.Owner && this.g4a(t, t === e, i?.IsDriver ? i?.VehicleEntity : void 0)
                                } else Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: 无法安全通过传送门，忽略", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe]);
                            else Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: 不满足过门条件组，忽略", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe])
                        } else(o = r?.Entity?.GetComponent(167)) && o.CurrentState instanceof SceneItemManipulableCastState_1.SceneItemManipulableCastState && (i = o.CurrentState).HasHitCallback() && i.CallHitCallback(t, this.ActorComp?.Owner), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: 不是从正面进入传送门，忽略", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe])
                    }
                }
        }
    }
    g4a(r, i, o) {
        if (!SceneItemNoRenderPortalComponent_1.P6a.has(r)) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: BeforeTeleport", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe], ["ActorPos", Vector_1.Vector.Create(r?.D_GetTransform().GetLocation())], ["ActorRot", Rotator_1.Rotator.Create(r?.D_GetTransform().Rotator())]);
            let e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(this.Tln)?.Entity;
            var a = (e = e || EntitySystem_1.EntitySystem.Get(this.Tln))?.GetComponent(229),
                s = this.GetTriggerActor()?.D_GetTransform(),
                n = a?.GetTriggerActor()?.D_GetTransform();
            if (s && n) {
                var l = r.D_GetTransform();
                if (i) {
                    var _ = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
                    if (_?.Valid) {
                        var h = a?.R0n?.Config.GravityConfig?.GravityDirection,
                            h = GravityUtils_1.GravityUtils.GetGravityDirectionByConfigAndActor(h, a?.ActorComp);
                        let t = a?.GetTeleportToSelfTransformProxy()?.ToUeTransform();
                        if (!t) {
                            if (o) {
                                var c = o.GetComponent(249);
                                c && c.VehicleMovement?.IsValid && (this.sSl.DeepCopy(c.VehicleMovement.Velocity), this.ETg.DeepCopy(c.GravityDirect))
                            } else {
                                c = r.GetComponentByClass(UE.CharacterMovementComponent.StaticClass());
                                if (!c) return;
                                this.sSl.DeepCopy(c.Velocity), this.ETg.DeepCopy(c.Kuro_GetGravityDirect())
                            }
                            var c = -this.sSl.DotProduct(this.ETg),
                                c = (this.ETg.Multiply(c, MathUtils_1.MathUtils.CommonTempVector), this.sSl.AdditionEqual(MathUtils_1.MathUtils.CommonTempVector), r.D_GetActorForwardVector()),
                                m = this.GetTriggerActor().D_GetActorForwardVector().op_Multiply(-1);
                            let e = m;
                            0 < MathUtils_1.MathUtils.DotProduct(m, this.sSl) ? e = this.sSl : 0 < MathUtils_1.MathUtils.DotProduct(m, c) && (e = c), t = PortalUtils_1.PortalUtils.GetMappingOffsetTransformByPortalTransform(l, s, n, h, e, o ? PORTAL_TELEPORT_VEHICLE_OFFSET : PORTAL_TELEPORT_OFFSET)
                        }
                        const v = new NoRenderPortalTeleportParam(r, i, o, this, t);
                        v.AfterTeleportGravityDirect = h;
                        var m = o?.GetComponent(72) ?? _.Entity?.GetComponent(72),
                            h = (m && (c = m.GetEnableMovementSync(), v.OriginEnableMovementSync = c) && m.SetEnableMovementSync(!1, "无画面传送门: 传送开始"), _.Entity?.GetComponent(3)),
                            o = h?.MoveComp?.CharacterMovement;
                        o && (c = o.MovementMode, m = o.CustomMovementMode, 6 === c) && m === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_CLIMB && h?.Actor.KuroSetMovementMode({
                            Mode: 3,
                            Context: "[SceneItemNoRenderPortalComponent.BeforeTeleport]"
                        }), SceneItemNoRenderPortalComponent_1.P6a.add(r), this.p4a(v)
                    } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 7, "无画面传送门: 失败,找不到当前玩家角色")
                } else {
                    SceneItemNoRenderPortalComponent_1.P6a.add(r);
                    _ = a?.GetTeleportToSelfTransformProxy()?.ToUeTransform() ?? PortalUtils_1.PortalUtils.GetMappingTransformByPortalTransform(l, s, n);
                    const v = new NoRenderPortalTeleportParam(r, i, void 0, this, _);
                    void this.p4a(v)
                }
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 39, "无画面传送门: 失败,传送门Transform不合法")
        }
    }
    p4a(e) {
        var t, r = e.AfterTeleportTransform.GetLocation(),
            i = e.AfterTeleportTransform.Rotator(),
            o = e.AfterTeleportGravityDirect;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: ExecTeleport", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe], ["ActorPos", e.OtherActor?.D_GetTransform().GetLocation()], ["ActorRot", e.OtherActor?.D_GetTransform().Rotator()], ["TargetPos", r], ["TargetRot", i], ["TargetGravityDirect", o]), e.IsRole ? (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(242)?.IsDriver, this.v4a(e), t = (t ? ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle : ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer).bind(ControllerHolder_1.ControllerHolder.TeleportController), (ControllerHolder_1.ControllerHolder.TeleportController.QueryCanTeleportNoLoading(r) ? (SceneItemNoRenderPortalComponent_1.PlayNoLoadingPassPortalEffects(this.R0n?.Config.TeleportSceneEffect?.ScreenEffectPath, this.R0n?.Config.TeleportSceneEffect?.WorldEffectPath, NO_LOADING_SCREEN_EFFECT_MAX_INTERVAL), t({
            ClientReason: "无画面传送门传送",
            TargetPosition: r,
            TargetRotation: i,
            TargetGravityDirect: o,
            TeleportMode: 1,
            KeepCameraRelativeRotation: !0,
            KeepSpeedRelativeRotation: !0,
            NeedRequestToServer: !1,
            NeedWaitStreaming: !1
        })) : t({
            ClientReason: "无画面传送门传送",
            TargetPosition: r,
            TargetRotation: i,
            TargetGravityDirect: o,
            TeleportMode: 0,
            Option: TeleportTransitionHelper_1.TeleportTransitionHelper.ParseTeleportTransitionOptionToPb(this.R0n?.Config.TeleportLoadingEffect),
            NeedRequestToServer: !1
        })).finally(() => {
            this.f4a(e)
        })) : (e.OtherActor.D_K2_KuroTeleportTo(r, i), this.f4a(e))
    }
    f4a(e) {
        var t;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: AfterTeleport", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe], ["ActorPos", Vector_1.Vector.Create(e.OtherActor?.D_GetTransform().GetLocation())], ["ActorRot", Rotator_1.Rotator.Create(e.OtherActor?.D_GetTransform().Rotator())]), e.IsRole && ((t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid ? e.OriginEnableMovementSync && (e.VehicleEntity?.GetComponent(72) ?? t.Entity?.GetComponent(72))?.SetEnableMovementSync(!0, "无画面传送门: 传送完成") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Teleport", 7, "无画面传送门:失败,找不到当前玩家角色")), TimerSystem_1.TimerSystem.Next(() => {
            SceneItemNoRenderPortalComponent_1.P6a.delete(e.OtherActor)
        })
    }
    v4a(e) {
        if (e.AfterTeleportTransform) {
            const t = this.wDe,
                r = e.AfterTeleportTransform.GetLocation(),
                i = e.AfterTeleportTransform.Rotator();
            e = e.VehicleEntity?.GetComponent(0)?.GetCreatureDataId() ?? 0;
            LevelGeneralNetworks_1.LevelGeneralNetworks.RequestClientTeleportByNoRenderPortal(t, e, r, i, e => {
                e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "无画面传送门: RequestRolePassPortal请求失败", ["ConfigId", t], ["Location", r], ["Rotation", i], ["Code", e?.Q4n])
            })
        } else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "无画面传送门: RequestRolePassPortal获取Transform出错", ["ConfigId", this.wDe])
    }
    dIa(e) {
        var t, r, i = this.GetTriggerActor();
        return !!i && (t = Vector_1.Vector.Create(i.D_K2_GetActorLocation()), e = Vector_1.Vector.Create(e.D_K2_GetActorLocation()), i = Vector_1.Vector.Create(i.D_GetActorForwardVector()), r = Vector_1.Vector.Create(), e.Subtraction(t, r), r.Z = 0, r.Normalize(), i.DotProduct(r) > -MathUtils_1.MathUtils.SmallNumber)
    }
    Ull(e) {
        var t, r, i, o = this.GetTriggerActor();
        return !!o && (i = Vector_1.Vector.Create(o.D_K2_GetActorLocation()), t = Vector_1.Vector.Create(e.ActorLocationProxy), e = Vector_1.Vector.Create(e.LastActorLocation), o = Vector_1.Vector.Create(o.D_GetActorForwardVector()), r = Vector_1.Vector.Create(), e.Subtraction(i, r), r.Normalize(), i = o.DotProduct(r) > -MathUtils_1.MathUtils.SmallNumber, e.Subtraction(t, r), r.Normalize(), e = o.DotProduct(r) > -MathUtils_1.MathUtils.SmallNumber, i) && e
    }
    Dll(t, r) {
        var i = ModelManager_1.ModelManager.CreatureModel?.GetEntity(this.Tln)?.Entity?.GetComponent(229);
        if (!i) return !1;
        if (r && t instanceof TsBaseCharacter_1.default && t.CharacterActorComponent) {
            r = t.GetComponentByClass(UE.CharacterMovementComponent.StaticClass());
            if (!r) return !1;
            var o = i?.R0n?.Config.GravityConfig?.GravityDirection,
                o = GravityUtils_1.GravityUtils.GetGravityDirectionByConfigAndActor(o, i?.ActorComp);
            let e = i.GetTeleportToSelfTransformProxy();
            if (!e) {
                var a = this.GetTriggerActor()?.D_GetTransform(),
                    i = i.GetTriggerActor()?.D_GetTransform();
                if (!a || !i) return !1;
                e = PortalUtils_1.PortalUtils.GetMappingOffsetTransformByPortalTransform(t.D_GetTransform(), a, i, o, r.Velocity, PORTAL_TELEPORT_OFFSET)
            }
            if (!e) return !1;
            this.Rll(e.GetLocation(), e.GetLocation(), void 0, t.CharacterActorComponent) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: 检查到玩家出门位置有碰撞，有穿地风险", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe]), ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(PORTAL_DEBUG_KEY)) && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText("无画面传送门: 检查到玩家出门位置有碰撞，有穿地风险")
        }
        return !0
    }
    lFl(e) {
        var t, r = this.R0n?.Config.Condition;
        return !r || (t = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id), ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(r, e, t))
    }
    static PlayNoLoadingPassPortalEffects(e, t, r) {
        this.UIl(), e && (this.DIl = ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(e)), t && (this.AIl = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, Global_1.Global.BaseCharacter?.D_GetTransform(), t, "[SceneItemNoRenderPortalComponent.PlayPortalScreenEffect]", new EffectContext_1.EffectContext(Global_1.Global.BaseCharacter?.GetEntityIdNoBlueprint())), EffectSystem_1.EffectSystem.SetEffectIgnoreVisibilityOptimize(this.AIl, !0)), this.xIl?.Valid() && TimerSystem_1.TimerSystem.Remove(this.xIl), this.xIl = TimerSystem_1.TimerSystem.Delay(() => {
            this.UIl()
        }, r)
    }
    static UIl() {
        this.DIl && ModelManager_1.ModelManager.ScreenEffectModel?.EndScreenEffect(this.DIl), this.DIl = void 0, this.AIl && EffectSystem_1.EffectSystem.IsValid(this.AIl) && EffectSystem_1.EffectSystem.StopEffectById(this.AIl, "[SceneItemNoRenderPortalComponent.EndPortalScreenEffects]", !1), this.AIl = void 0, this.xIl?.Valid() && TimerSystem_1.TimerSystem.Remove(this.xIl), this.xIl = void 0
    }
    Rll(e, t, r, i) {
        return this.Lll || (this.Lll = UE.NewObject(UE.TraceCapsuleElement.StaticClass()), this.Lll.bIsSingle = !0, this.Lll.bIgnoreSelf = !0, this.Lll.bTraceComplex = !1, this.Lll.WorldContextObject = GlobalData_1.GlobalData.World, this.Lll.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround)), this.Lll.Radius = i.ScaledRadius, this.Lll.HalfHeight = i.ScaledHalfHeight, this.Lll.ActorsToIgnore.Empty(), this.Lll.ActorsToIgnore.Add(i.Actor), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.Lll, e), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.Lll, t), ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(PORTAL_DEBUG_KEY) ? (UE.KismetSystemLibrary.DrawDebugLine(GlobalData_1.GlobalData.World, new UE.Vector(e.X, e.Y, e.Z), new UE.Vector(t.X, t.Y, t.Z), new UE.LinearColor(0, 0, 1, 1), 5, 5), this.Lll.SetDrawDebugTrace(2), this.Lll.DrawTime = 5, this.Lll.SetTraceColor(0, 1, 0, 1), this.Lll.SetTraceHitColor(1, 0, 0, 1)) : this.Lll.SetDrawDebugTrace(0), !(!TraceElementCommon_1.TraceElementCommon.CapsuleTrace(this.Lll, "SceneItemNoRenderPortalComponent.RoleTeleportTraceBlock") || !this.Lll.HitResult?.bBlockingHit || (r && TraceElementCommon_1.TraceElementCommon.GetHitLocation(this.Lll.HitResult, 0, r), 0))
    }
};
SceneItemNoRenderPortalComponent.DIl = void 0, SceneItemNoRenderPortalComponent.AIl = void 0, SceneItemNoRenderPortalComponent.xIl = void 0, SceneItemNoRenderPortalComponent.P6a = new Set, SceneItemNoRenderPortalComponent = SceneItemNoRenderPortalComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(229)], SceneItemNoRenderPortalComponent), exports.SceneItemNoRenderPortalComponent = SceneItemNoRenderPortalComponent;
//# sourceMappingURL=SceneItemNoRenderPortalComponent.js.map