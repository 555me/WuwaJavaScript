"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    Queue_1 = require("../../Core/Container/Queue"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    ObjectUtils_1 = require("../../Core/Utils/ObjectUtils"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    CharacterNameDefines_1 = require("../NewWorld/Character/Common/CharacterNameDefines"),
    CharacterDitherEffectController_1 = require(
        "../NewWorld/Character/Common/Component/Effect/CharacterDitherEffectController"),
    CustomMovementDefine_1 = require("../NewWorld/Character/Common/Component/Move/CustomMovementDefine"),
    MOVEMENT_MODE_MAX_COUNT = 3;
class TsBaseCharacter extends UE.BaseCharacter {
    constructor() {
        super(...arguments), this.CharRenderingComponent = void 0, this.RenderType = 0, this
            .TsCharacterDebugComponent = void 0, this.NavigationInvoker = void 0, this.InputComponentClass =
            void 0, this.BasePlatform = void 0, this.EntityId = 0, this.FightManager = void 0, this
            .DtHitEffect = void 0, this.DtBaseMovementSetting = void 0, this.DtNewBulletDataMain = void 0, this
            .DtCharacterPart = void 0, this.DtCameraConfig = void 0, this.BattleSockets = void 0, this
            .NormalSockets = void 0, this.WeaponInEffect = void 0, this.WeaponHideEffect = void 0, this.FkData =
            void 0, this.CharacterData = void 0, this.Camp = 0, this.PhysicsClothSimulateEnable = !0, this
            .PhysicsClothSimulateDisableOneFrame = !1, this.CachePoseEnableOneFrame = !1, this.CacheTime = .6,
            this.DtGameplayAbpConfig = void 0, this.OnMovementModeChanged = !1, this.CharacterActorComponent =
            void 0, this.SimpleNpcActorComponent = void 0, this.AbpGameplayEnableState = void 0, this
            .DitherEffectControllerInternal = void 0, this.MovementModeInfoUid = 0, this.Count = 0, this
            .Mutex = !1, this.MovementModeLayer = [new Queue_1.Queue, new Queue_1.Queue, new Queue_1.Queue,
                new Queue_1.Queue
            ], this.CurrentMovementParam = void 0
    }
    Constructor() {
        this.OnMovementModeChanged = !1, this.CharacterActorComponent = void 0, this.SimpleNpcActorComponent =
            void 0, this.AbpGameplayEnableState = void 0, this.DitherEffectControllerInternal = void 0, this
            .MovementModeInfoUid = 0, this.Count = 0, this.Mutex = !1, this.MovementModeLayer = [new Queue_1
                .Queue, new Queue_1.Queue, new Queue_1.Queue, new Queue_1.Queue
            ], this.CurrentMovementParam = void 0
    }
    SetEntityId(e) {
        this.EntityId = e, this.EntityIdInternal = e
    }
    TryAddTsAbilitySystemComponent() {
        this.AbilitySystemComponent || (this.AbilitySystemComponent = this.AddComponentByClass(UE
            .BaseAbilitySystemComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1))
    }
    SetCamp(e) {
        this.Camp = e
    }
    K2_OnMovementModeChanged(e, t, i, s) {
        this.CharacterActorComponent && (this.OnMovementModeChanged = !0, EventSystem_1.EventSystem
            .EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1.EEventName
                .CharMovementModeChanged, this.CharacterActorComponent.Entity.Id, e, t, i, s), this
            .OnMovementModeChanged = !1)
    }
    BindGameplayEnableState(e) {
        this.AbpGameplayEnableState = e
    }
    SetGameplayEnableState(e) {
        void 0 !== this.AbpGameplayEnableState && (0, puerts_1.$set)(this.AbpGameplayEnableState, e)
    }
    ReceivePossessed(e) {
        super.ReceivePossessed(e), this.CharacterActorComponent && UE.KuroStaticLibrary.IsObjectClassByName(e,
                CharacterNameDefines_1.CharacterNameDefines.BP_CHARACTERCONTROLLER) && EventSystem_1.EventSystem
            .EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1.EEventName.CharPossessed, this
                .CharacterActorComponent.Entity, e)
    }
    ReceiveUnpossessed(e) {
        super.ReceiveUnpossessed(e), this.CharacterActorComponent && UE.KuroStaticLibrary.IsObjectClassByName(e,
                CharacterNameDefines_1.CharacterNameDefines.BP_CHARACTERCONTROLLER) && EventSystem_1.EventSystem
            .EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1.EEventName.CharUnpossessed, this
                .CharacterActorComponent.Entity, e)
    }
    GetEntityId() {
        return this.CharacterActorComponent ? this.CharacterActorComponent.Entity.Id : this
            .SimpleNpcActorComponent ? this.SimpleNpcActorComponent.Entity.Id : 0
    }
    GetEntityIdNoBlueprint() {
        return this.CharacterActorComponent ? this.CharacterActorComponent.Entity.Id : this
            .SimpleNpcActorComponent ? this.SimpleNpcActorComponent.Entity.Id : 0
    }
    GetEntityNoBlueprint() {
        return this.CharacterActorComponent ? this.CharacterActorComponent.Entity : this
            .SimpleNpcActorComponent ? this.SimpleNpcActorComponent.Entity : void 0
    }
    Initialize() {}
    set DitherEffectController(e) {
        this.DitherEffectControllerInternal = e
    }
    get DitherEffectController() {
        return this.DitherEffectControllerInternal || (this.DitherEffectControllerInternal =
            new CharacterDitherEffectController_1.CharacterDitherEffectController(this, this
                .CharRenderingComponent)), this.DitherEffectControllerInternal
    }
    get HasDitherEffectController() {
        return void 0 !== this.DitherEffectControllerInternal
    }
    SetDitherEffect(e, t = 3) {
        this.HasDitherEffectController && this.DitherEffectController?.SetDitherEffect(e, t)
    }
    K2_UpdateCustomMovement(e) {
        switch (super.K2_UpdateCustomMovement(e), this.CharacterMovement.CustomMovementMode) {
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_CLIMB:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveClimb, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SWIM:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveSwim, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_GLIDE:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveGlide, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_PENDULUM:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMovePendulum, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SLIDE:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveSlide, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_UP_TO_WALK_ON_WATER:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveWalkOnWater, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_LEISURE:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveCatapult, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SOAR:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveSoar, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SKI:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveSki, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_ROLL:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveRoll, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_KITE:
                this.CharacterActorComponent?.Entity.GetComponent(43)
                    ?.KiteMove(e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RAIL_SLIDE:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveRailSlide, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RIDE:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveRide, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_FLOATING:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveFloating, e);
                break;
            case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SPLINE_CLIMB:
                EventSystem_1.EventSystem.EmitWithTarget(this.CharacterActorComponent.Entity, EventDefine_1
                    .EEventName.CustomMoveSplineClimb, e)
        }
    }
    FightCommand(e) {}
    ReceiveDestroyed() {
        ObjectUtils_1.ObjectUtils.IsValid(this) && (this.CharRenderingComponent = void 0, this
            .NavigationInvoker = void 0, this.InputComponentClass = void 0, this.FightManager = void 0, this
            .DtHitEffect = void 0, this.DtBaseMovementSetting = void 0, this.DtNewBulletDataMain = void 0,
            this.DtCharacterPart = void 0, this.BattleSockets = void 0, this.NormalSockets = void 0, this
            .WeaponInEffect = void 0, this.WeaponHideEffect = void 0, this.FkData = void 0, this
            .CharacterData = void 0, this.CharacterActorComponent = void 0, this
            .DitherEffectControllerInternal = void 0, this.TsCharacterDebugComponent?.Destroy(), this
            .TsCharacterDebugComponent = void 0, super.ReceiveDestroyed())
    }
    KuroSetMovementMode(i) {
        if (this.CharacterMovement) {
            let t = 0;
            if (this.CharacterActorComponent ? t = this.CharacterActorComponent.Entity.Id : this
                .SimpleNpcActorComponent && (t = this.SimpleNpcActorComponent.Entity.Id), this.Mutex)
            return this.Count > MOVEMENT_MODE_MAX_COUNT ? void(Log_1.Log.CheckError() && Log_1.Log.Error(
                    "Character", 42, "[SetMovementMode] 产生嵌套循环层数过高，不往后执行", ["EntityId", t])) : (i.Uid = this
                    .MovementModeInfoUid++, Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42,
                        "[SetMovementMode] 产生嵌套设置，加入队列", ["EntityId", t], ["UID", i.Uid], ["Count", this
                            .Count
                        ], ["Mode", i.Mode], ["Context", i.Context], ["CustomMode", i.CustomMode], [
                            "now Mode", this.CurrentMovementParam?.Mode
                        ], ["now Context", this.CurrentMovementParam?.Context], ["now CustomMode", this
                            .CurrentMovementParam?.CustomMode
                        ]), void this.MovementModeLayer[this.Count].Push(i));
            this.Mutex = !0, this.Count++, this.CurrentMovementParam = i;
            var e = this.CharacterMovement.MovementMode,
                s = this.CharacterMovement.CustomMovementMode;
            if ((e !== i.Mode || s !== (i.CustomMode ?? 0)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Character", 42, "[SetMovementMode] 设置MovementMode", ["EntityId", t], ["Count", this
                        .Count
                    ], ["Mode", this.CurrentMovementParam?.Mode], ["Context", this.CurrentMovementParam
                        ?.Context
                    ], ["CustomMode", this.CurrentMovementParam?.CustomMode], ["OldMode", e], [
                        "OldCustomMode", s
                    ]), 3 === i.Mode) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 6,
                    "1117317 Bug追踪，移动模式继承", ["Name", this.GetName()], ["Velocity", this.CharacterMovement
                        .Velocity
                    ]), this.CharacterMovement.SetMovementMode(i.Mode, i.CustomMode), i.Callback) try {
                i.Callback()
            } catch (e) {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Character", 42,
                    "[SetMovementMode] 回调执行异常", e, ["EntityId", t], ["Error", e.message], ["Context", i
                        .Context
                    ]) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 42,
                    "[SetMovementMode] 回调执行异常", ["EntityId", t], ["stack", e], ["Context", i.Context])
            }
            this.Mutex = !1;
            var o = this.Count;
            if (o <= MOVEMENT_MODE_MAX_COUNT)
                for (; !this.MovementModeLayer[o].Empty;) {
                    var h = this.MovementModeLayer[o].Pop();
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                            "[SetMovementMode] 执行队列中的MovementMode", ["EntityId", t], ["UID", h.Uid], ["Count",
                                this.Count
                            ], ["Mode", h.Mode], ["Context", h.Context], ["CustomMode", h.CustomMode]), this
                        .KuroSetMovementMode(h)
                }
            this.Count--, this.CurrentMovementParam = void 0
        }
    }
}
exports.default = TsBaseCharacter;
//# sourceMappingURL=TsBaseCharacter.js.map
