"use strict";
var GrapplingHookPointComponent_1, __decorate = this && this.__decorate || function (t, e, i, o) {
    var r, s = arguments.length,
        n = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (n = (s < 3 ? r(n) : 3 < s ? r(e, i, n) : r(e, i)) ||
            n);
    return 3 < s && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.GrapplingHookPointComponent = exports.PULL_COLLECTION_MOVE_MAX_SPEED = exports
    .PULL_COLLECTION_ACCELERATION = exports.CAPTURE_LENGTH_SQUARE = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Quat_1 = require("../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    GravityUtils_1 = require("../../../../../Game/Utils/GravityUtils"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    TsEffectActor_1 = require("../../../../Effect/TsEffectActor"),
    Global_1 = require("../../../../Global"),
    LevelGamePlayController_1 = require("../../../../LevelGamePlay/LevelGamePlayController"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    LevelGeneralContextDefine_1 = require("../../../../LevelGamePlay/LevelGeneralContextDefine"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    CharacterNameDefines_1 = require("../../Common/CharacterNameDefines"),
    GrapplingHookPointDefine_1 = require("./Define/GrapplingHookPointDefine"),
    OVERWRITE_HOOK_LOCATION_KEY = "OverwriteLocation",
    CAPTURE_LENGTH = 150,
    CAPTURE_LENGTH_LIMIT = (exports.CAPTURE_LENGTH_SQUARE = CAPTURE_LENGTH * CAPTURE_LENGTH, 1e4),
    CAPTURE_LENGTH_LIMIT_SQUARE = CAPTURE_LENGTH_LIMIT * CAPTURE_LENGTH_LIMIT,
    NORMALIZE = .01,
    PULL_COLLECTION_MOVE_SPEED = 4e3,
    PULL_COLLECTION_MOVE_DURATION = (exports.PULL_COLLECTION_ACCELERATION = 500, exports
        .PULL_COLLECTION_MOVE_MAX_SPEED = 6e3, 500),
    slashLeftQteTag = 898914517,
    slashRightQteTag = 2102950531,
    tmpRotator = Rotator_1.Rotator.Create(),
    tmpQuat = Quat_1.Quat.Create();
let GrapplingHookPointComponent = GrapplingHookPointComponent_1 =
    class GrapplingHookPointComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.ActorComp = void 0, this.Lie = void 0, this.EIe = void 0, this.i4o = void 0,
                this.cql = -1, this.mql = void 0, this.dql = !1, this.Ihu = void 0, this.mjl = !1, this.Lo = void 0,
                this.NormalHookMinRadiusSquared = void 0, this.MotorcycleHookMinRadiusSquared = 0, this
                .NormalHookMaxRadiusSquared = 0, this.MotorcycleHookMaxRadiusSquared = 0, this.ac = 4, this
            .N1_ = [], this.Hfn = void 0, this.fen = !1, this.d6o = void 0, this.Ful = 0, this.ggl = 0, this.pgf =
                void 0, this.Lz = void 0, this.vgf = 0, this.yDg = 0, this.ygf = !1, this.Sgf = 0, this.Mgf = !0,
                this.Rtg = void 0, this.B5g = void 0, this.Rnn = () => {
                    var t = this.ActorComp?.GetActorInSceneInteraction(OVERWRITE_HOOK_LOCATION_KEY)
                        ?.D_K2_GetActorLocation();
                    this.dql = !!t
                }, this.zZd = t => {
                    t !== GrapplingHookPointDefine_1.HOOK_VISION_ID || this.DisableInBornState && this.Entity
                        .GetComponent(147)
                        ?.IsInState(0) || (this.Lie.AddTag(1888174838), this.ac = 0)
                }, this.g_n = (t, e) => {
                    this.DisableInBornState && 2096634051 !== t && (this.Lie.AddTag(1888174838), this.ac = 0)
                }, this.pgl = () => {
                    ++this.Ful
                }, this.fgl = () => {
                    ++this.ggl, ++this.Ful
                }
        }
        get ServerEntityId() {
            return this.EIe?.GetCreatureDataId() ?? 0
        }
        get EntityConfigId() {
            return this.EIe?.GetPbDataId() ?? 0
        }
        get HookInteractType() {
            return this.Lo?.HookInteractConfig?.Type
        }
        get HookLocation() {
            return this.Cql ?? this.ActorComp?.ActorLocationProxy ?? Vector_1.Vector.ZeroVectorProxy
        }
        get HookTransform() {
            return this.ActorComp?.ActorTransform
        }
        get Cql() {
            var t;
            if (this.dql) return this.cql < Time_1.Time.Frame && (this.cql = Time_1.Time.Frame, (t = this.ActorComp
                ?.GetActorInSceneInteraction(OVERWRITE_HOOK_LOCATION_KEY)
                ?.D_K2_GetActorLocation()) ? (this.mql || (this.mql = Vector_1.Vector.Create()), this
                .mql.FromUeVector(t)) : (this.mql = void 0, this.dql = !1)), this.mql
        }
        get TriggerLocation() {
            var t = this.ActorComp.ActorTransform,
                e = Vector_1.Vector.Create(this.Lo?.Range.Center.X ?? 0, this.Lo?.Range.Center.Y ?? 0, this.Lo
                    ?.Range.Center.Z ?? 0);
            return Vector_1.Vector.Create(t.TransformPosition(e.ToUeVector()))
        }
        get Radius() {
            return this.Lo?.Range?.Radius ?? 0
        }
        get CameraGaze() {
            return this.Lo?.CameraGaze
        }
        get InheritSpeed() {
            return this.Lo?.InheritSpeed ?? !1
        }
        get IsClimb() {
            return this.Lo?.IsClimb ?? !1
        }
        get IsInCd() {
            return this.fen
        }
        get DisableInBornState() {
            return this.Lo?.DisableAtCreateStage ?? !1
        }
        get WillBeDestroyedAfterHook() {
            return this.Lo?.IsDestroyedSelf ?? !1
        }
        get WillBeHideAfterHook() {
            return this.Lo?.IsHideSelf ?? !1
        }
        get UseRangeComponent() {
            return this.Lo?.UseRangeComponent ?? !1
        }
        get GazeNextPointAfterInteract() {
            return this.Lo?.GazeNextPointAfterInteract
        }
        get MatchRoleOption() {
            return this.Lo?.MatchRoleOption
        }
        get IsSummitPoint() {
            return ("RagDollClimbingPoint" === this.Lo?.HookInteractConfig?.Type && this.Lo.HookInteractConfig
                .IsSummitPoint) ?? !1
        }
        get IsNormalHookPoint() {
            var t = this.Lo?.HookInteractConfig?.Type;
            return void 0 === t || "FixedPointHook" === t || "PilotThrow" === t || "MotorPullInteract" === t ||
                "SpaceStationEnergyCore" === t
        }
        get IsGravityHookPoint() {
            return "GravityHook" === this.Lo?.HookInteractConfig?.Type
        }
        get OnlineTypeCanInteract() {
            return LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(this.Hfn)
        }
        get IsHookDisabled() {
            return this.mjl
        }
        get IsIgnorePlayerCollision() {
            return this.Lo?.IgnorePlayCollision ?? !1
        }
        get MotorInteractConstraintTarget() {
            var t = this.Lo?.MotorHookConfig?.InteractConstraint?.Target;
            if (t) return this.DVd(t)
        }
        get MotorInteractConstraintAngle() {
            return this.Lo?.MotorHookConfig?.InteractConstraint?.Angle ?? 180
        }
        get HookOverrideSpeed() {
            var t = this.Lo?.HookInteractConfig,
                e = t?.Type;
            let i = -1;
            return (i = "SpaceStationEnergyCore" === e ? t.HookSpeed ?? -1 : i) > GrapplingHookPointDefine_1
                .HOOK_MAX_SPEED ? GrapplingHookPointDefine_1.HOOK_MAX_SPEED : i
        }
        get SplineMoveEndCount() {
            return this.Ful
        }
        get SplineMoveBrokenCount() {
            return this.ggl
        }
        get EntityType() {
            return this.pgf
        }
        get PullCollectionWithProgress() {
            return "MotorPullInteract" === this.Lo?.HookInteractConfig?.Type && (this.Lo.HookInteractConfig
                .IsPlayPullProgress ?? !1)
        }
        get AllowBatchCollect() {
            return "MotorPullInteract" === this.Lo?.HookInteractConfig?.Type && !this.Lo.HookInteractConfig
                .DisableAreaEffect
        }
        get MoveFinish() {
            return this.Mgf
        }
        get PlayerDetectable() {
            return "MotorPullInteract" !== this.Lo?.HookInteractConfig?.Type || (this.Lo.HookInteractConfig
                .IsFixedWhenNotRide ?? !1)
        }
        get MotorcycleDetectable() {
            var t;
            return void 0 !== this.Rtg ? this.Rtg : (t = this.Lo?.HookInteractConfig?.Type) &&
                GrapplingHookPointDefine_1.motorcycleDetectableHookType.has(t) ? this.Rtg = !0 : this.Rtg ||
                void 0 === this.Lo?.MotorHookConfig ? this.Rtg = !1 : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "SceneItem", 79, "钩锁类型不在MotorcycleDetectableHookType里, 但是又包含了MotorHookConfig配置", [
                        "EHookInteractType", t
                    ]), this.Rtg = !0)
        }
        OnInitData(t) {
            var e = this.Entity.GetComponent(0),
                i = e.GetPbEntityInitData();
            if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                "GrapplingHookPointComponent.OnInitData Failed, GetPbEntityInitData is undefined."), !1;
            var i = (0, IComponent_1.getComponent)(i.ComponentsData, "HookLockPoint");
            if (this.Lo = i, this.Lz = Vector_1.Vector.Create(0, 0, 0), this.ActorComp = this.Entity.GetComponent(
                    218), this.Lie = this.Entity.GetComponent(212), this.EIe = this.Entity.GetComponent(0), this
                .i4o = this.Entity.GetComponent(213), this.Lo?.NonInteractiveInnerRadius && (this
                    .NormalHookMinRadiusSquared = MathUtils_1.MathUtils.Square(this.Lo.NonInteractiveInnerRadius)),
                this.MotorcycleHookMinRadiusSquared = MathUtils_1.MathUtils.Square(this.Lo?.MotorHookConfig
                    ?.NonInteractiveInnerRadius ?? 0), this.NormalHookMaxRadiusSquared = MathUtils_1.MathUtils
                .Square(this.Lo?.Range.Radius ?? 0), this.MotorcycleHookMaxRadiusSquared = MathUtils_1.MathUtils
                .Square(this.Lo?.MotorHookConfig?.Radius ?? 0), "MotorPullInteract" === this.Lo?.HookInteractConfig
                ?.Type && (this.vgf = this.Lo.HookInteractConfig.PullMoveSpeed ?? PULL_COLLECTION_MOVE_SPEED, this
                    .yDg = this.vgf), this.pgf = e.GetPbModelConfig()
                ?.EntityType, this.mjl = e.PbHookLockPointDisabled, this.Hfn = e.GetBaseInfo()
                ?.OnlineInteractType, this.N1_.length = 0, this.Lo.PlayerStateRestritionId && (i = {
                    Type: "CheckPlayerStateRestriction",
                    RestrictionId: this.Lo.PlayerStateRestritionId
                }, this.N1_.push({
                    Type: 0,
                    Conditions: [i]
                })), this.Lo.HookEnableCondition && this.N1_.push(this.Lo.HookEnableCondition), this.Lie?.Valid &&
                this.Lie.AddTag(-254251760), this.Lo.HookInteractConfig) {
                if (this.d6o = GrapplingHookPointDefine_1.normalHookTagMap.get(this.Lo.HookInteractConfig.Type),
                    "SlashHook" === this.Lo.HookInteractConfig.Type) switch (this.Lo.HookInteractConfig
                    .SlashHitType) {
                    case "QTELeft":
                        this.d6o = slashLeftQteTag;
                        break;
                    case "QTERight":
                        this.d6o = slashRightQteTag
                }
            } else this.d6o = -833935142;
            return !0
        }
        OnStart() {
            if (ModelManager_1.ModelManager.RouletteModel.GetExploreDataBySkillId(GrapplingHookPointDefine_1
                    .HOOK_VISION_ID)) {
                let t = !1;
                for (const e of GrapplingHookPointDefine_1.hookPointStateToTagMap.values())
                    if (this.Lie.HasTag(e)) {
                        t = !0;
                        break
                    } t || this.zZd(GrapplingHookPointDefine_1.HOOK_VISION_ID)
            }
            return this.PlayerDetectable && GrapplingHookPointComponent_1.PlayerDetectableHookPoints.push(this),
                this.MotorcycleDetectable && GrapplingHookPointComponent_1.MotorcycleDetectableHookPoints.push(
                this), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddExploreVisionSkill, this.zZd),
                EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneItemStateChange, this.g_n), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                    EventDefine_1.EEventName.OnSceneItemSplineMoveBroken, this.fgl), EventSystem_1.EventSystem
                .AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemSplineMoveStopped, this.pgl),
                EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionLoadCompleted, this.Rnn), !0
        }
        OnEnd() {
            var t;
            return this.PlayerDetectable && 0 <= (t = GrapplingHookPointComponent_1.PlayerDetectableHookPoints
                    .indexOf(this)) && GrapplingHookPointComponent_1.PlayerDetectableHookPoints.splice(t, 1), this
                .MotorcycleDetectable && 0 <= (t = GrapplingHookPointComponent_1.MotorcycleDetectableHookPoints
                    .indexOf(this)) && GrapplingHookPointComponent_1.MotorcycleDetectableHookPoints.splice(t, 1),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddExploreVisionSkill, this.zZd),
                EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneItemStateChange, this.g_n), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                    EventDefine_1.EEventName.OnSceneItemSplineMoveBroken, this.fgl), EventSystem_1.EventSystem
                .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemSplineMoveStopped, this.pgl),
                EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionLoadCompleted, this.Rnn), !0
        }
        OnTick(t) {
            this.Egf(t)
        }
        Egf(t) {
            var e;
            this.ygf && (this.PullCollectionWithProgress ? (e = ModelManager_1.ModelManager.SceneTeamModel
                .GetCurrentEntity?.Entity.GetComponent(3)) && this.ActorComp && (this.Lz.DeepCopy(e
                .ActorLocationProxy), (e = this.Lz.SubtractionEqual(this.ActorComp.ActorLocationProxy)
                .SizeSquared()) < exports.CAPTURE_LENGTH_SQUARE || e > CAPTURE_LENGTH_LIMIT_SQUARE ? (
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 79, "摩托车拉取采集物被捕获", [
                    "LengthSquared", e
                ], ["超出最大距离被捕获", e > CAPTURE_LENGTH_LIMIT_SQUARE]), this.ygf = !1, this.Mgf = !0, this
                .B5g?.(), this.B5g = void 0, LevelGeneralCommons_1.LevelGeneralCommons
                .ChangeToDestroyState(this.EntityConfigId)) : (this.Lz.Normalize(NORMALIZE), this.yDg =
                Math.min(this.yDg + exports.PULL_COLLECTION_ACCELERATION, exports
                    .PULL_COLLECTION_MOVE_MAX_SPEED), this.Lz.MultiplyEqual(this.yDg * t * MathUtils_1
                    .MathUtils.MillisecondToSecond)
                .AdditionEqual(this.ActorComp.ActorLocationProxy), this.ActorComp.SetActorLocation(this
                    .Lz.ToUeVector()))) : (this.Sgf += t, this.Sgf > PULL_COLLECTION_MOVE_DURATION && (this
                .ygf = !1, this.Mgf = !0, this.Sgf = 0)))
        }
        UpdateHookPointInfoByNotify(t) {
            this.mjl = t.UI_
        }
        IsMovable() {
            return !!this.Entity.GetComponent(74) || "SuiGuangHook" === this.GetHookInteractType() ||
                "FlyingFeather" === this.GetHookInteractType() || "PilotThrow" === this.GetHookInteractType()
        }
        ChangeHookPointState(t) {
            this.ac !== t && (this.Lie.RemoveTag(GrapplingHookPointDefine_1.hookPointStateToTagMap.get(this.ac)),
                1 === this.ac && this.Entity.GetComponent(218)
                .PlaySceneInteractionEndEffect(0), this.ac = t, this.Lie.AddTag(GrapplingHookPointDefine_1
                    .hookPointStateToTagMap.get(this.ac)), EventSystem_1.EventSystem.EmitWithTarget(this.Entity,
                    EventDefine_1.EEventName.OnHookPointStateChanged, this.ac))
        }
        GetCurrentHookPointState() {
            return this.ac
        }
        SetHookPointLogicEnable(t) {
            t ? 4 === this.ac && ModelManager_1.ModelManager.RouletteModel.GetExploreDataBySkillId(
                GrapplingHookPointDefine_1.HOOK_VISION_ID) && this.zZd(GrapplingHookPointDefine_1
                .HOOK_VISION_ID) : 4 !== this.ac && (void 0 !== (t = GrapplingHookPointDefine_1
                    .hookPointStateToTagMap.get(this.ac)) && this.Lie.RemoveTag(t), 1 === this.ac && this.Entity
                .GetComponent(218)
                .PlaySceneInteractionEndEffect(0), this.ac = 4, EventSystem_1.EventSystem.EmitWithTarget(this
                    .Entity, EventDefine_1.EEventName.OnHookPointStateChanged, this.ac))
        }
        CheckCondition() {
            return void 0 === this.N1_ || 0 === this.N1_.length || this.N1_.every(t => ControllerHolder_1
                .ControllerHolder.LevelGeneralController.CheckConditionNew(t, this.ActorComp.Owner,
                    LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id)))
        }
        CheckHookEnableCondition() {
            var t = this.Lo.HookEnableCondition;
            return !t || ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(t, this
                .ActorComp.Owner, LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id))
        }
        BeHooked(t) {
            this.zNc(), "SlashHook" === this.Lo?.HookInteractConfig?.Type && this.JNc(t)
        }
        zNc() {
            this.Lo.HookLockCd && (this.fen = !0, TimerSystem_1.TimerSystem.Delay(() => {
                this.fen = !1
            }, this.Lo.HookLockCd * TimeUtil_1.TimeUtil.InverseMillisecond))
        }
        JNc(t) {
            var e = this.Lo?.HookInteractConfig,
                i = e.SlashAngleType,
                e = e.DefaultSlashDir,
                o = (Global_1.Global.BaseCharacter?.GetEntityNoBlueprint())
                ?.GetComponent(221);
            if (o) {
                switch (i) {
                    case "Slash30":
                        o.AddTag(-1342468038);
                        break;
                    case "Slash45":
                        o.AddTag(-1374150200)
                }
                switch (e) {
                    case "Vertical":
                        o.AddTag(1233515695);
                        break;
                    case "Horizontal":
                        o.AddTag(438239602);
                        break;
                    case "Positive30":
                    case "Positive45":
                        o.AddTag(-1479782439);
                        break;
                    case "Negative30":
                    case "Negative45":
                        o.AddTag(-278703698)
                }
            }
        }
        WasRecentlyRenderOnScreen() {
            let t = this.ActorComp?.CurLevelPrefabShowActor;
            if (t?.IsValid()) {
                if (t instanceof TsEffectActor_1.default) {
                    var e = t.GetHandle();
                    if (!EffectSystem_1.EffectSystem.IsValid(e) && (this.ActorComp.RefreshShowActor(), !(t = this
                                .ActorComp?.CurLevelPrefabShowActor)
                            ?.IsValid())) return !1
                } else if (t.IsA(UE.EffectSystemActor.StaticClass())) {
                    e = t.GetHandle();
                    if (!EffectSystem_1.EffectSystem.IsValid(e) && (this.ActorComp.RefreshShowActor(), !(t = this
                                .ActorComp?.CurLevelPrefabShowActor)
                            ?.IsValid())) return !1
                }
                return UE.KuroStaticLibrary.IsObjectClassByName(t, CharacterNameDefines_1.CharacterNameDefines
                    .BP_BASEITEM) && (this.ActorComp.RefreshShowActor(), !(t = this.ActorComp
                        ?.CurLevelPrefabShowActor)
                    ?.IsValid()) ? !1 : t.WasRecentlyRenderedOnScreen(.5)
            }
            return !1
        }
        GetTagId() {
            var t;
            return this.MotorcycleDetectable && (t = this.GetHookInteractType()) && (t = GrapplingHookPointDefine_1
                    .multipurposeHookTagMap.get(t)) ? ModelManager_1.ModelManager.ExploreModel
                .IsPlayerDrivingMotorcycle ? t[1] : t[0] : this.d6o
        }
        GetHighlightTagId() {
            var t = this.GetHookInteractType();
            return t ? GrapplingHookPointComponent_1._mC.get(t) ?? GrapplingHookPointComponent_1.umC :
                GrapplingHookPointComponent_1.umC
        }
        GetHookInteractType() {
            if (this.Lo) return this.Lo.HookInteractConfig?.Type ?? "FixedPointHook"
        }
        GetHookActions() {
            return this.Lo.HookInteractConfig?.HookActions
        }
        GetInterruptHookActions() {
            return this.Lo.HookInteractConfig?.ExitHookActions
        }
        GetFinishHookActions() {
            return this.Lo.HookInteractConfig?.FinishActions
        }
        GetSlashHookCharacterLookAtPoint() {
            var t, e = Vector_1.Vector.Create();
            return ("SlashHook" === this.Lo.HookInteractConfig?.Type || "ChargeSlashHook" === this.Lo
                .HookInteractConfig?.Type) && (t = this.Lo?.HookInteractConfig.CharacterLookAtPointId) && (t =
                ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t)) && t.Transform ? (e
                .FromConfigVector(t.Transform.Pos), e) : void 0
        }
        GetLevelPlayTakeOverCamera() {
            return ("SlashHook" === this.Lo.HookInteractConfig?.Type || "ChargeSlashHook" === this.Lo
                .HookInteractConfig?.Type) && (this.Lo?.HookInteractConfig.IsAdjustCameraConfig ?? !1)
        }
        GetSafePointLocation() {
            var t = Vector_1.Vector.Create();
            if ("SlashHook" === this.Lo.HookInteractConfig?.Type || "ChargeSlashHook" === this.Lo.HookInteractConfig
                ?.Type) {
                var e = this.Thu();
                if (!e) return t;
                t.Set(e.Transform?.Pos.X ?? 0, e.Transform?.Pos.Y ?? 0, e.Transform?.Pos.Z ?? 0)
            }
            return t
        }
        GetSafePointRotation() {
            var t = Rotator_1.Rotator.Create();
            if ("SlashHook" === this.Lo.HookInteractConfig?.Type || "ChargeSlashHook" === this.Lo.HookInteractConfig
                ?.Type) {
                var e = this.Thu();
                if (!e) return t;
                t.Set(e.Transform?.Rot?.Y ?? 0, e.Transform?.Rot?.Z ?? 0, e.Transform?.Rot?.X ?? 0)
            }
            return t
        }
        Thu() {
            if (this.Ihu) return this.Ihu;
            if ("SlashHook" === this.Lo.HookInteractConfig?.Type || "ChargeSlashHook" === this.Lo.HookInteractConfig
                ?.Type) {
                var t = this.Lo?.HookInteractConfig?.SlashBackSafePointId,
                    e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
                if (e) return this.Ihu = e, this.Ihu;
                Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
                    "[GetSafePointEntityData] entityData is null", ["safePointId", t])
            }
        }
        GetSlashHitType() {
            if ("SlashHook" === this.Lo?.HookInteractConfig?.Type) return this.Lo.HookInteractConfig.SlashHitType ??
                "HeavySlash"
        }
        GetHookBindEntityConfig() {
            return "FlyingFeather" === this.Lo?.HookInteractConfig?.Type ? this.Lo?.HookInteractConfig?.EntityId ??
                0 : 0
        }
        GetHookInteractConfig() {
            return this.Lo.HookInteractConfig
        }
        GetMotorHookConfig() {
            return this.Lo.MotorHookConfig
        }
        GetGravityDirect(t, e) {
            if (e) {
                e = this.Lo.HookInteractConfig;
                if ("GravityHook" === e?.Type) return i = this.Entity.GetComponent(1), t.DeepCopy(GravityUtils_1
                    .GravityUtils.GetGravityDirectionByConfigAndActor(e.GravityDirection, i)), !0
            }
            var i, e = this.Lo.GravityConfig;
            return !!e && (i = this.Entity.GetComponent(1), t.DeepCopy(GravityUtils_1.GravityUtils
                .GetGravityDirectionByConfigAndActor(e.GravityDirection, i)), !0)
        }
        DVd(t) {
            let e = void 0;
            switch (t.Type) {
                case "Player":
                    e = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint();
                    break;
                case "Self":
                    return this.Entity;
                case "Target":
                    e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t.EntityId)
                        ?.Entity
            }
            return e
        }
        GetMotorcycleFixHookParams(t, e, i, o, r) {
            var s = this.Lo?.MotorHookConfig;
            s?.MotorHookAcceleration && ((0, puerts_1.$set)(t, s.MotorHookAcceleration.MaxSpeed), (0, puerts_1.$set)
                (e, ResourceSystem_1.ResourceSystem.Load(s.MotorHookAcceleration.SpeedSampleCurve, UE
                    .CurveFloat)), s.HookEndDir ? (tmpRotator.Set(s.HookEndDir.EndRot.Y ?? 0, s.HookEndDir
                    .EndRot.Z ?? 0, s.HookEndDir.EndRot.X ?? 0), tmpRotator.Quaternion(tmpQuat), (0,
                    puerts_1.$set)(i, !0), (0, puerts_1.$set)(o, tmpQuat.ToUeQuat()), (0, puerts_1.$set)(r,
                    ResourceSystem_1.ResourceSystem.Load(s.HookEndDir.TransitionCurve, UE.CurveFloat))) : (0,
                    puerts_1.$set)(i, !1))
        }
        StartPullMove(t) {
            return this.Mgf = !1, this.ygf || this.Mgf ? (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                "钩锁点已经在拉取中或已拉取完成", ["MoveFinishInternal", this.Mgf]), this.ygf = !1) : (this.ygf = !0, this.i4o
                ?.SetInteractionState(!1, "摩托车采集物移动时关闭交互组件"), this.B5g = t, !0)
        }
        StopPullMove() {
            this.ygf = !1, this.i4o?.SetInteractionState(!0, "摩托车采集物停止移动打开交互组件"), Log_1.Log.CheckInfo() && Log_1.Log
                .Info("SceneItem", 79, "停止拉取采集物并还原位置", ["EntityConfigId", this.EIe?.GetPbDataId()], ["Location",
                    this.EIe.GetPbLocation()
                ]), this.ActorComp.SetActorLocation(this.EIe.GetPbLocation()), this.B5g = void 0
        }
        GetMotorEjectHookInterpSpeed() {
            return "MotorEject" === this.Lo?.HookInteractConfig?.Type ? this.Lo.HookInteractConfig.InterpSpeed : 0
        }
    };
GrapplingHookPointComponent.PlayerDetectableHookPoints = [], GrapplingHookPointComponent
    .MotorcycleDetectableHookPoints = [], GrapplingHookPointComponent.umC = 1628786673, GrapplingHookPointComponent
    ._mC = new Map([
        ["SpaceStationEnergyCore", 0]
    ]), GrapplingHookPointComponent = GrapplingHookPointComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(92)], GrapplingHookPointComponent), exports.GrapplingHookPointComponent =
    GrapplingHookPointComponent;
//# sourceMappingURL=GrapplingHookPointComponent.js.map
