"use strict";
var SceneItemNoRenderPortalComponent_1, __decorate = this && this.__decorate || function (e, t, r, o) {
    var i, a = arguments.length,
        n = a < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, r) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, r, o);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (n = (a < 3 ? i(n) : 3 < a ? i(t, r, n) : i(t, r)) ||
            n);
    return 3 < a && n && Object.defineProperty(t, r, n), n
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
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Quat_1 = require("../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../../../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    InputEnums_1 = require("../../../../Input/InputEnums"),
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
    PORTAL_TELEPORT_OFFSET = 0,
    PORTAL_TELEPORT_VEHICLE_OFFSET = 0,
    NO_LOADING_SCREEN_EFFECT_MAX_INTERVAL = 1e3,
    PORTAL_REENTER_GRAVITY_ONLY_DOT_THRESHOLD = .98,
    PORTAL_REENTER_COOLDOWN_MS = 2e3,
    PORTAL_ENTER_DIRECTION_DOT_THRESHOLD = 0,
    PORTAL_DEFAULT_DIRECTION_VALUE = 0,
    PORTAL_TEMP_VECTOR_COUNT = 6,
    PORTAL_MOVE_FORWARD_INPUT_SCALE = 1,
    INVALID_VEHICLE_SERVER_ENTITY_ID = 0,
    BLACK_HOLE_SHIELD_RETRACT_DURATION_MS = 3e3;
class NoRenderPortalTeleportParam {
    constructor(e, t, r, o, i, a) {
        this.OtherActor = e, this.IsRole = t, this.OtherEntity = r, this.VehicleEntity = o, this.InPortalComp = i,
            this.AfterTeleportTransform = a, this.OriginEnableMovementSync = !1, this.AfterTeleportGravityDirect =
            void 0
    }
}
class PortalRecentTeleportRecord {
    constructor() {
        this.PortalPbDataId = INVALID_ENTITY, this.LastTeleportTimeMs = 0, this.HasLeftTrigger = !1
    }
}
let SceneItemNoRenderPortalComponent = SceneItemNoRenderPortalComponent_1 =
    class SceneItemNoRenderPortalComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.sSl = Vector_1.Vector.Create(), this.ITg = Vector_1.Vector.Create(), this
                .IIl = "A", this.wDe = 0, this.Wpo = 0, this.TIl = INVALID_ENTITY, this.Tln = INVALID_ENTITY, this
                .ActorComp = void 0, this.Eel = void 0, this.Rd_ = void 0, this.cbm = 0, this.R0n = void 0, this
                .tRg = void 0, this.Rnn = () => {
                    this.xka(), this.LIl()
                }, this._ln = (e, t) => {
                    var r;
                    t?.Valid && (r = t.Entity.GetComponent(0)
                        ?.GetPbDataId()) && this.TIl === r && (EventSystem_1.EventSystem.HasWithTarget(t,
                            EventDefine_1.EEventName.RemoveEntity, this._ln) && EventSystem_1.EventSystem
                        .RemoveWithTargetUseKey(this, t, EventDefine_1.EEventName.RemoveEntity, this._ln), this
                        .RIl())
                }, this.dbm = void 0, this.qrg = (e, t) => {
                    if (!e) {
                        let e = ActorUtils_1.ActorUtils.GetEntityByActor(t, !1)
                            ?.Entity?.GetComponent(221);
                        if (t !== this.tRg) {
                            if (ControllerHolder_1.ControllerHolder.RoleTriggerController.GetMyRoleTrigger() !== t)
                                return;
                            if (Global_1.Global.BaseCharacter !== this.tRg) return;
                            e = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint()
                                ?.GetComponent(221)
                        }
                        e && (e.RemoveTag(1101248011), this.iRg())
                    }
                }, this.Lll = void 0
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
            return this.R0n = t, "Static" === this.R0n.Config.Type && (this.TIl = this.R0n.Config
                    .LinkPortalEntityId), this.IIl = this.R0n.Config.PortalModel, e.EntityData && (this.wDe = e
                    .EntityData?.v9n), this.Wpo = this.Entity.GetComponent(0)
                .GetCreatureDataId(), !0
        }
        OnStart() {
            return this.ActorComp = this.Entity.GetComponent(218), !0
        }
        OnActivate() {
            return this.ActorComp?.Valid && (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1
                    .EEventName.OnSceneInteractionLoadCompleted, this.Rnn) || EventSystem_1.EventSystem
                .AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.Rnn),
                this.ActorComp?.GetIsSceneInteractionLoadCompleted()) && this.Rnn(), !0
        }
        OnEnd() {
            return EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), EventSystem_1.EventSystem.HasWithTarget(
                    this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.Rnn) &&
                EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionLoadCompleted, this.Rnn), this.iRg(), this.RIl(), this.R6a(), !(this.Eel =
                    void 0)
        }
        OnDisable(e) {
            this.Entity.IsInit && (this.RIl(), this.R6a())
        }
        U6a() {
            var e;
            return !!(4 & this.Entity.Flag && this.ActorComp && this.ActorComp
            ?.GetIsSceneInteractionLoadCompleted() && (e = this.ActorComp.CreatureData
                    .GetEntityOnlineInteractType(), LevelGamePlayController_1.LevelGamePlayController
                    .MultiplayerLimitTypeCheck(e, !1)))
        }
        xka() {
            !this.U6a() || this.IsPortalPrepared || (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition &&
                this.GetOrCreateWpStreamingPortal(), this.fbm(1, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "SceneItem", 39, "无画面传送门: PreparePortal Success", ["CreatureDataId", this.Wpo], ["PbDataId",
                        this.wDe
                    ], ["PlaneTransform", this.ActorComp?.ActorTransform], ["PortalStateFlags", this.cbm]))
        }
        R6a() {
            this.IsPortalPrepared && (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition && this.gbm(),
                this.fbm(1, !1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("SceneItem", 39,
                "无画面传送门: UnPreparePortal Success", ["CreatureDataId", this.Wpo], ["PbDataId", this.wDe], [
                    "PortalStateFlags", this.cbm
                ])
        }
        CanConnectPortal() {
            var e;
            return !!(4 & this.Entity.Flag) && !(!this.ActorComp?.GetIsSceneInteractionLoadCompleted() || (e = this
                    .ActorComp.CreatureData.GetEntityOnlineInteractType(), !LevelGamePlayController_1
                    .LevelGamePlayController.MultiplayerLimitTypeCheck(e, !1)) || !this.IsPortalPrepared || !(
                    e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.TIl)
                    ?.Entity)
                ?.GetComponent(1) || (e = e.GetComponent(233)) && !e.IsPortalPrepared)
        }
        LIl() {
            var e, t, r;
            this.CanConnectPortal() && !this.IsPortalConnected && (e = ModelManager_1.ModelManager.CreatureModel
                    ?.GetEntityByPbDataId(this.TIl))
                ?.Valid && (t = e.Entity.GetComponent(0)
                    .GetCreatureDataId(), r = e.Entity.GetComponent(233), this.SetTargetCreatureDataId(t), r
                    ?.SetTargetCreatureDataId(this.GetCreatureDataId()), this.Cbm(r
                ?.GetOrCreateWpStreamingPortal()), r?.Cbm(this.GetOrCreateWpStreamingPortal()), this
                    .AfterConnectPair(), r?.AfterConnectPair(), EventSystem_1.EventSystem.HasWithTarget(e,
                        EventDefine_1.EEventName.RemoveEntity, this._ln) || EventSystem_1.EventSystem
                    .AddWithTargetUseHoldKey(this, e, EventDefine_1.EEventName.RemoveEntity, this._ln))
        }
        RIl() {
            var e;
            this.IsPortalConnected && (e = (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.TIl)
                    ?.Entity)
                ?.GetComponent(233), this.SetTargetCreatureDataId(0), e?.SetTargetCreatureDataId(0), this.Cbm(
                    void 0), e?.Cbm(void 0), this.AfterDisconnectPair(), e?.AfterDisconnectPair())
        }
        AfterConnectPair() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39, "无画面传送门: AfterConnectPair", [
                "CreatureDataId", this.Wpo
            ], ["PbDataId", this.wDe]), this.fbm(2, !0), this.Nla()
        }
        AfterDisconnectPair() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39, "无画面传送门: AfterDisconnectPair", [
                "CreatureDataId", this.Wpo
            ], ["PbDataId", this.wDe]), this.fbm(2, !1), this.tTa()
        }
        GetOrCreateWpStreamingPortal() {
            if (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition) {
                if (!this.dbm?.IsValid()) {
                    let e = this.GetTeleportToSelfTransformProxy();
                    e = e || Transform_1.Transform.Create(this.ActorComp?.ActorTransform), this.dbm = ActorSystem_1
                        .ActorSystem.Get(UE.WorldPartitionStreamingPortal.StaticClass(), e.ToUeTransform(), this
                            .ActorComp?.Owner)
                }
                return this.dbm
            }
        }
        gbm() {
            ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition && (this.dbm?.IsValid() && (this.dbm
                    .GetTargetStreamingSourceComponent()
                    ?.IsValid() && this.dbm.SetTargetStreamingSourceComponent(void 0), ActorSystem_1.ActorSystem
                    .Put("SceneItemNoRenderPortalComponent.ClearWpStreamingPortal", this.dbm)), this.dbm =
                void 0)
        }
        Cbm(e) {
            ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition && this.dbm?.IsValid() && this.dbm
                .SetTargetStreamingSourceComponent(e?.GetStreamingSourceComponent())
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
                var t, r = this.R0n?.Config.AfterTeleportConfig?.TeleportToSelfPos;
                if (r) return this.Rd_ || (this.Rd_ = Transform_1.Transform.Create()), this.Rd_.SetScale3D(Vector_1
                        .Vector.OneVectorProxy), (t = this.Rd_.GetLocation())
                    .FromConfigVector(r), r = Vector_1.Vector.Create(e.D_K2_GetActorLocation()), t
                    .AdditionEqual(r), this.Rd_.SetRotation(e.K2_GetActorRotation()
                        .Quaternion()), this.Rd_
            }
        }
        GetBuffEffectIds() {
            return this.R0n?.Config.AfterTeleportConfig?.BuffEffectIds
        }
        GetAllowTeleportEntityConfigIds() {
            return this.R0n?.Config.NpcMonsterEntityIds
        }
        Nla() {
            var e = this.GetTriggerActor(),
                t = this.GetTriggerComp();
            e && t && (t.SetUseCCD(!0), e.OnActorBeginOverlap.Add((e, t) => {
                this.Fla(t)
            }), e.OnActorEndOverlap.Add((e, t) => {
                this.uZp(t)
            }))
        }
        tTa() {
            var e = this.GetTriggerActor(),
                t = this.GetTriggerComp();
            e?.OnActorBeginOverlap.Clear(), e?.OnActorEndOverlap.Clear(), t?.SetUseCCD(!1), this.cZp()
        }
        uZp(e) {
            e && this.dZp(e)
        }
        Fla(o) {
            if (o) {
                var i = ActorUtils_1.ActorUtils.GetEntityByActor(o, !1);
                let t = void 0,
                    r = !1;
                if (i?.EntityType === Protocol_1.Aki.Protocol.kks.Proto_Npc || i?.EntityType === Protocol_1.Aki
                    .Protocol.kks.Proto_Monster) {
                    var a = this.GetAllowTeleportEntityConfigIds();
                    if (!a) return void(Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 79,
                        "无画面传送门: 该传送门不支持非玩家实体传送", ["EntityConfigId", this.wDe]));
                    if (!a.includes(i.PbDataId)) return void(Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem",
                        79, "无画面传送门: 非玩家实体不在允许传送的列表中", ["AllowTeleportEntityConfigIds", a], [
                            "EntityConfigId", i.PbDataId
                        ]))
                } else {
                    a = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
                    if (!a) return;
                    var n = a.GetComponent(246);
                    let e = void 0;
                    if (!(e = (n?.IsDriver ? n?.VehicleEntity?.GetComponent(251) : a.GetComponent(3))
                            ?.Actor)) return;
                    if (o !== e && !(o instanceof UE.BP_BaseItem_C)) return;
                    if (SceneItemNoRenderPortalComponent_1.P6a.has(o)) return void(Log_1.Log.CheckInfo() && Log_1
                        .Log.Info("SceneItem", 39, "无画面传送门: actor正在传送中，不允许重复触发", ["CreatureDataId", this
                            .Wpo], ["PbDataId", this.wDe]));
                    a = a.GetComponent(72);
                    if (a?.GetHoldingEntity() && o === a?.GetHoldingActor()) return;
                    var a = i?.Entity?.GetComponent(1),
                        s = (a?.ResetAllCachedTime(), this.R0n?.Config.NoBlindSpot ?? !1);
                    if (!s) {
                        var s = a ? this.Ull(a) : this.dIa(o);
                        if (!n?.IsDriver && !s) return (a = i?.Entity?.GetComponent(170)) && a
                            .CurrentState instanceof SceneItemManipulableCastState_1
                            .SceneItemManipulableCastState && (s = a.CurrentState)
                            .HasHitCallback() && s.CallHitCallback(o, this.ActorComp?.Owner), void(Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: 不是从正面进入传送门，忽略", [
                                    "CreatureDataId", this.Wpo
                                ], ["PbDataId", this.wDe]))
                    }
                    if (r = o === e, t = n?.IsDriver ? n?.VehicleEntity : void 0, r && !this.mZp(o, t)) return void(
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 105, "无画面传送门: 出口门防抖拦截本次触发", [
                            "CreatureDataId", this.Wpo
                        ], ["PbDataId", this.wDe]))
                }
                a = this.lFl(o);
                if (a)
                    if (this.Dll(o, r)) {
                        if (i?.Valid) {
                            s = i.Entity.GetComponent(170);
                            if (s && s.CurrentState instanceof SceneItemManipulableCastProjectileState_1
                                .SceneItemManipulatableCastProjectileState) return
                        }
                        o !== this.ActorComp?.Owner && this.g4a(o, r, i?.Entity, t)
                    } else Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: 无法安全通过传送门，忽略", [
                        "CreatureDataId", this.Wpo
                    ], ["PbDataId", this.wDe]);
                else Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: 不满足过门条件组，忽略", [
                    "CreatureDataId", this.Wpo
                ], ["PbDataId", this.wDe])
            }
        }
        g4a(r, e, o, i) {
            if (!SceneItemNoRenderPortalComponent_1.P6a.has(r)) {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: BeforeTeleport", [
                    "CreatureDataId", this.Wpo
                ], ["PbDataId", this.wDe], ["ActorPos", Vector_1.Vector.Create(r?.D_GetTransform()
                    .GetLocation())], ["ActorRot", Rotator_1.Rotator.Create(r?.D_GetTransform()
                    .Rotator())]);
                var a = (ModelManager_1.ModelManager.CreatureModel?.GetEntity(this.Tln)
                        ?.Entity)
                    ?.GetComponent(233),
                    n = this.GetTriggerActor()
                    ?.D_GetTransform(),
                    s = a?.GetTriggerActor()
                    ?.D_GetTransform();
                if (n && s) {
                    var _ = r.D_GetTransform();
                    if (e) {
                        var l = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
                        if (l?.Valid) {
                            var h = a?.R0n?.Config.GravityConfig?.GravityDirection,
                                h = GravityUtils_1.GravityUtils.GetGravityDirectionByConfigAndActor(h, a
                                ?.ActorComp);
                            let t = a?.GetTeleportToSelfTransformProxy()
                                ?.ToUeTransform();
                            if (!t) {
                                if (i) {
                                    var c = i.GetComponent(253);
                                    c && c.VehicleMovement?.IsValid && (this.sSl.DeepCopy(c.VehicleMovement
                                        .Velocity), this.ITg.DeepCopy(c.GravityDirect))
                                } else {
                                    c = r.GetComponentByClass(UE.CharacterMovementComponent.StaticClass());
                                    if (!c) return;
                                    this.sSl.DeepCopy(c.Velocity), this.ITg.DeepCopy(c.Kuro_GetGravityDirect())
                                }
                                var c = -this.sSl.DotProduct(this.ITg),
                                    c = (this.ITg.Multiply(c, MathUtils_1.MathUtils.CommonTempVector), this.sSl
                                        .AdditionEqual(MathUtils_1.MathUtils.CommonTempVector), r
                                        .D_GetActorForwardVector()),
                                    m = this.GetTriggerActor()
                                    .D_GetActorForwardVector()
                                    .op_Multiply(-1);
                                let e = m;
                                0 < MathUtils_1.MathUtils.DotProduct(m, this.sSl) ? e = this.sSl : 0 < MathUtils_1
                                    .MathUtils.DotProduct(m, c) && (e = c), t = PortalUtils_1.PortalUtils
                                    .GetMappingOffsetTransformByPortalTransform(_, n, s, h, e, i ?
                                        PORTAL_TELEPORT_VEHICLE_OFFSET : PORTAL_TELEPORT_OFFSET, !0)
                            }
                            a?.XeC(t);
                            const T = new NoRenderPortalTeleportParam(r, e, o, i, this, t);
                            T.AfterTeleportGravityDirect = h;
                            var m = i?.GetComponent(74) ?? l.Entity?.GetComponent(74),
                                h = (m && (c = m.GetEnableMovementSync(), T.OriginEnableMovementSync = c) && m
                                    .SetEnableMovementSync(!1, "无画面传送门: 传送开始"), l.Entity?.GetComponent(3)),
                                i = h?.MoveComp?.CharacterMovement;
                            i && (c = i.MovementMode, m = i.CustomMovementMode, 6 === c) && m ===
                                CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_CLIMB && h?.Actor.KuroSetMovementMode({
                                    Mode: 3,
                                    Context: "[SceneItemNoRenderPortalComponent.BeforeTeleport]"
                                }), SceneItemNoRenderPortalComponent_1.P6a.add(r), this.rRg(r), this.p4a(T)
                        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 7, "无画面传送门: 失败,找不到当前玩家角色")
                    } else {
                        SceneItemNoRenderPortalComponent_1.P6a.add(r);
                        l = a?.GetTeleportToSelfTransformProxy()
                            ?.ToUeTransform() ?? PortalUtils_1.PortalUtils.GetMappingTransformByPortalTransform(_,
                                n, s);
                        a?.XeC(l);
                        const T = new NoRenderPortalTeleportParam(r, e, o, void 0, this, l);
                        void this.p4a(T)
                    }
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 39, "无画面传送门: 失败,传送门Transform不合法")
            }
        }
        XeC(e) {
            var t, r, o = (this.R0n?.Config.AfterTeleportConfig)
                ?.Direction;
            o && (t = Quat_1.Quat.Create(), (r = Rotator_1.Rotator.Create())
                .Set(o.Y ?? PORTAL_DEFAULT_DIRECTION_VALUE, o.Z ?? PORTAL_DEFAULT_DIRECTION_VALUE, o.X ??
                    PORTAL_DEFAULT_DIRECTION_VALUE), e.SetRotation(r.Quaternion(t)
                    .ToUeQuat()))
        }
        p4a(e) {
            var t, r = e.AfterTeleportTransform.GetLocation(),
                o = e.AfterTeleportTransform.Rotator(),
                i = e.AfterTeleportGravityDirect;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: ExecTeleport", ["CreatureDataId", this
                .Wpo
            ], ["PbDataId", this.wDe], ["ActorPos", e.OtherActor?.D_GetTransform()
                .GetLocation()
            ], ["ActorRot", e.OtherActor?.D_GetTransform()
                .Rotator()
            ], ["TargetPos", r], ["TargetRot", o], ["TargetGravityDirect", i]), e.IsRole ? (t = ModelManager_1
                .ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(246)
                ?.IsDriver, this.v4a(e), t = (t ? ControllerHolder_1.ControllerHolder.TeleportController
                    .TeleportPlayerInVehicle : ControllerHolder_1.ControllerHolder.TeleportController
                    .TeleportPlayer)
                .bind(ControllerHolder_1.ControllerHolder.TeleportController), (ControllerHolder_1
                    .ControllerHolder.TeleportController.QueryCanTeleportNoLoading(r) ? (
                        SceneItemNoRenderPortalComponent_1.PlayNoLoadingPassPortalEffects(this.R0n?.Config
                            .TeleportSceneEffect?.ScreenEffectPath, this.R0n?.Config.TeleportSceneEffect
                            ?.WorldEffectPath, NO_LOADING_SCREEN_EFFECT_MAX_INTERVAL), t({
                            ClientReason: "无画面传送门传送",
                            TargetPosition: r,
                            TargetRotation: o,
                            TargetGravityDirect: i,
                            TeleportMode: 1,
                            KeepCameraRelativeRotation: !0,
                            KeepSpeedRelativeRotation: !0,
                            NeedRequestToServer: !1,
                            NeedWaitStreaming: !1
                        })) : t({
                        ClientReason: "无画面传送门传送",
                        TargetPosition: r,
                        TargetRotation: o,
                        TargetGravityDirect: i,
                        TeleportMode: 0,
                        Option: TeleportTransitionHelper_1.TeleportTransitionHelper
                            .ParseTeleportTransitionOptionToPb(this.R0n?.Config.TeleportLoadingEffect),
                        NeedRequestToServer: !1
                    }))
                .finally(() => {
                    this.f4a(e)
                })) : (e.OtherActor.D_K2_KuroTeleportTo(r, o), this.f4a(e))
        }
        f4a(e) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: AfterTeleport", ["CreatureDataId",
                this.Wpo
            ], ["PbDataId", this.wDe], ["ActorPos", Vector_1.Vector.Create(e.OtherActor?.D_GetTransform()
                .GetLocation())], ["ActorRot", Rotator_1.Rotator.Create(e.OtherActor?.D_GetTransform()
                .Rotator())]);
            var t = (ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.TIl)
                    ?.Entity)
                ?.GetComponent(233),
                r = t?.GetBuffEffectIds();
            if (r) {
                var o = e.OtherEntity?.GetComponent(242);
                if (o?.Valid)
                    for (const i of r) o.AddCue(i, {
                        Instant: !0
                    })
            }
            e.IsRole && (t?.gZp(e.OtherActor), (r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)
                ?.Valid ? (e.OriginEnableMovementSync && (e.VehicleEntity?.GetComponent(74) ?? r.Entity
                        ?.GetComponent(74))
                    ?.SetEnableMovementSync(!0, "无画面传送门: 传送完成"), this.oRg()) : Log_1.Log.CheckWarn() && Log_1
                .Log.Warn("Teleport", 7, "无画面传送门:失败,找不到当前玩家角色")), TimerSystem_1.TimerSystem.Next(() => {
                SceneItemNoRenderPortalComponent_1.P6a.delete(e.OtherActor)
            })
        }
        rRg(e) {
            this.tRg = e;
            var t = this.Entity.GetComponent(147);
            if (t && 852834667 === t.StateTagId) {
                t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.TIl)
                    ?.Entity;
                if (t) {
                    e = ActorUtils_1.ActorUtils.GetEntityByActor(e, !1)
                        ?.Entity;
                    if (e) {
                        const r = e.GetComponent(221);
                        if (r) {
                            const o = 1101248011;
                            r.AddTag(o), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName
                                .OnActorInOutRangeLocal, this.qrg), TimerSystem_1.TimerSystem.Delay(() => {
                                r.RemoveTag(o), this.iRg()
                            }, BLACK_HOLE_SHIELD_RETRACT_DURATION_MS)
                        }
                    }
                }
            }
        }
        iRg() {
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.TIl)
                ?.Entity;
            e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.OnActorInOutRangeLocal, this
                .qrg) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName
                .OnActorInOutRangeLocal, this.qrg)
        }
        oRg() {
            var e = this.R0n?.Config.ActionAfterTeleport;
            e && "Dodge" === e && (ControllerHolder_1.ControllerHolder.InputController.InputAxis(InputEnums_1
                    .EInputAxis.MoveForward, PORTAL_MOVE_FORWARD_INPUT_SCALE), ControllerHolder_1
                .ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.闪避, 1))
        }
        v4a(e) {
            if (e.AfterTeleportTransform) {
                const t = this.wDe,
                    r = e.AfterTeleportTransform.GetLocation(),
                    o = e.AfterTeleportTransform.Rotator();
                e = e.VehicleEntity?.GetComponent(0)
                    ?.GetCreatureDataId() ?? INVALID_VEHICLE_SERVER_ENTITY_ID;
                LevelGeneralNetworks_1.LevelGeneralNetworks.RequestClientTeleportByNoRenderPortal(t, e, r, o, e => {
                    e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log
                        .Error("SceneItem", 39, "无画面传送门: RequestRolePassPortal请求失败", ["ConfigId", t], [
                            "Location", r
                        ], ["Rotation", o], ["Code", e?.Q4n])
                })
            } else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
                "无画面传送门: RequestRolePassPortal获取Transform出错", ["ConfigId", this.wDe])
        }
        gZp(t) {
            if (t?.IsValid()) {
                let e = SceneItemNoRenderPortalComponent_1.fZp.get(t);
                e || (e = new PortalRecentTeleportRecord, SceneItemNoRenderPortalComponent_1.fZp.set(t, e)), e
                    .PortalPbDataId = this.wDe, e.LastTeleportTimeMs = TimeUtil_1.TimeUtil.GetServerTimeStamp();
                var r = this.GetTriggerComp(),
                    o = this.GetTriggerActor(),
                    r = r?.IsOverlappingActor(t) ?? o?.IsOverlappingActor(t) ?? !1;
                e.HasLeftTrigger = !r
            }
        }
        dZp(e) {
            e?.IsValid() && (e = SceneItemNoRenderPortalComponent_1.fZp.get(e)) && e.PortalPbDataId === this.wDe &&
                (e.HasLeftTrigger = !0)
        }
        CZp(e) {
            var t = SceneItemNoRenderPortalComponent_1.fZp.get(e);
            t && t.PortalPbDataId === this.wDe && SceneItemNoRenderPortalComponent_1.fZp.delete(e)
        }
        pZp(e) {
            var t = SceneItemNoRenderPortalComponent_1.fZp.get(e);
            if (t) {
                if (e.IsValid() && t.PortalPbDataId === this.wDe) return t;
                SceneItemNoRenderPortalComponent_1.fZp.delete(e)
            }
        }
        static vZp() {
            for (; this.oWa.length < PORTAL_TEMP_VECTOR_COUNT;) this.oWa.push(Vector_1.Vector.Create())
        }
        mZp(e, t) {
            var r = this.pZp(e);
            if (r) {
                var o = TimeUtil_1.TimeUtil.GetServerTimeStamp();
                if (!r.HasLeftTrigger) return this.yZp("未离开出口Trigger，不允许再次触发", e, r, ["NowTimeMs", o]), !1;
                SceneItemNoRenderPortalComponent_1.vZp();
                var i = SceneItemNoRenderPortalComponent_1.oWa[0],
                    a = SceneItemNoRenderPortalComponent_1.oWa[1];
                if (!this.SZp(e, t, i, a)) return this.yZp("无法获取有效的速度方向或重力方向，保守拦截", e, r, ["NowTimeMs", o], [
                    "HasVehicleEntity", !!t
                ]), !1;
                t = SceneItemNoRenderPortalComponent_1.oWa[2];
                if (t.FromUeVector(this.GetTriggerActor()
                        ?.D_GetActorForwardVector() ?? Vector_1.Vector.ZeroVectorDouble), t.IsNearlyZero() || a
                    .IsNearlyZero()) return this.yZp("门Forward或重力方向非法，保守拦截", e, r, ["NowTimeMs", o], [
                    "PortalForwardDir", t
                ], ["GravityDir", a]), !1;
                t.Normalize(), a.Normalize();
                var n = SceneItemNoRenderPortalComponent_1.oWa[3],
                    s = (n.DeepCopy(i), SceneItemNoRenderPortalComponent_1.oWa[4]);
                if (s.DeepCopy(t), this.MZp(n, a), this.MZp(s, a), !n.IsNearlyZero() && !s.IsNearlyZero()) {
                    n.Normalize(), s.Normalize();
                    var _ = n.DotProduct(s);
                    if (_ >= PORTAL_ENTER_DIRECTION_DOT_THRESHOLD) {
                        var l = this.GetTriggerActor();
                        if (!l) return this.yZp("速度在门平面投影后仍指向远离门方向，且TriggerActor无效，拦截传送", e, r, ["NowTimeMs", o], [
                            "VelocityDir", i
                        ], ["GravityDir", a], ["PortalForwardDir", t], ["VelocityProject", n], [
                            "PortalForwardProject", s
                        ], ["ProjectedDot", _]), !1;
                        var h = SceneItemNoRenderPortalComponent_1.oWa[5],
                            l = (h.FromUeVector(e.D_K2_GetActorLocation()), MathUtils_1.MathUtils.CommonTempVector
                                .FromUeVector(l.D_K2_GetActorLocation()), h.SubtractionEqual(MathUtils_1.MathUtils
                                    .CommonTempVector), h.DotProduct(t));
                        if (l >= -MathUtils_1.MathUtils.SmallNumber) return this.yZp(
                            "速度在门平面投影后仍指向远离门方向，且角色仍在门前侧，拦截传送", e, r, ["NowTimeMs", o], ["VelocityDir", i], [
                                "GravityDir", a
                            ], ["PortalForwardDir", t], ["VelocityProject", n], ["PortalForwardProject", s],
                            ["ProjectedDot", _], ["PortalToActor", h], ["PortalSideDot", l]), !1
                    }
                }
                t = Math.abs(i.DotProduct(a));
                if (t >= PORTAL_REENTER_GRAVITY_ONLY_DOT_THRESHOLD) {
                    _ = o - r.LastTeleportTimeMs;
                    if (_ < PORTAL_REENTER_COOLDOWN_MS) return this.yZp("近似纯重力回落，且距离上次出门时间过近，拦截传送", e, r, [
                            "NowTimeMs", o
                        ], ["DeltaTimeMs", _], ["CooldownMs", PORTAL_REENTER_COOLDOWN_MS], ["GravityDot",
                        t], ["GravityOnlyDotThreshold", PORTAL_REENTER_GRAVITY_ONLY_DOT_THRESHOLD], [
                            "VelocityDir", i
                        ], ["GravityDir", a], ["VelocityProject", n], ["PortalForwardProject", s]), !1
                }
                this.CZp(e)
            }
            return !0
        }
        SZp(e, t, r, o) {
            if (t) {
                t = t.GetComponent(253);
                if (!t?.VehicleMovement?.IsValid) return !1;
                r.DeepCopy(t.VehicleMovement.Velocity), o.DeepCopy(t.GravityDirect)
            } else {
                t = e.GetComponentByClass(UE.CharacterMovementComponent.StaticClass());
                if (!t) return !1;
                r.DeepCopy(t.Velocity), o.DeepCopy(t.Kuro_GetGravityDirect())
            }
            return !r.IsNearlyZero() && !o.IsNearlyZero() && (r.Normalize(), o.Normalize(), !0)
        }
        MZp(e, t) {
            var r = Vector_1.Vector.Create(t);
            r.Multiply(e.DotProduct(t), r), e.SubtractionEqual(r)
        }
        cZp() {
            var e, t, r = [];
            for ([e, t] of SceneItemNoRenderPortalComponent_1.fZp) t.PortalPbDataId === this.wDe && r.push(e);
            let o = 0;
            for (const i of r) SceneItemNoRenderPortalComponent_1.fZp.delete(i) && o++;
            0 < o && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 105, "无画面传送门: 清理当前门实例关联的出口防抖记录", [
                "CreatureDataId", this.Wpo
            ], ["PbDataId", this.wDe], ["RemovedCount", o], ["RecentRecordCount",
                SceneItemNoRenderPortalComponent_1.fZp.size
            ])
        }
        yZp(e, t, r, ...o) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 105, "无画面传送门: 出口门防抖拦截", ["Reason", e], [
                "CreatureDataId", this.Wpo
            ], ["PbDataId", this.wDe], ["ActorName", t.GetName()], ["RecordPortalPbDataId", r
                .PortalPbDataId], ["RecordLastTeleportTimeMs", r.LastTeleportTimeMs], [
                "RecordHasLeftTrigger", r.HasLeftTrigger
            ], ["RecentRecordCount", SceneItemNoRenderPortalComponent_1.fZp.size], ...o)
        }
        dIa(e) {
            var t, r, o = this.GetTriggerActor();
            return !!o && (t = Vector_1.Vector.Create(o.D_K2_GetActorLocation()), e = Vector_1.Vector.Create(e
                    .D_K2_GetActorLocation()), o = Vector_1.Vector.Create(o.D_GetActorForwardVector()), r =
                Vector_1.Vector.Create(), e.Subtraction(t, r), r.Z = 0, r.Normalize(), o.DotProduct(r) > -
                MathUtils_1.MathUtils.SmallNumber)
        }
        Ull(e) {
            var t, r, o, i = this.GetTriggerActor();
            return !!i && (o = Vector_1.Vector.Create(i.D_K2_GetActorLocation()), t = Vector_1.Vector.Create(e
                    .ActorLocationProxy), e = Vector_1.Vector.Create(e.LastActorLocation), i = Vector_1.Vector
                .Create(i.D_GetActorForwardVector()), r = Vector_1.Vector.Create(), e.Subtraction(o, r), r
                .Normalize(), o = i.DotProduct(r) > -MathUtils_1.MathUtils.SmallNumber, e.Subtraction(t, r), r
                .Normalize(), e = i.DotProduct(r) > -MathUtils_1.MathUtils.SmallNumber, o) && e
        }
        Dll(t, r) {
            var o = ModelManager_1.ModelManager.CreatureModel?.GetEntity(this.Tln)
                ?.Entity?.GetComponent(233);
            if (!o) return !1;
            if (r && t instanceof TsBaseCharacter_1.default && t.CharacterActorComponent) {
                r = t.GetComponentByClass(UE.CharacterMovementComponent.StaticClass());
                if (!r) return !1;
                var i = o?.R0n?.Config.GravityConfig?.GravityDirection,
                    i = GravityUtils_1.GravityUtils.GetGravityDirectionByConfigAndActor(i, o?.ActorComp);
                let e = o.GetTeleportToSelfTransformProxy();
                if (!e) {
                    var a = this.GetTriggerActor()
                        ?.D_GetTransform(),
                        o = o.GetTriggerActor()
                        ?.D_GetTransform();
                    if (!a || !o) return !1;
                    e = PortalUtils_1.PortalUtils.GetMappingOffsetTransformByPortalTransform(t.D_GetTransform(), a,
                        o, i, r.Velocity, PORTAL_TELEPORT_OFFSET, !0)
                }
                if (!e) return !1;
                this.Rll(e.GetLocation(), e.GetLocation(), void 0, t.CharacterActorComponent) && (Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("SceneItem", 39, "无画面传送门: 检查到玩家出门位置有碰撞，有穿地风险", [
                        "CreatureDataId", this.Wpo
                    ], ["PbDataId", this.wDe]), ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(
                        PORTAL_DEBUG_KEY)) && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(
                    "无画面传送门: 检查到玩家出门位置有碰撞，有穿地风险")
            }
            return !0
        }
        lFl(e) {
            var t, r = this.R0n?.Config.Condition;
            return !r || (t = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id), ControllerHolder_1
                .ControllerHolder.LevelGeneralController.CheckConditionNew(r, e, t))
        }
        static PlayNoLoadingPassPortalEffects(e, t, r) {
            this.UIl(), e && (this.DIl = ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(e)), t && (
                    this.AIl = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, Global_1
                        .Global.BaseCharacter?.D_GetTransform(), t,
                        "[SceneItemNoRenderPortalComponent.PlayPortalScreenEffect]", new EffectContext_1
                        .EffectContext(Global_1.Global.BaseCharacter?.GetEntityIdNoBlueprint())), EffectSystem_1
                    .EffectSystem.SetEffectIgnoreVisibilityOptimize(this.AIl, !0)), this.xIl?.Valid() &&
                TimerSystem_1.TimerSystem.Remove(this.xIl), this.xIl = TimerSystem_1.TimerSystem.Delay(() => {
                    this.UIl()
                }, r)
        }
        static UIl() {
            this.DIl && ModelManager_1.ModelManager.ScreenEffectModel?.EndScreenEffect(this.DIl), this.DIl = void 0,
                this.AIl && EffectSystem_1.EffectSystem.IsValid(this.AIl) && EffectSystem_1.EffectSystem
                .StopEffectById(this.AIl, "[SceneItemNoRenderPortalComponent.EndPortalScreenEffects]", !1), this
                .AIl = void 0, this.xIl?.Valid() && TimerSystem_1.TimerSystem.Remove(this.xIl), this.xIl = void 0
        }
        Rll(e, t, r, o) {
            return this.Lll || (this.Lll = UE.NewObject(UE.TraceCapsuleElement.StaticClass()), this.Lll
                    .bIsSingle = !0, this.Lll.bIgnoreSelf = !0, this.Lll.bTraceComplex = !1, this.Lll
                    .WorldContextObject = GlobalData_1.GlobalData.World, this.Lll.SetTraceTypeQuery(
                        QueryTypeDefine_1.KuroTraceTypeQuery.IkGround)), this.Lll.Radius = o.ScaledRadius, this.Lll
                .HalfHeight = o.ScaledHalfHeight, this.Lll.ActorsToIgnore.Empty(), this.Lll.ActorsToIgnore.Add(o
                    .Actor), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.Lll, e),
                TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.Lll, t), ModelManager_1.ModelManager
                .SundryModel?.GetModuleDebugLevel(PORTAL_DEBUG_KEY) ? (UE.KismetSystemLibrary.DrawDebugLine(
                        GlobalData_1.GlobalData.World, new UE.Vector(e.X, e.Y, e.Z), new UE.Vector(t.X, t.Y, t.Z),
                        new UE.LinearColor(0, 0, 1, 1), 5, 5), this.Lll.SetDrawDebugTrace(2), this.Lll.DrawTime = 5,
                    this.Lll.SetTraceColor(0, 1, 0, 1), this.Lll.SetTraceHitColor(1, 0, 0, 1)) : this.Lll
                .SetDrawDebugTrace(0), !(!TraceElementCommon_1.TraceElementCommon.CapsuleTrace(this.Lll,
                        "SceneItemNoRenderPortalComponent.RoleTeleportTraceBlock") || !this.Lll.HitResult
                    ?.bBlockingHit || (r && TraceElementCommon_1.TraceElementCommon.GetHitLocation(this.Lll
                        .HitResult, 0, r), 0))
        }
    };
SceneItemNoRenderPortalComponent.oWa = [], SceneItemNoRenderPortalComponent.DIl = void 0,
    SceneItemNoRenderPortalComponent.AIl = void 0, SceneItemNoRenderPortalComponent.xIl = void 0,
    SceneItemNoRenderPortalComponent.P6a = new Set, SceneItemNoRenderPortalComponent.fZp = new Map,
    SceneItemNoRenderPortalComponent = SceneItemNoRenderPortalComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(233)], SceneItemNoRenderPortalComponent), exports.SceneItemNoRenderPortalComponent =
    SceneItemNoRenderPortalComponent;
//# sourceMappingURL=SceneItemNoRenderPortalComponent.js.map
