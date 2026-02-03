"use strict";
var __decorate = this && this.__decorate || function(t, i, e, s) {
    var h, r = arguments.length,
        a = r < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, i, e, s);
    else
        for (var _ = t.length - 1; 0 <= _; _--)(h = t[_]) && (a = (r < 3 ? h(a) : 3 < r ? h(i, e, a) : h(i, e)) || a);
    return 3 < r && a && Object.defineProperty(i, e, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterWalkOnWaterComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    GravityUtils_1 = require("../../../../Utils/GravityUtils"),
    CharacterUnifiedStateTypes_1 = require("./Abilities/CharacterUnifiedStateTypes"),
    CustomMovementDefine_1 = require("./Move/CustomMovementDefine"),
    MAX_BYTE = 255,
    EIGHTY = 80,
    COS_EIGHTY = .173,
    PROFILE_DETECT_WATER_DEPTH = "CharacterWalkOnWaterComponent_DetectWaterDepth",
    PROFILE_DETECT_WATER_UP_BLOCK = "CharacterWalkOnWaterComponent_WaterUpBlock",
    ENTER_WALK_ON_WATER_DEPTH = 4,
    PRE_FRAME_POSITION_MAX_DISTANCE = 1e3,
    UP_TO_WATER_SURFACE_SPEED = 500,
    CHECK_IN_GROUND_INTERVAL = 1e3,
    FIVE_HUNDRED_TO_FIND_SURFACE = 1e3,
    WALK_ON_WATER_HALF_HEIGHT_OFFSET = 3,
    WALK_ON_WATER_RADIUS_OFFSET = 20,
    WALK_ON_WATER_MOVEDIR_OFFSET = 3,
    MODEL_BUFFER_TIME_LENGTH = 300,
    SHALLOW_WATER_THRESOLD = 1.5;
class CharacterSwimUtils {}
CharacterSwimUtils.AfterTransformLocationOffset = new UE.Vector(EIGHTY, 0, 0), CharacterSwimUtils.DebugColor1 = new UE.LinearColor(MAX_BYTE, MAX_BYTE, 0, 1), CharacterSwimUtils.DebugColor2 = new UE.LinearColor(0, MAX_BYTE, 0, 1), CharacterSwimUtils.DebugColor3 = new UE.LinearColor(MAX_BYTE, 0, 0, 1), CharacterSwimUtils.DebugColor4 = new UE.LinearColor(0, MAX_BYTE, MAX_BYTE, 1);
let CharacterWalkOnWaterComponent = class CharacterWalkOnWaterComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.IsDebug = !1, this.Pq1 = void 0, this.vao = void 0, this.Mao = void 0, this.pKr = void 0, this.Hte = void 0, this.Lie = void 0, this.Gce = void 0, this.mBe = void 0, this.H5g = void 0, this.vKr = void 0, this.IsActive = !1, this.vWr = 0, this.cz = void 0, this.fz = void 0, this.UWr = void 0, this.AWr = void 0, this.MKr = 0, this.EKr = 0, this.SKr = void 0, this.yKr = void 0, this.WalkOnWaterStage = 0, this.WaterDepthType = 0, this.IKr = void 0, this.Iwu = !1, this.Twu = void 0, this.wDu = 0, this.d6a = new Set, this.sxr = 0, this.XOr = (t, i) => {
            1 === this.WalkOnWaterStage && 0 < this.TKr(i) && (this.Gce.CharacterMovement.MaxCustomMovementSpeed = this.TKr(i))
        }, this.LKr = t => {
            this.Gce.CharacterMovement.KuroFlying(t, 0, 0, 0, this.Gce.CurrentMovementSettings.Acceleration, this.TKr(this.mBe.MoveState), 1)
        }, this.I3r = t => {
            t?.Valid && (this.IsActive = this.Lie.HasTag(-1523054094), this.IsActive || (this.DKr(0), this.mBe.SetPositionSubState(CharacterUnifiedStateTypes_1.ECharPositionSubState.None)))
        }, this.RKr = (t, i) => {
            i ? this.sxr && (this.Enable(this.sxr, "不会入水Tag"), this.sxr = 0) : this.sxr || (this.sxr = this.Disable("不会入水Tag")), (this.IsActive = i) || (this.DKr(0), this.mBe.SetPositionSubState(CharacterUnifiedStateTypes_1.ECharPositionSubState.None))
        }, this.DVr = (t, i) => {
            this.IsActive && i === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && (this.UKr() || this.AKr() || this._Kr() ? this.mBe.SetPositionSubState(CharacterUnifiedStateTypes_1.ECharPositionSubState.WaterSurface) : (this.mBe.SetPositionSubState(CharacterUnifiedStateTypes_1.ECharPositionSubState.None), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 36, "[WalkOnWater] EnterGround")))
        }, this.T1u = (t, i, e, s) => {
            this.vWr = e + WALK_ON_WATER_HALF_HEIGHT_OFFSET
        }, this.Ilt = () => {
            this.IsActive && this.mBe?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && (this.UKr() || this.AKr() || this._Kr()) && this.mBe.SetPositionSubState(CharacterUnifiedStateTypes_1.ECharPositionSubState.WaterSurface)
        }, this.PKr = -0, this.xKr = -0, this.wKr = CHECK_IN_GROUND_INTERVAL
    }
    OnStart() {
        this.Hte = this.Entity.GetComponent(3);
        var t = this.Entity.GetComponent(217);
        if (!t?.Valid) return !1;
        this.Lie = t;
        t = this.Entity.GetComponent(189);
        return !!t?.Valid && (this.WalkOnWaterStage = 0, this.Gce = t, this.mBe = this.Entity.GetComponent(186), this.H5g = this.Entity.GetComponent(39), this.vWr = this.Hte.HalfHeight + WALK_ON_WATER_HALF_HEIGHT_OFFSET, this.qWr(), this.k_(), this.ewr(), this.IKr = this.Hte.Actor.CapsuleComponent.GetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.KuroWater), !0)
    }
    OnEnd() {
        return this.BKr(), this.$Wr(), !0
    }
    OnDisable(t) {
        this.DKr(0), this.mBe.SetPositionSubState(CharacterUnifiedStateTypes_1.ECharPositionSubState.None)
    }
    k_() {
        this.RKr(-1523054094, this.Lie.HasTag(-1523054094)), this.vKr = this.Lie.ListenForTagAddOrRemove(-1523054094, this.RKr), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged, this.XOr), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit, this.I3r), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CustomMoveWalkOnWater, this.LKr), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged, this.DVr), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnCharacterCapsuleChanged, this.T1u), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete, this.Ilt)
    }
    BKr() {
        this.vKr.EndTask(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit, this.I3r), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CustomMoveWalkOnWater, this.LKr), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged, this.XOr), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged, this.DVr), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnCharacterCapsuleChanged, this.T1u), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete, this.Ilt)
    }
    qWr() {
        this.cz = Vector_1.Vector.Create(0, 0, 0), this.fz = Vector_1.Vector.Create(0, 0, 0), this.UWr = Vector_1.Vector.Create(0, 0, 0), this.AWr = Vector_1.Vector.Create(0, 0, 0), this.yKr = Vector_1.Vector.Create(0, 0, 0)
    }
    $Wr() {
        this.cz = void 0, this.fz = void 0, this.SKr = void 0, this.UWr = void 0, this.AWr = void 0, this.yKr = void 0
    }
    static get Dependencies() {
        return [3, 189, 217]
    }
    ewr() {
        this.Mao = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.Mao.WorldContextObject = this.Hte.Actor, this.Mao.Radius = 3, this.Mao.bIgnoreSelf = !0, this.Mao.bIsSingle = !0, this.Mao.SetDrawDebugTrace(this.IsDebug ? 1 : 0), this.Mao.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Water), TraceElementCommon_1.TraceElementCommon.SetTraceColor(this.Mao, CharacterSwimUtils.DebugColor3), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(this.Mao, CharacterSwimUtils.DebugColor4), this.pKr = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.pKr.WorldContextObject = this.Hte.Actor, this.pKr.Radius = this.Hte.Radius + WALK_ON_WATER_RADIUS_OFFSET, this.pKr.bIgnoreSelf = !0, this.pKr.bIsSingle = !0, this.pKr.SetDrawDebugTrace(this.IsDebug ? 1 : 0), this.pKr.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Water), TraceElementCommon_1.TraceElementCommon.SetTraceColor(this.pKr, CharacterSwimUtils.DebugColor1), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(this.pKr, CharacterSwimUtils.DebugColor2), this.Pq1 = UE.NewObject(UE.TraceLineElement.StaticClass()), this.Pq1.WorldContextObject = this.Hte.Actor, this.Pq1.bIgnoreSelf = !0, this.Pq1.bIsSingle = !0, this.Pq1.SetDrawDebugTrace(this.IsDebug ? 1 : 0), this.Pq1.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Visible), TraceElementCommon_1.TraceElementCommon.SetTraceColor(this.Pq1, CharacterSwimUtils.DebugColor3), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(this.Pq1, CharacterSwimUtils.DebugColor4), this.vao = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.vao.WorldContextObject = this.Hte.Actor, this.vao.Radius = 3, this.vao.bIgnoreSelf = !0, this.vao.bIsSingle = !1, this.vao.SetDrawDebugTrace(this.IsDebug ? 1 : 0), this.vao.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround), TraceElementCommon_1.TraceElementCommon.SetTraceColor(this.vao, CharacterSwimUtils.DebugColor1), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(this.vao, CharacterSwimUtils.DebugColor2)
    }
    TKr(t) {
        switch (t) {
            case CharacterUnifiedStateTypes_1.ECharMoveState.Walk:
                return this.Gce.WalkSpeed;
            case CharacterUnifiedStateTypes_1.ECharMoveState.Run:
                return this.Gce.RunSpeed;
            case CharacterUnifiedStateTypes_1.ECharMoveState.Sprint:
                return this.Gce.SprintSpeed;
            default:
                return 0
        }
    }
    BlockMoveModeInherit(t) {
        return !this.Lie.HasTag(-1523054094) && 6 === t.MovementMode && t.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_UP_TO_WALK_ON_WATER
    }
    rKr(t) {
        return Math.abs(MathUtils_1.MathUtils.DotProduct(t, this.Hte.ActorUpProxy)) > COS_EIGHTY
    }
    _Kr() {
        var t = this.UWr,
            i = (this.Hte.ActorUpProxy.Multiply(FIVE_HUNDRED_TO_FIND_SURFACE, t), this.Hte.ActorLocationProxy.Addition(t, t), this.AWr),
            e = (this.Hte.ActorUpProxy.Multiply(-this.vWr, i), this.Hte.ActorLocationProxy.Subtraction(i, i), this.nKr(t, i));
        if (e) {
            TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.Pq1, i), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.Pq1, t);
            i = this.cz, t = TraceElementCommon_1.TraceElementCommon.LineTrace(this.Pq1, PROFILE_DETECT_WATER_UP_BLOCK);
            if (t && this.Pq1.HitResult.bBlockingHit)
                if (TraceElementCommon_1.TraceElementCommon.GetHitLocation(this.Pq1.HitResult, 0, i), this.wDu = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, i), this.wDu - GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, this.Hte.FloorLocation) < this.MKr) return !1
        }
        return e
    }
    UKr() {
        var t = this.UWr,
            i = this.AWr;
        if (this.SKr && 0 === this.WalkOnWaterStage && Vector_1.Vector.Dist(this.SKr, this.Hte.ActorLocationProxy) < PRE_FRAME_POSITION_MAX_DISTANCE) {
            const s = this.cz;
            this.Hte.ActorUpProxy.Multiply(this.vWr - WALK_ON_WATER_HALF_HEIGHT_OFFSET, s);
            var e = this.fz;
            this.Hte.ActorLocationProxy.Subtraction(this.SKr, e), e.Normalize(), e.Multiply(WALK_ON_WATER_MOVEDIR_OFFSET, e), this.SKr.Subtraction(s, t), t.SubtractionEqual(e), this.Hte.ActorLocationProxy.Subtraction(s, i), i.AdditionEqual(e)
        } else {
            const s = this.cz;
            this.Hte.ActorUpProxy.Multiply(this.vWr, s), this.Hte.ActorLocationProxy.Addition(s, t), this.Hte.ActorLocationProxy.Subtraction(s, i)
        }
        return this.nKr(t, i)
    }
    AKr() {
        var t = this.cz,
            i = (this.Hte.ActorUpProxy.Multiply(this.vWr, t), this.UWr),
            e = (this.Hte.ActorLocationProxy.Addition(t, i), this.AWr);
        return this.Hte.ActorLocationProxy.Subtraction(t, e), this.bKr(i, e)
    }
    nKr(t, i) {
        return this.MKr = this.YWr(t, i), 0 !== this.MKr && (TraceElementCommon_1.TraceElementCommon.GetImpactNormal(this.Mao.HitResult, 0, this.yKr), !!this.rKr(this.yKr))
    }
    YWr(t, i) {
        t = this.tKr(t, i), i = this.cz;
        if (t && this.Mao.HitResult.bBlockingHit) {
            TraceElementCommon_1.TraceElementCommon.GetHitLocation(this.Mao.HitResult, 0, i), this.wDu = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, i);
            t = this.wDu - GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, this.Hte.FloorLocation);
            if (0 < t) return t
        }
        return 0
    }
    qKr(t) {
        var i, e;
        this.MKr < ENTER_WALK_ON_WATER_DEPTH || (this.xKr += t * TimeUtil_1.TimeUtil.Millisecond, (t = this.cz).DeepCopy(this.Hte.ActorLocationProxy), i = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, this.Hte.ActorLocationProxy), e = MathUtils_1.MathUtils.Clamp(this.PKr + this.xKr * UP_TO_WATER_SURFACE_SPEED, this.PKr, i + this.MKr - 1), t.AdditionEqual(this.Hte.ActorUpProxy.Multiply(e - i, this.fz)), this.Hte.SetActorLocation(t.ToUeVector(), "修正在水中的Z轴"))
    }
    GKr() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 36, "[WalkOnWater] EnterUpToWalkOnWater"), this.cz.DeepCopy(this.Hte.ActorVelocityProxy), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.Hte, this.cz), this.Hte.SetActorVelocity(this.cz), this.Hte?.Actor.KuroSetMovementMode({
            Mode: 6,
            CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_UP_TO_WALK_ON_WATER,
            Context: "[CharacterWalkOnWaterComponent.EnterUpToWalkOnWater]"
        }), this.xKr = 0, this.PKr = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, this.Hte.ActorLocationProxy), this.EKr = this.Gce.CharacterMovement.MaxCustomMovementSpeed
    }
    NKr() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 36, "[WalkOnWater] ExitUpToWalkOnWater"), this.Gce.CharacterMovement.MaxCustomMovementSpeed = this.EKr
    }
    OKr() {
        this.cz.DeepCopy(this.Hte.ActorVelocityProxy), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.Hte, this.cz), this.Hte.SetActorVelocity(this.cz), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 36, "[WalkOnWater] EnterWalkOnWater"), this.EnableOrDisableWalkOnWater(!0, "CharWalkOnWaterComp"), this.Hte?.Actor.KuroSetMovementMode({
            Mode: 1,
            Context: "[CharacterWalkOnWaterComponent.EnterWalkOnWater]"
        })
    }
    kKr(t = !1) {
        t && this._Kr() && this.qKr(TimeUtil_1.TimeUtil.InverseMillisecond), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 36, "[WalkOnWater] ExitWalkOnWater"), this.EnableOrDisableWalkOnWater(!1, "CharWalkOnWaterComp")
    }
    tKr(t, i) {
        if (TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.Mao, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.Mao, i), TraceElementCommon_1.TraceElementCommon.SphereTrace(this.Mao, PROFILE_DETECT_WATER_DEPTH) && this.Mao.HitResult.bBlockingHit) {
            t = this.Mao.HitResult.Components.Get(0), i = this.Mao.HitResult.ItemArray.Get(0);
            if (UE.KuroCollisionLibrary.GetCollisionResponseToChannel(t, this.Hte.Actor.CapsuleComponent.GetCollisionObjectType(), i)) return !0
        }
        return !1
    }
    bKr(t, i) {
        return TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.pKr, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.pKr, i), TraceElementCommon_1.TraceElementCommon.SphereTrace(this.pKr, PROFILE_DETECT_WATER_DEPTH) && this.pKr.HitResult.bBlockingHit
    }
    DKr(t) {
        this.Iwu ? this.Twu = t : this.WalkOnWaterStage !== t && (this.Iwu = !0, this.VKr(this.WalkOnWaterStage), this.HKr(t), this.Iwu = !1, void 0 !== this.Twu) && this.Twu !== this.WalkOnWaterStage && (this.VKr(t), this.HKr(this.Twu), this.Twu = void 0)
    }
    HKr(t) {
        switch (this.WalkOnWaterStage = t) {
            case 1:
                this.GKr();
                break;
            case 2:
                this.OKr();
                break;
            case 0:
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 36, "[WalkOnWater] EnterNone"), this.ADu(0), 5 === this.Gce.CharacterMovement.MovementMode || 6 === this.Gce.CharacterMovement.MovementMode && this.Gce.CharacterMovement.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_LEISURE || this.Hte?.Actor.OnMovementModeChanged || this.H5g?.IsFloating || this.Hte?.Actor.KuroSetMovementMode({
                    Mode: 3,
                    Context: "[CharacterWalkOnWaterComponent.EnterStage]"
                })
        }
    }
    VKr(t) {
        switch (t) {
            case 1:
                this.NKr();
                break;
            case 2:
                this.kKr(!this.IsActive);
                break;
            case 0:
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 36, "[WalkOnWater] ExitNone"), this.mBe.SetPositionSubState(CharacterUnifiedStateTypes_1.ECharPositionSubState.WaterSurface)
        }
    }
    jKr(t) {
        1 === this.WalkOnWaterStage && this.qKr(t)
    }
    OnTick(i) {
        if (this.IsActive) {
            let t = 0;
            this.UKr() ? t = this.MKr < ENTER_WALK_ON_WATER_DEPTH ? 2 : 1 : this._Kr() ? t = 1 : 0 !== this.WalkOnWaterStage && (t = this.AKr() ? 2 : 0), this.DKr(t), this.jKr(i), 0 === this.WalkOnWaterStage ? (this.SKr || (this.SKr = Vector_1.Vector.Create(0, 0, 0)), this.SKr.DeepCopy(this.Hte.ActorLocationProxy), this.wKr -= i, this.wKr < 0 && (this.wKr = CHECK_IN_GROUND_INTERVAL, this.mBe?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground) && this.mBe?.PositionSubState === CharacterUnifiedStateTypes_1.ECharPositionSubState.WaterSurface && (this.mBe.SetPositionSubState(CharacterUnifiedStateTypes_1.ECharPositionSubState.None), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 36, "[WalkOnWater] EnterGround")) : this.PDu()
        }
    }
    PDu() {
        var t = this.UWr,
            i = (t.DeepCopy(this.Hte.ActorLocationProxy), this.wDu > GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, t) - this.Hte.HalfHeight ? (i = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, this.Hte.ActorLocationProxy), t.AdditionEqual(this.Hte.ActorUpProxy.Multiply(this.wDu - i, this.fz))) : t.AdditionEqual(this.Hte.ActorUpProxy.Multiply(-this.Hte.HalfHeight, this.fz)), this.AWr),
            e = this.cz,
            e = (this.Hte.ActorUpProxy.Multiply(this.vWr * SHALLOW_WATER_THRESOLD, e), t.Subtraction(e, i), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.vao, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.vao, i), TraceElementCommon_1.TraceElementCommon.SphereTrace(this.vao, PROFILE_DETECT_WATER_DEPTH)),
            s = this.fz;
        if (e && this.vao.HitResult.bBlockingHit) {
            var h = this.vao.HitResult.GetHitCount();
            let i = !1,
                e = Number.NEGATIVE_INFINITY;
            var r = this.vao.HitResult.Actors,
                a = this.vao.HitResult.Components;
            for (let t = 0; t < h; t++) {
                var _ = r.Get(t),
                    n = a.Get(t);
                !_ || _.bHidden && !n.bCanCharacterStandOn || (i = !0, TraceElementCommon_1.TraceElementCommon.GetHitLocation(this.vao.HitResult, t, s), (_ = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, s)) > e && (e = _))
            }
            i ? this.ADu(e > this.wDu ? 0 : 1) : this.ADu(2)
        } else this.ADu(2)
    }
    xDu(t, i) {
        let e = void 0;
        1 === t ? e = -1686770584 : 2 === t && (e = 320899740), e && (i ? this.Lie?.AddTag(e) : this.Lie?.RemoveTag(e))
    }
    ADu(t) {
        this.WaterDepthType !== t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 36, "[WalkOnWater] SetWaterDepthType", ["preType", this.WaterDepthType], ["newType", t]), this.xDu(this.WaterDepthType, !1), this.WaterDepthType = t, this.xDu(t, !0))
    }
    EnableOrDisableWalkOnWater(t, i, e = !1) {
        t ? this.d6a.has(i) || (0 === this.d6a.size && (this.Hte.Actor.CapsuleComponent?.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.KuroWater, 2), e) && ([t, e] = this.Hte.FixActorLocation(0, !0, this.Hte.ActorLocationProxy, "WalkOnWater", !0, !1), t) && ((t = this.Entity.GetComponent(188)) ? t.SetLocationAndRotatorWithModelBuffer(e.ToUeVector(), this.Hte.ActorRotation, MODEL_BUFFER_TIME_LENGTH, "WalkOnWater.FixLocation", 2, !1) : this.Hte.SetActorLocation(e.ToUeVector(), "WalkOnWater.FixLocation", !1)), this.d6a.add(i)) : (this.d6a.delete(i), 0 === this.d6a.size && this.Hte.Actor.CapsuleComponent.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.KuroWater, this.IKr ?? 1))
    }
};
CharacterWalkOnWaterComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(84)], CharacterWalkOnWaterComponent), exports.CharacterWalkOnWaterComponent = CharacterWalkOnWaterComponent;
//# sourceMappingURL=CharacterWalkOnWaterComponent.js.map