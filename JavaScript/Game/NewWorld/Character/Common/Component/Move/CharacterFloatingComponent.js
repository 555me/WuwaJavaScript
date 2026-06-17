"use strict";
var CharacterFloatingComponent_1, __decorate = this && this.__decorate || function (t, i, e, s) {
    var h, a = arguments.length,
        n = a < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, e, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(h = t[r]) && (n = (a < 3 ? h(n) : 3 < a ? h(i, e, n) : h(i, e)) ||
            n);
    return 3 < a && n && Object.defineProperty(i, e, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterFloatingComponent = void 0;
const ue_1 = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    StateBase_1 = require("../../../../../../Core/Utils/StateMachine/StateBase"),
    StateMachine_1 = require("../../../../../../Core/Utils/StateMachine/StateMachine"),
    TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../../Global"),
    InputEnums_1 = require("../../../../../Input/InputEnums"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../../../Utils/GravityUtils"),
    CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes"),
    CustomMovementDefine_1 = require("./CustomMovementDefine"),
    PROFILE_KEY = "Floating",
    TRACE_ERROR_VALUE = 1,
    COMPONENT_DISABLE_KEY = -1,
    FAST_MOVE_MIX = 1,
    NORMAL_MOVE_MIX = .5,
    MAX_FLOOR_DIST = 999999999,
    WATER_TRACE_DEPTH = 550,
    TRACE_ERROR_THRESHOLD = 3,
    DEFAULT_DA_PATH =
    "/Game/Aki/Character/Role/FemaleZ2/AimisiGD/Data/DA_FloatingMovementConfig.DA_FloatingMovementConfig",
    emptyArray = [],
    beHitMoveStateList = [CharacterUnifiedStateTypes_1.ECharMoveState.KnockDown, CharacterUnifiedStateTypes_1
        .ECharMoveState.Parry, CharacterUnifiedStateTypes_1.ECharMoveState.SoftKnock, CharacterUnifiedStateTypes_1
        .ECharMoveState.HeavyKnock, CharacterUnifiedStateTypes_1.ECharMoveState.KnockUp, CharacterUnifiedStateTypes_1
        .ECharMoveState.Captured
    ];
class MovementStateConfig {
    constructor() {
        this.Mode = 0, this.MovementTagList = [], this.BannedMovementTagList = [], this.MoveTagList = [], this
            .StandTagList = []
    }
    SetConfig(i) {
        this.Mode = i.Mode, this.MovementTagList.length = 0;
        var e = i.MovementTagList.GameplayTags.Num();
        for (let t = 0; t < e; t++) this.MovementTagList.push(i.MovementTagList.GameplayTags.Get(t)
            .TagId);
        this.BannedMovementTagList.length = 0;
        var s = i.BannedMovementTagList.GameplayTags.Num();
        for (let t = 0; t < s; t++) this.BannedMovementTagList.push(i.BannedMovementTagList.GameplayTags.Get(t)
            .TagId);
        this.MoveTagList.length = 0;
        var h = i.MoveTagList.GameplayTags.Num();
        for (let t = 0; t < h; t++) this.MoveTagList.push(i.MoveTagList.GameplayTags.Get(t)
            .TagId);
        this.StandTagList.length = 0;
        var a = i.StandTagList.GameplayTags.Num();
        for (let t = 0; t < a; t++) this.StandTagList.push(i.StandTagList.GameplayTags.Get(t)
            .TagId)
    }
}
class FloatingMovementConfig {
    constructor() {
        this.MoveSpeed = 600, this.SprintSpeed = 1200, this.TurnSpeedDeg = 360, this.AnimLerpAlpha = .1, this
            .SpeedAcceleration = .5, this.DirectionLerpAlpha = .1, this.EnergyRecoverSpeed = 10, this
            .EnergyRecoverCoolDownTime = 3, this.AirCriticalHeight = 500, this.CloseToGroundHeight = 550, this
            .AirEnergyConsumption = 10, this.DodgeEnergyConsumption = 10, this.DropEnergyConsumption = 5, this
            .FastMoveEnergyConsumption = 15, this.MoveEnergyConsumption = 15, this.RiseEnergyConsumption = 20, this
            .SprintEnergyConsumption = 20, this.RiseSpeed = 300, this.DropSpeed = 200, this
            .ForbidRotationTagList = [], this.ForbidCloseToGroundTagList = [], this.DefaultMoveModeConfig =
            new MovementStateConfig, this.FloatingMoveModeConfig = new MovementStateConfig, this
            .RiseMoveModeConfig = new MovementStateConfig, this.DropMoveModeConfig = new MovementStateConfig, this
            .WalkMoveModeConfig = new MovementStateConfig
    }
    Init(i) {
        this.MoveSpeed = i.MoveSpeed, this.SprintSpeed = i.SprintSpeed, this.TurnSpeedDeg = i.TurnSpeedDeg, this
            .EnergyRecoverSpeed = i.EnergyRecoverSpeed, this.EnergyRecoverCoolDownTime = i
            .EnergyRecoverCoolDownTime, this.AirCriticalHeight = i.AirCriticalHeight, this.CloseToGroundHeight = i
            .CloseToGroundHeight, this.AirEnergyConsumption = i.AirEnergyConsumption, this.DodgeEnergyConsumption =
            i.DodgeEnergyConsumption, this.DropEnergyConsumption = i.DropEnergyConsumption, this
            .FastMoveEnergyConsumption = i.FastMoveEnergyConsumption, this.MoveEnergyConsumption = i
            .MoveEnergyConsumption, this.RiseEnergyConsumption = i.RiseEnergyConsumption, this
            .SprintEnergyConsumption = i.SprintEnergyConsumption, this.RiseSpeed = i.RiseSpeed, this.DropSpeed = i
            .DropSpeed, this.AnimLerpAlpha = i.AnimLerpAlpha, this.SpeedAcceleration = i.SpeedAcceleration, this
            .DirectionLerpAlpha = i.DirectionLerpAlpha;
        for (let t = 0; t < i?.ForbidRotationTagList.GameplayTags.Num(); t++) this.ForbidRotationTagList.push(i
            .ForbidRotationTagList.GameplayTags.Get(t)
            .TagId);
        for (let t = 0; t < i?.ForbidCloseToGrounTagList.GameplayTags.Num(); t++) this.ForbidCloseToGroundTagList
            .push(i.ForbidCloseToGrounTagList.GameplayTags.Get(t)
                .TagId);
        this.DefaultMoveModeConfig.SetConfig(i.DefaultMode), this.FloatingMoveModeConfig.SetConfig(i.FloatingMode),
            this.RiseMoveModeConfig.SetConfig(i.RiseMode), this.DropMoveModeConfig.SetConfig(i.DropMode), this
            .WalkMoveModeConfig.SetConfig(i.WalkMode)
    }
}
class FloatingBaseState extends StateBase_1.StateBase {
    constructor() {
        super(...arguments), this.IsMoved = void 0
    }
    OnEnter(t) {
        super.OnEnter(t), this.OnEnterInternal()
    }
    OnReEnter() {
        super.OnReEnter(), this.OnEnterInternal()
    }
    CanReEnter() {
        return !0
    }
    CanContiuneState() {
        return !this.Owner.TagComp.HasAnyTag(this.GetBannedStateConfigTagList())
    }
    CanChangeFrom(t) {
        return !!super.CanChangeFrom(t) && this.CanContiuneState()
    }
    OnEnterInternal() {
        this.Owner.FloatingMoveType = this.State, this.SetMoveState(), this.AddTagList(),
            CharacterFloatingComponent.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57,
                "[悬浮模式][调试]切换至状态", ["EntityId", this.Owner.Entity.Id], ["State", this.Owner.GetStateName(this
                    .State)])
    }
    SetMoveState() {
        this.Owner.StateComp.SetMoveState(this.GetMoveState())
    }
    GetMoveState() {
        return CharacterUnifiedStateTypes_1.ECharMoveState.Other
    }
    OnUpdate(t) {
        super.OnUpdate(t), this.Owner.AnimComp.GetAnimInstance()
            .HasKuroRootMotionAnim() ? (this.Owner.SpeedInternal = this.Owner.ActorComp.ActorVelocity.Size(),
                this.Owner.FloatingMoveMixInternal = 0, this.Owner.MoveDelta.DeepCopy(this.Owner.MoveComp
                    .CharacterMovement.AnimRootMotionVelocity), this.Owner.MoveDelta.MultiplyEqual(t), this
                .Owner.CloseToGround(t), this.Owner.MoveDelta.IsNearlyZero() || this.Owner.MoveComp
                .MoveCharacter(this.Owner.MoveDelta, t, "CharacterFloatingComponent.Move"), this.xPg(!this.Owner
                    .MoveDelta.IsNearlyZero()), this.Owner.DetectFloor(), this.Owner.CheckGround(), this.Owner
                .ClearCacheInputDirect()) : this.Owner.TagComp.HasAnyTag(this.Owner.Config
                .ForbidRotationTagList) ? (this.Owner.SpeedInternal = 0, this.Owner.FloatingMoveMixInternal = 0,
                this.xPg(!1), this.Owner.DetectFloor(), this.Owner.CheckGround(), this.Owner
                .ClearCacheInputDirect()) : (this.Owner.UpdateSpeed(t), this.UpdateActorRotation(t), this
                .UpdateActorLocation(t), this.xPg(!this.Owner.MoveDelta.IsNearlyZero()), this.Owner
                .DetectFloor(), this.Owner.CheckGround(), this.PostUpdate())
    }
    PostUpdate() {}
    OnExit(t) {
        super.OnExit(t), this.OnExitInternal()
    }
    OnExitInternal() {
        this.RemoveTagList(), this.BPg()
    }
    GetInStateConfigTagList() {
        return emptyArray
    }
    GetBannedStateConfigTagList() {
        return emptyArray
    }
    GetMoveConfigTagList() {
        return emptyArray
    }
    GetStandConfigTagList() {
        return emptyArray
    }
    UpdateActorRotation(t) {}
    UpdateActorLocation(t) {
        this.Owner.UpdateMove(t, this.Owner.MoveDelta), this.Owner.CloseToGround(t), this.Owner.MoveDelta
            .IsNearlyZero() || this.Owner.MoveComp.MoveCharacter(this.Owner.MoveDelta, t * MathUtils_1.MathUtils
                .SecondToMillisecond, "CharacterFloatingComponent.Move")
    }
    AddTagList() {
        var t = this.GetInStateConfigTagList();
        if (!(t.length <= 0))
            for (const i of t) this.Owner.TagComp.AddTag(i)
    }
    RemoveTagList() {
        var t = this.GetInStateConfigTagList();
        if (!(t.length <= 0))
            for (const i of t) this.Owner.TagComp.RemoveTag(i)
    }
    xPg(t) {
        this.Owner.TagComp.HasTag(-1371021686) ? this.BPg() : this.IsMoved !== t && (this.IsMoved = t, this.kPg(
            t), this.qPg(!t))
    }
    BPg() {
        this.kPg(!1), this.qPg(!1), this.IsMoved = void 0
    }
    kPg(t) {
        var i = this.GetMoveConfigTagList();
        if (!(i.length <= 0))
            for (const e of i) t ? this.Owner.TagComp.AddTag(e) : this.Owner.TagComp.RemoveTag(e)
    }
    qPg(t) {
        var i = this.GetStandConfigTagList();
        if (!(i.length <= 0))
            for (const e of i) t ? this.Owner.TagComp.AddTag(e) : this.Owner.TagComp.RemoveTag(e)
    }
}
class DefaultState extends FloatingBaseState {
    OnEnterInternal() {
        super.OnEnterInternal(), this.Owner.DetectFloor(), this.Owner.CheckGround()
    }
    SetMoveState() {
        beHitMoveStateList.includes(this.Owner.StateComp.MoveState) || this.Owner.StateComp.SetMoveState(this
            .GetMoveState())
    }
    GetMoveState() {
        return CharacterUnifiedStateTypes_1.ECharMoveState.Other
    }
    GetInStateConfigTagList() {
        return this.Owner.Config.DefaultMoveModeConfig.MovementTagList
    }
    GetBannedStateConfigTagList() {
        return this.Owner.Config.DefaultMoveModeConfig.BannedMovementTagList
    }
    GetMoveConfigTagList() {
        return this.Owner.Config.DefaultMoveModeConfig.MoveTagList
    }
    GetStandConfigTagList() {
        return this.Owner.Config.DefaultMoveModeConfig.StandTagList
    }
    OnUpdate(t) {
        this.CanContiuneState() ? super.OnUpdate(t) : (CharacterFloatingComponent.Debug && Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Owner.Entity.Id], ["State",
                "Drop(From: Other)"
            ], ["Reason", "不满足Floating条件"]), this.StateMachine.Switch(3))
    }
}
class FloatingState extends FloatingBaseState {
    OnEnterInternal() {
        super.OnEnterInternal(), this.Owner.DetectFloor(), this.Owner.CheckGround()
    }
    GetMoveState() {
        return CharacterUnifiedStateTypes_1.ECharMoveState.Floating
    }
    GetInStateConfigTagList() {
        return this.Owner.Config.FloatingMoveModeConfig.MovementTagList
    }
    GetBannedStateConfigTagList() {
        return this.Owner.Config.FloatingMoveModeConfig.BannedMovementTagList
    }
    GetMoveConfigTagList() {
        return this.Owner.Config.FloatingMoveModeConfig.MoveTagList
    }
    GetStandConfigTagList() {
        return this.Owner.Config.FloatingMoveModeConfig.StandTagList
    }
    OnUpdate(t) {
        this.CanContiuneState() ? super.OnUpdate(t) : (CharacterFloatingComponent.Debug && Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Owner.Entity.Id], ["State",
                "Drop(From: Floating)"
            ], ["Reason", "不满足Floating条件"]), this.StateMachine.Switch(3))
    }
}
class RiseState extends FloatingBaseState {
    OnEnterInternal() {
        super.OnEnterInternal(), this.Owner.CheckGround()
    }
    GetMoveState() {
        return CharacterUnifiedStateTypes_1.ECharMoveState.Rise
    }
    GetInStateConfigTagList() {
        return this.Owner.Config.RiseMoveModeConfig.MovementTagList
    }
    GetBannedStateConfigTagList() {
        return this.Owner.Config.RiseMoveModeConfig.BannedMovementTagList
    }
    GetMoveConfigTagList() {
        return this.Owner.Config.RiseMoveModeConfig.MoveTagList
    }
    GetStandConfigTagList() {
        return this.Owner.Config.RiseMoveModeConfig.StandTagList
    }
    OnUpdate(t) {
        this.CanContiuneState() ? super.OnUpdate(t) : (CharacterFloatingComponent.Debug && Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Owner.Entity.Id], ["State",
                "Drop(From: Rise)"
            ], ["Reason", "不满足Rise条件"]), this.StateMachine.Switch(3))
    }
    UpdateActorLocation(t) {
        this.Owner.UpdateMove(t, this.Owner.MoveDelta), this.Owner.TempVector2.DeepCopy(this.Owner.MoveComp
                .GravityUp), this.Owner.TempVector2.MultiplyEqual(this.Owner.Config.RiseSpeed * t), this.Owner
            .MoveDelta.AdditionEqual(this.Owner.TempVector2), this.Owner.MoveDelta.IsNearlyZero() || this.Owner
            .MoveComp.MoveCharacter(this.Owner.MoveDelta, t * MathUtils_1.MathUtils.SecondToMillisecond,
                "CharacterFloatingComponent.Move")
    }
    PostUpdate() {
        this.Owner.DetectCeiling() && (CharacterFloatingComponent.Debug && Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Owner.Entity.Id], ["State",
                "Floating(From: Rise)"
            ], ["Reason", "Rise检测到天花板"]), this.StateMachine.Switch(1)) && (CharacterFloatingComponent.Debug &&
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this
                .Owner.Entity.Id
            ], ["State", "Drop(From: Rise)"], ["Reason", "Rise检测到天花板,但切换到Floating失败"]), this.StateMachine
            .Switch(3))
    }
}
class DropState extends FloatingBaseState {
    OnEnterInternal() {
        super.OnEnterInternal(), this.Owner.DetectFloor(), this.Owner.CheckGround()
    }
    GetMoveState() {
        return CharacterUnifiedStateTypes_1.ECharMoveState.Drop
    }
    CanContiuneState() {
        return !!super.CanContiuneState() && !this.Owner.IsOnGround && !this.Owner.IsOnWater
    }
    GetInStateConfigTagList() {
        return this.Owner.Config.DropMoveModeConfig.MovementTagList
    }
    GetBannedStateConfigTagList() {
        return this.Owner.Config.DropMoveModeConfig.BannedMovementTagList
    }
    GetMoveConfigTagList() {
        return this.Owner.Config.DropMoveModeConfig.MoveTagList
    }
    GetStandConfigTagList() {
        return this.Owner.Config.DropMoveModeConfig.StandTagList
    }
    OnUpdate(t) {
        this.CanContiuneState() ? super.OnUpdate(t) : (CharacterFloatingComponent.Debug && Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Owner.Entity.Id], ["State",
                "Walk(From: Drop)"
            ], ["Reason", "不满足Drop条件"]), this.StateMachine.Switch(4))
    }
    UpdateActorLocation(t) {
        this.Owner.UpdateMove(t, this.Owner.MoveDelta), this.Owner.TempVector2.DeepCopy(this.Owner.MoveComp
                .GravityDirect), this.Owner.TempVector2.MultiplyEqual(this.Owner.Config.DropSpeed * t), this.Owner
            .MoveDelta.AdditionEqual(this.Owner.TempVector2), this.Owner.MoveDelta.IsNearlyZero() || this.Owner
            .MoveComp.MoveCharacter(this.Owner.MoveDelta, t * MathUtils_1.MathUtils.SecondToMillisecond,
                "CharacterFloatingComponent.Move")
    }
    PostUpdate() {
        (this.Owner.IsOnGround || this.Owner.IsOnWater) && (CharacterFloatingComponent.Debug && Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Owner.Entity.Id],
                ["State", "Floating(From: Drop)"], ["Reason", "Drop检测到地面"]), this.StateMachine.Switch(1) || (
                CharacterFloatingComponent.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57,
                    "[悬浮模式][调试]切换状态机", ["EntityId", this.Owner.Entity.Id], ["State", "Walk(From: Drop)"], ["Reason",
                        "Drop检测到地面,但切换到Floating失败"
                    ]), this.StateMachine.Switch(4)))
    }
}
class WalkState extends FloatingBaseState {
    OnEnterInternal() {
        super.OnEnterInternal(), this.Owner.DetectFloor(), this.Owner.CheckGround()
    }
    GetMoveState() {
        return CharacterUnifiedStateTypes_1.ECharMoveState.FloatingGround
    }
    GetInStateConfigTagList() {
        return this.Owner.Config.WalkMoveModeConfig.MovementTagList
    }
    GetBannedStateConfigTagList() {
        return this.Owner.Config.WalkMoveModeConfig.BannedMovementTagList
    }
    GetMoveConfigTagList() {
        return this.Owner.Config.WalkMoveModeConfig.MoveTagList
    }
    GetStandConfigTagList() {
        return this.Owner.Config.WalkMoveModeConfig.StandTagList
    }
    OnUpdate(t) {
        this.CanContiuneState() ? super.OnUpdate(t) : (CharacterFloatingComponent.Debug && Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Owner.Entity.Id], ["State",
                "Floating(From: Walk)"
            ], ["Reason", "不满足Walk条件"]), this.StateMachine.Switch(1))
    }
    PostUpdate() {
        this.Owner.IsOnGround || this.Owner.IsOnWater || (CharacterFloatingComponent.Debug && Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Owner.Entity.Id],
                ["State", "Drop(From: Walk)"], ["Reason", "Walk检测到空中"]), this.StateMachine.Switch(3))
    }
}
let CharacterFloatingComponent = CharacterFloatingComponent_1 =
    class CharacterFloatingComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.InFloatingState = !1, this.InLockTargetState = !1, this.SpeedInternal = 0,
                this.IsSprintMove = !1, this.FloatingMoveMixInternal = 1, this.FloatingSpeedMixInternal = 1, this
                .FloatingMoveType = 0, this.HadFloatingMoveInput = !1, this.HasFloatingMoveInput = !1, this
                .IsOnWater = !1, this.WaterDist = 0, this.CurrentFloor = void 0, this.CurrentBase = void 0, this
                .HitFloorNonFloor = !1, this.HitFloorDist = 0, this.IsNearGround = !1, this.NearGroundDist = 0, this
                .IsOnGround = !1, this.HasGroundTag = !1, this.HasAirTag = !1, this.WasNearGround = !1, this
                .WasNearGroundDist = 0, this.WasOnGround = !1, this.Config = void 0, this.TagComp = void 0, this
                .MoveComp = void 0, this.ActorComp = void 0, this.AnimComp = void 0, this.StateComp = void 0, this
                .TimeScaleComp = void 0, this.CreatureDataComp = void 0, this.InputComp = void 0, this.Lle = void 0,
                this.ysg = COMPONENT_DISABLE_KEY, this.MoveDelta = Vector_1.Vector.Create(), this.TempVector =
                Vector_1.Vector.Create(), this.TempVector2 = Vector_1.Vector.Create(), this.TempVector3 = Vector_1
                .Vector.Create(), this.TempInputDirection = Vector_1.Vector.Create(), this.TempRotator = Rotator_1
                .Rotator.Create(), this.OPf = () => {
                    var t;
                    this.StateComp?.PositionState !== CharacterUnifiedStateTypes_1.ECharPositionState.Floating &&
                        this.MoveComp?.ActorComp?.Actor.KuroSetMovementMode({
                            Mode: 6,
                            CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_FLOATING,
                            Context: "[CharacterFloatingComponent.Enter]"
                        }), this.ysg !== COMPONENT_DISABLE_KEY && (t = this.ysg, this.ysg = COMPONENT_DISABLE_KEY,
                            this.Enable(t, "[悬浮模式][总开关]开启悬浮组件Tick功能"))
                }, this.DVr = (t, i) => {
                    this.InFloatingState && (i === CharacterUnifiedStateTypes_1.ECharPositionState.Floating ? (
                            CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                "Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State",
                                    "Floating"
                                ], ["Reason", "PositionState进入Floating"], ["oldPositionState", t]), this.OPg()
                            ) : t === CharacterUnifiedStateTypes_1.ECharPositionState.Floating && (
                            CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                "Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State",
                                    "None"
                                ], ["Reason", "PositionState离开Floating"], ["newPositionState", i]), this.eUg()),
                        this.ClearCacheInputDirect())
                }, this.P3r = (t, i) => {
                    this.InFloatingState && i !== CharacterUnifiedStateTypes_1.ECharMoveState.Floating && i !==
                        CharacterUnifiedStateTypes_1.ECharMoveState.Rise && i !== CharacterUnifiedStateTypes_1
                        .ECharMoveState.Drop && i !== CharacterUnifiedStateTypes_1.ECharMoveState.FloatingGround &&
                        (CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                "Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State", "None"],
                                ["Reason", "UnifiedMoveState不是Flotaing/Rise/Drop/Walk"], ["newMoveState", i]), this
                            .eUg())
                }, this.I3r = t => {
                    var i;
                    t?.Valid && (i = t.GetComponent(189))
                        ?.Valid && (t = t.GetComponent(41))
                        ?.Valid && t.InFloatingState && (this.InFloatingState ? (CharacterFloatingComponent_1
                                .Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57,
                                    "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["PositionState", i
                                        .PositionState
                                    ], ["Reason", "动作继承"]), this.StateComp.SetPositionState(i.PositionState)) : t
                            .IsNearGround || this.MoveComp?.ActorComp?.Actor.KuroSetMovementMode({
                                Mode: 3,
                                Context: "[CharacterFloatingComponent.OnStateInherit] Falling"
                            }))
                }, this.d8g = () => {
                    this.InFloatingState && (this.DetectFloor(), this.CheckGround())
                }, this.oGr = (t, i) => {
                    CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57,
                        "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State", "None"], ["Reason",
                            "OnBeginSkill"
                        ]), this.eUg(), this.ClearCacheInputDirect()
                }, this.ene = (t, i) => {
                    this.StateComp.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Floating && (
                        0 !== this.FloatingMoveType && 3 !== this.FloatingMoveType || (
                            CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                "Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State",
                                    "Floating"
                                ], ["Reason", "OnCharSkillEnd"]), this.OPg()), this.ClearCacheInputDirect())
                }, this.lF1 = (t, i) => {
                    this.InFloatingState && t !== i && this.Entity === i?.Entity && (this.WasNearGround = this
                        .IsNearGround, this.WasNearGroundDist = this.NearGroundDist, this.WasOnGround = this
                        .IsOnGround, this.MoveComp?.SetForceSpeed(Vector_1.Vector.ZeroVectorProxy), this
                        .SpeedInternal = 0)
                }, this.xie = (t, i) => {
                    if (this.Config && this.InFloatingState) {
                        if (t.Id === this.Entity.Id) {
                            if (this.StateComp.PositionState !== CharacterUnifiedStateTypes_1.ECharPositionState
                                .Floating) return;
                            0 !== this.FloatingMoveType && 3 !== this.FloatingMoveType || (
                                CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                    "Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State",
                                        "Floating"
                                    ], ["Reason", "切到自己"]), this.OPg()), this.ClearCacheInputDirect()
                        }
                        i?.Id === this.Entity.Id && (CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() &&
                            Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], [
                                "State", "None"
                            ], ["Reason", "切到其他人"]), this.eUg(), this.ClearCacheInputDirect())
                    }
                }, this.Rng = void 0, this.Lng = void 0, this.$Pf = void 0
        }
        static get Dependencies() {
            return [192]
        }
        get IsFloating() {
            return this.InFloatingState
        }
        get IsFloatingMove() {
            return 1 < this.Speed
        }
        get FloatingLocalDirection() {
            return this.TempVector.FromUeVector(this.ActorComp.ActorTransform.InverseTransformVector(this
                .TempInputDirection.ToUeVector())), this.TempVector
        }
        get FloatingMoveMix() {
            return this.FloatingMoveMixInternal
        }
        get FloatingSpeedMix() {
            return this.FloatingSpeedMixInternal
        }
        get Speed() {
            return this.SpeedInternal
        }
        OnInit() {
            return !0
        }
        OnStart() {
            return this.ActorComp = this.Entity.GetComponent(3), this.MoveComp = this.Entity.GetComponent(192), this
                .StateComp = this.Entity.GetComponent(189), this.TagComp = this.Entity.GetComponent(221), this
                .AnimComp = this.Entity.GetComponent(191), this.TimeScaleComp = this.Entity.GetComponent(193), this
                .CreatureDataComp = this.Entity.GetComponent(0), this.InputComp = this.Entity.GetComponent(69), this
                .CreatureDataComp?.Valid && ModelManager_1.ModelManager.CreatureModel.GetPlayerId() === this
                .CreatureDataComp.GetPlayerId() && (this.QPf(), this.wng(), EventSystem_1.EventSystem.Add(
                        EventDefine_1.EEventName.OnBeforeChangeRole, this.lF1), EventSystem_1.EventSystem.Add(
                        EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.AddWithTarget(
                        this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged, this.DVr), EventSystem_1
                    .EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged,
                        this.P3r), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                        .RoleOnStateInherit, this.I3r), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                        EventDefine_1.EEventName.OnRoleGoUpEnable, this.d8g)), this.ysg = this.Disable("悬浮组件默认禁用"),
                !0
        }
        OnEnable() {
            CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57,
                    "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State", "Floating"], ["Reason", "OnEnable"]),
                this.OPg(!0), this.ClearCacheInputDirect(), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                    EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.oGr), EventSystem_1.EventSystem
                .AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd, this.ene)
        }
        OnDisable(t) {
            this.ClearCacheInputDirect(), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1
                    .EEventName.CharBeforeSkillWithTarget, this.oGr) && EventSystem_1.EventSystem.RemoveWithTarget(
                    this.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.oGr), EventSystem_1
                .EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd, this.ene) &&
                EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd, this
                    .ene)
        }
        OnEnd() {
            return this.ActorComp?.IsAutonomousProxy && (this.Lle = void 0, this.Rng?.EndTask(), this.Lng
            ?.EndTask(), this.$Pf?.EndTask(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnBeforeChangeRole, this.lF1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnChangeRole, this.xie), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                    EventDefine_1.EEventName.CharOnPositionStateChanged, this.DVr), EventSystem_1.EventSystem
                .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged, this
                .P3r), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .RoleOnStateInherit, this.I3r), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                    EventDefine_1.EEventName.OnRoleGoUpEnable, this.d8g)), !0
        }
        EnableFloating(t) {
            this.InFloatingState ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 57, "[悬浮模式]重复进入", ["daPath",
                t
            ]) : (this.InFloatingState = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 57,
                "[悬浮模式][总开关]进入悬浮模式", ["daPath", t]), this.Vi(t, this.OPf))
        }
        DisableFloating() {
            this.InFloatingState && (this.InFloatingState = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement",
                57, "[悬浮模式][总开关]离开悬浮模式"), this.GPf())
        }
        JumpPressInAir() {
            CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57,
                "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State", "Rise"], ["Reason",
                    "响应按键JumpPressInAir"
                ]), this.GPg()
        }
        JumpRelease() {
            CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57,
                "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State", "Floating"], ["Reason",
                    "响应按键JumpRelease"
                ]), this.OPg()
        }
        CtrlPress() {
            Info_1.Info.IsInTouch() && (CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State", "Drop"], [
                    "Reason", "响应按键CtrlPress"
                ]), this.FPg())
        }
        CtrlRelease() {
            3 === this.FloatingMoveType ? (CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State", "Floating"],
                    ["Reason", "响应按键CtrlRelease"]), this.OPg()) : (CharacterFloatingComponent_1.Debug && Log_1
                .Log.CheckDebug() && Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this
                    .Entity.Id
                ], ["State", "Drop"], ["Reason", "响应按键CtrlRelease"]), this.FPg())
        }
        eUg() {
            0 !== this.FloatingMoveType && this.Usi(0)
        }
        GPg() {
            this.OPf(), 2 === this.FloatingMoveType || this.Usi(2) || (CharacterFloatingComponent_1.Debug && Log_1
                .Log.CheckDebug() && Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this
                    .Entity.Id
                ], ["State", "Floating(From: Rise)"], ["Reason", "尝试切换Rise失败"]), this.OPg())
        }
        OPg(t = !1) {
            this.OPf(), 1 === this.FloatingMoveType && !t || this.Usi(1) || (CharacterFloatingComponent_1.Debug &&
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this
                    .Entity.Id
                ], ["State", "Drop(From: Floating)"], ["Reason", "尝试切换Floating失败"]), this.FPg())
        }
        FPg() {
            this.OPf(), 3 === this.FloatingMoveType || this.Usi(3) || (CharacterFloatingComponent_1.Debug && Log_1
                .Log.CheckDebug() && Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this
                    .Entity.Id
                ], ["State", "Walk(From: Drop)"], ["Reason", "尝试切换Drop失败"]), this.MiC())
        }
        MiC() {
            4 === this.FloatingMoveType || this.Usi(4) || (CharacterFloatingComponent_1.Debug && Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity
                    .Id], ["State", "Dop(From: Walk)"], ["Reason", "尝试切换Walk失败"]), this.FPg())
        }
        Usi(t) {
            return this.Lle.Switch(t)
        }
        GPf() {
            var t = this.IsOnGround || this.IsNearGround;
            this.ReleaseGroundTag(), this.IsOnWater = !1, this.IsOnGround = !1, this.IsNearGround = !1, this
                .CurrentBase = void 0, this.StateComp?.PositionState === CharacterUnifiedStateTypes_1
                .ECharPositionState.Floating && (t ? this.ActorComp?.Actor.KuroSetMovementMode({
                    Mode: 1,
                    Context: "[CharacterFloatingComponent.Leave] Walking"
                }) : this.MoveComp?.ActorComp?.Actor.KuroSetMovementMode({
                    Mode: 3,
                    Context: "[CharacterFloatingComponent.Leave] Falling"
                })), this.MoveComp?.SetForceSpeed(Vector_1.Vector.ZeroVectorProxy), this.ysg ===
                COMPONENT_DISABLE_KEY && (this.ysg = this.Disable("[悬浮模式][总开关]关闭悬浮组件Tick功能"))
        }
        QHg(t) {
            return void 0 !== this.InputComp && void 0 !== this.InputComp.CharacterController && ControllerHolder_1
                .ControllerHolder.InputController.IsKeyDown(t)
        }
        OnTick(t) {
            this.HasFloatingMoveInput = !1, this.InFloatingState && this.Config && this.ActorComp && this.MoveComp
                ?.Active && this.TagComp && this.AnimComp && this.StateComp && this.TimeScaleComp && this
                .CreatureDataComp && this.Lle ? 6 === this.MoveComp.CharacterMovement.MovementMode && this.MoveComp
                .CharacterMovement.CustomMovementMode === CustomMovementDefine_1
                .CUSTOM_MOVEMENTMODE_UP_TO_WALK_ON_WATER || this.StateComp.PositionSubState ===
                CharacterUnifiedStateTypes_1.ECharPositionSubState.WaterSurface ? (this.$in(), this.XHg()) : 3 ===
                this.MoveComp.CharacterMovement.MovementMode ? (this.eUg(), this.XHg()) : this.StateComp
                .PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground ? (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Movement", 57, "[悬浮模式][总开关]地面状态进入悬浮模式", ["entityId", this.Entity
                        .Id
                    ]), this.OPf(), this.XHg()) : this.StateComp.PositionState === CharacterUnifiedStateTypes_1
                .ECharPositionState.Floating && (this.$in(), this.XHg(), this.Lle.Update(t * this.TimeScaleComp
                        .CurrentTimeScale * this.ActorComp.TimeDilation * MathUtils_1.MathUtils.MillisecondToSecond
                        )) : this.XHg()
        }
        UpdateMove(t, i) {
            i.DeepCopy(this.ActorComp.InputDirectProxy), this.TempInputDirection.DeepCopy(i), i.MultiplyEqual(this
                .SpeedInternal * t)
        }
        UpdateSpeed(t) {
            this.ActorComp.InputDirectProxy.IsNearlyZero(MathUtils_1.MathUtils.KindaSmallNumber) ? (0 < this.Speed ?
                this.SpeedInternal = Math.max(this.Speed - this.Config.SpeedAcceleration * t, 0) : this
                .SpeedInternal = 0, this.FloatingMoveMixInternal = MathUtils_1.MathUtils.Lerp(this
                    .FloatingMoveMix, 0, this.Config.AnimLerpAlpha)) : this.IsSprintMove ? (this.Speed < this
                .Config.SprintSpeed ? this.SpeedInternal = Math.min(this.Speed + this.Config.SpeedAcceleration *
                    t, this.Config.SprintSpeed) : this.SpeedInternal = Math.max(this.Speed - this.Config
                    .SpeedAcceleration * t, this.Config.SprintSpeed), this.FloatingMoveMixInternal = MathUtils_1
                .MathUtils.Lerp(this.FloatingMoveMix, FAST_MOVE_MIX, this.Config.AnimLerpAlpha)) : (this.Speed <
                this.Config.MoveSpeed ? this.SpeedInternal = Math.min(this.Speed + this.Config
                    .SpeedAcceleration * t, this.Config.MoveSpeed) : this.SpeedInternal = Math.max(this.Speed -
                    this.Config.SpeedAcceleration * t, this.Config.MoveSpeed), this.FloatingMoveMixInternal =
                MathUtils_1.MathUtils.Lerp(this.FloatingMoveMix, NORMAL_MOVE_MIX, this.Config.AnimLerpAlpha))
        }
        CloseToGround(t) {
            var i;
            this.TagComp.HasAnyTag(this.Config.ForbidCloseToGroundTagList) || (i = this.GetFloorDistance(), (i =
                    Math.min(this.WaterDist, i)) > TRACE_ERROR_THRESHOLD && i < this.Config
                .CloseToGroundHeight && (this.TempVector2.DeepCopy(this.MoveComp.GravityDirect), this
                    .TempVector2.MultiplyEqual(i), this.TempVector2.AdditionEqual(this.ActorComp
                        .ActorLocationProxy), this.TempVector.DeepCopy(this.ActorComp.ActorLocationProxy),
                    MathUtils_1.MathUtils.VectorInterpTo(this.TempVector, this.TempVector2, t, 3, this
                        .TempVector3), this.TempVector3.Subtraction(this.TempVector, this.TempVector2), this
                    .MoveDelta.AdditionEqual(this.TempVector2)))
        }
        CheckGround() {
            var t = this.GetFloorDistance();
            this.IsNearGround = t < this.Config.AirCriticalHeight, this.NearGroundDist = this.IsNearGround ? t : -1,
                this.IsNearGround && !this.TagComp?.HasTag(-1267021124) ? this.TagComp?.AddTag(-1267021124) : !this
                .IsNearGround && this.TagComp?.HasTag(-1267021124) && this.TagComp?.RemoveTag(-1267021124), this
                .IsOnWater = this.WaterDist < TRACE_ERROR_THRESHOLD, this.IsOnGround = t < TRACE_ERROR_THRESHOLD,
                this.IsOnGround ? (this.HasGroundTag && this.TagComp?.HasTag(-1898186757) || (this.TagComp?.AddTag(-
                            1898186757), this.HasGroundTag = !0, this.StateComp?.PositionSubState !==
                        CharacterUnifiedStateTypes_1.ECharPositionSubState.FloatingOnGround && this.StateComp
                        ?.SetPositionSubState(CharacterUnifiedStateTypes_1.ECharPositionSubState.FloatingOnGround)),
                    this.HasAirTag && this.TagComp?.HasTag(40422668) && (this.TagComp?.RemoveTag(40422668), this
                        .HasAirTag = !1, this.StateComp?.PositionSubState === CharacterUnifiedStateTypes_1
                        .ECharPositionSubState.FloatingOnAir) && this.StateComp?.SetPositionSubState(
                        CharacterUnifiedStateTypes_1.ECharPositionSubState.None)) : (this.IsOnWater || this
                    .HasAirTag && this.TagComp?.HasTag(40422668) || (this.TagComp?.AddTag(40422668), this
                        .HasAirTag = !0, this.StateComp?.PositionSubState !== CharacterUnifiedStateTypes_1
                        .ECharPositionSubState.FloatingOnAir && this.StateComp?.SetPositionSubState(
                            CharacterUnifiedStateTypes_1.ECharPositionSubState.FloatingOnAir)), this.HasGroundTag &&
                    this.TagComp?.HasTag(-1898186757) && (this.TagComp?.RemoveTag(-1898186757), this
                        .HasGroundTag = !1, this.StateComp?.PositionSubState === CharacterUnifiedStateTypes_1
                        .ECharPositionSubState.FloatingOnGround) && this.StateComp?.SetPositionSubState(
                        CharacterUnifiedStateTypes_1.ECharPositionSubState.None)), t >= this.Config
                .CloseToGroundHeight ? this.TagComp.HasTag(1208529032) && this.TagComp.RemoveTag(1208529032) : this
                .TagComp.HasTag(1208529032) || this.TagComp.AddTag(1208529032)
        }
        ReleaseGroundTag() {
            this.IsNearGround && this.TagComp?.HasTag(-1267021124) && this.TagComp?.RemoveTag(-1267021124), this
                .IsNearGround = !1, this.HasAirTag && this.TagComp?.HasTag(40422668) && this.TagComp?.RemoveTag(
                    40422668), this.HasAirTag = !1, this.HasGroundTag && this.TagComp?.HasTag(-1898186757) && this
                .TagComp?.RemoveTag(-1898186757), this.HasGroundTag = !1
        }
        GetTargetDirectionProjection(t) {
            ModelManager_1.ModelManager.CameraModel?.MainModel.HasLockTarget() ? (ModelManager_1.ModelManager
                .CameraModel.MainModel.GetLockTargetLocation(this.TempVector), this.TempVector.SubtractionEqual(
                    this.ActorComp.ActorLocationProxy), this.TempVector.Normalize()) : (i = Global_1.Global
                .CharacterCameraManager.GetCameraRotation()
                .VectorDouble(), this.TempVector.DeepCopy(i));
            var i = this.MoveComp.GravityDirect;
            return Vector_1.Vector.VectorPlaneProject(this.TempVector, i, t), t.Normalize()
        }
        RotatorFloatingDirection(t, i) {
            var e, s;
            i.IsNearlyZero() || (e = this.ActorComp.ActorUpProxy, s = this.Config.TurnSpeedDeg, Vector_1.Vector
                .VectorPlaneProject(this.ActorComp.ActorForwardProxy, this.MoveComp.GravityDirect, this
                    .TempVector), this.TempVector.IsNearlyZero() ? MathUtils_1.MathUtils
                .LookRotationForwardFirst(i, e, this.TempRotator) : (this.TempVector.Normalize(), i =
                    MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(this.TempVector, i, e), s = s * t * 2, t =
                    MathUtils_1.MathUtils.Clamp(Math.abs(i) / 180, 0, 1), t = MathUtils_1.MathUtils.LerpCubic(0,
                        1.2, 1, .8, t), t = MathUtils_1.MathUtils.RangeClamp(t, 0, 1, .1, 1), s = Math.min(Math
                        .abs(i), s * t), t = Math.sign(i) * s, this.TempVector.RotateAngleAxis(t, e, this
                        .TempVector), MathUtils_1.MathUtils.LookRotationForwardFirst(this.TempVector, e, this
                        .TempRotator)), this.ActorComp.SetActorRotation(this.TempRotator.ToUeRotator(),
                    "RailSlide.TangentRotator1", !1), this.ActorComp.SetInputFacing(this.ActorComp
                    .ActorForwardProxy))
        }
        DetectFloor() {
            return this.rnC(), this.ActorComp.RefreshCurrentFloor(), this.CurrentFloor = this.MoveComp
                .CharacterMovement.CurrentFloor, this.JdC(), this.CurrentFloor && (this.CurrentFloor.HitResult
                    ?.Actor)
                ?.IsValid() && !(!this.CurrentFloor.bWalkableFloor || this.CurrentFloor.FloorDist >=
                    TRACE_ERROR_THRESHOLD) || this.uVg()
        }
        rnC() {
            var t = Math.max(WATER_TRACE_DEPTH, this.Config.CloseToGroundHeight),
                t = this.MoveComp.GetHeightAboveWater(t);
            this.WaterDist = t
        }
        uVg() {
            var t = Math.max(this.Config.AirCriticalHeight, this.Config.CloseToGroundHeight),
                t = this.MoveComp.GetHeightAboveGround(t);
            return this.HitFloorNonFloor = t < this.Config.AirCriticalHeight, this.HitFloorDist = t, this
                .HitFloorNonFloor
        }
        GetFloorDistance() {
            return this.CurrentFloor?.bWalkableFloor ? this.CurrentFloor.FloorDist : this.HitFloorNonFloor ? this
                .HitFloorDist : MAX_FLOOR_DIST
        }
        DetectCeiling() {
            var t = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
            t.WorldContextObject = this.ActorComp.Actor, t.Radius = 1, this.TempVector.DeepCopy(this.ActorComp
                    .ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.ActorComp, this
                    .TempVector, this.ActorComp.ScaledHalfHeight), TraceElementCommon_1.TraceElementCommon
                .SetStartLocation(t, this.TempVector), this.TempVector2.DeepCopy(this.TempVector), GravityUtils_1
                .GravityUtils.AddZnInGravityForActor(this.ActorComp, this.TempVector2, TRACE_ERROR_VALUE),
                TraceElementCommon_1.TraceElementCommon.SetEndLocation(t, this.TempVector2), t.ActorsToIgnore
                .Empty();
            for (const i of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) t.ActorsToIgnore.Add(i);
            return TraceElementCommon_1.TraceElementCommon.ShapeTrace(this.ActorComp.Actor.CapsuleComponent, t,
                PROFILE_KEY, PROFILE_KEY) ? t.HitResult : void 0
        }
        JdC() {
            var t = this.CurrentFloor?.HitResult?.Component;
            this.CurrentBase !== t && (this.CurrentBase = t, ue_1.KuroStaticLibrary.SetBaseAndSaveBaseLocation(this
                .ActorComp.Actor.CharacterMovement, t))
        }
        $in() {
            this.MoveComp.CanResponseInput() && (this.QHg(InputEnums_1.EInputAction.跳跃) ? (this.GPg(), this
                    .HasFloatingMoveInput = !0) : 0 === this.FloatingMoveType && this.MoveComp.HasMoveInput &&
                this.OPg())
        }
        XHg() {
            this.HadFloatingMoveInput !== this.HasFloatingMoveInput && (EventSystem_1.EventSystem.EmitWithTarget(
                this.Entity, EventDefine_1.EEventName.OnFloatingMoveInputChanged, this.HadFloatingMoveInput,
                this.HasFloatingMoveInput), this.HadFloatingMoveInput = this.HasFloatingMoveInput)
        }
        ExitHitState() {
            this.QHg(InputEnums_1.EInputAction.跳跃) ? (CharacterFloatingComponent_1.Debug && Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], [
                    "State", "Rise"
                ], ["Reason", "受击退出响应跳跃"]), this.GPg()) : Info_1.Info.IsInTouch() && this.QHg(InputEnums_1
                .EInputAction.下降) ? (CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Character", 57, "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State", "Drop"], [
                    "Reason", "受击退出响应下降"
                ]), this.FPg()) : beHitMoveStateList.includes(this.StateComp.MoveState) && (
                CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57,
                    "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State", "Float"], ["Reason", "受击结束切换至悬浮"]
                    ), this.OPg())
        }
        ExternalEnterFloatingState() {
            CharacterFloatingComponent_1.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57,
                    "[悬浮模式][调试]切换状态机", ["EntityId", this.Entity.Id], ["State", "Float"], ["Reason", "外部切换至悬浮状态"]),
                this.OPg(!0)
        }
        ClearCacheInputDirect() {
            this.TempInputDirection.Reset()
        }
        QPf() {
            this.Rng = this.TagComp?.ListenForTagAddOrRemove(-823677393, (t, i) => {
                i ? this.EnableFloating(DEFAULT_DA_PATH) : this.DisableFloating()
            }), this.Lng = this.TagComp?.ListenForTagAddOrRemove(1944836470, (t, i) => {
                this.InLockTargetState = i
            }), this.$Pf = this.TagComp?.ListenForTagAddOrRemove(446479854, (t, i) => {
                this.IsSprintMove = i
            })
        }
        Vi(t, i) {
            this.Config || (this.Config = new FloatingMovementConfig);
            t = ResourceSystem_1.ResourceSystem.Load(t, ue_1.BP_FloatingMovementConfig_C);
            t?.IsValid() && this.Config.Init(t), i()
        }
        wng() {
            this.Lle = new StateMachine_1.StateMachine(this), this.Lle.AddState(0, DefaultState), this.Lle.AddState(
                    1, FloatingState), this.Lle.AddState(2, RiseState), this.Lle.AddState(3, DropState), this.Lle
                .AddState(4, WalkState), this.Lle.Start(0)
        }
        GetStateName(t) {
            switch (t) {
                case 0:
                    return "None";
                case 1:
                    return "Floating";
                case 2:
                    return "Rise";
                case 3:
                    return "Drop";
                case 4:
                    return "Walk"
            }
            return "请补充悬浮状态名称"
        }
    };
CharacterFloatingComponent.Debug = !1, CharacterFloatingComponent = CharacterFloatingComponent_1 = __decorate([(0,
        RegisterComponent_1.RegisterComponent)(41)], CharacterFloatingComponent), exports.CharacterFloatingComponent =
    CharacterFloatingComponent;
//# sourceMappingURL=CharacterFloatingComponent.js.map
