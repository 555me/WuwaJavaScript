"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneCharacterWaterEffect = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    EffectContext_1 = require("../../../Effect/EffectContext/EffectContext"),
    EffectParameterNiagara_1 = require("../../../Effect/EffectParameter/EffectParameterNiagara"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GameSettingsDefine_1 = require("../../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../../GameSettings/GameSettingsManager"),
    GlobalData_1 = require("../../../GlobalData"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    CharacterBuffIds_1 = require("../../../NewWorld/Character/Common/Component/Abilities/CharacterBuffIds"),
    CharacterUnifiedStateTypes_1 = require(
        "../../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    CharacterFootEffectComponent_1 = require(
        "../../../NewWorld/Character/Common/Component/CharacterFootEffectComponent"),
    RenderDataManager_1 = require("../../Data/RenderDataManager"),
    SceneCharacterVehicleEffect_1 = require("./SceneCharacterVehicleEffect"),
    ONE_SECOND = 1e3,
    FLYEFFECT_VELOCITY_XY_OFFSET_SCALE = .3,
    FLYEFFECT_VELOCITY_XY_OFFSET_SCALE_MOTOR = .15,
    FLYEFFECT_RIPPLEWATER_XY_OFFSET_SCALE = 1.1,
    FLYEFFECT_SHORE_TRACE_START_OFFSET = 500,
    FLYEFFECT_SHORE_TRACE_END_OFFSET = -3e3,
    WATER_NORMAL_DOT_CHECK = .2,
    MOTOR_EFFECT_SPEED_CLAMP = 100,
    FLYWATER_MOTOR_SOARING =
    "/Game/Aki/Effect/EffectGroup/Common/Water/DA_Fx_Group_SI3_FlyWater_Gliding.DA_Fx_Group_SI3_FlyWater_Gliding";
class WaterEffectItem {
    constructor() {
        this.SpeedThreshold = 0, this.EffectDataPath = void 0, this.AudioEffectDataPath = void 0
    }
    Init(t) {
        this.SpeedThreshold = t.Speed, this.EffectDataPath = t.EffectDataRef, this.AudioEffectDataPath = t
            .AudioEffectDataRef
    }
}
class WaterEffectGroup {
    constructor() {
        this.WaterDepthThreshold = 0, this.EffectItems = []
    }
    FindEffectAtSpeed(t) {
        let i = 0;
        for (; i < this.EffectItems.length && !(t < this.EffectItems[i].SpeedThreshold); ++i);
        if (0 !== i) return this.EffectItems[i - 1]
    }
    Init(i) {
        this.WaterDepthThreshold = i.WaterDepth;
        var e = i.EffectConfig.Num();
        this.EffectItems.length = e;
        for (let t = 0; t < e; t++) this.EffectItems[t] = new WaterEffectItem, this.EffectItems[t].Init(i
            .EffectConfig.Get(t))
    }
}
class WaterEffectSubConfig {
    constructor() {
        this.MoveEffects = [], this.ShallowMoveEffects = [], this.ShallowMoveDepthThreshold = 0, this
            .FallEffects = [], this.JumpEffects = [], this.FlyEffects = [], this.FallJumpDepthThreshold = 0, this
            .TriggerInGrass = !1, this.FlyEffectHeightThreshold = 0
    }
    ShouldUseShallowFootSplashes(t) {
        return 0 < this.ShallowMoveEffects.length && t < this.ShallowMoveDepthThreshold
    }
    FindShallowMoveEffect(t, i) {
        if (this.ShouldUseShallowFootSplashes(t)) return this.pK0(this.ShallowMoveEffects, t, i)
    }
    FindWadeMoveEffect(t, i) {
        if (!this.ShouldUseShallowFootSplashes(t)) return this.pK0(this.MoveEffects, t, i)
    }
    FindMoveEffect(t, i) {
        return this.pK0(this.MoveEffects, t, i)
    }
    pK0(t, i, e) {
        let s = 0;
        for (; s < t.length && !(i < t[s].WaterDepthThreshold); ++s);
        if (0 !== s) return t[s - 1].FindEffectAtSpeed(e)
    }
    FindFallEffectAtSpeed(t) {
        let i = 0;
        for (; i < this.FallEffects.length && !(t < this.FallEffects[i].SpeedThreshold); ++i);
        if (0 !== i) return this.FallEffects[i - 1]
    }
    FindJumpEffectAtSpeed(t) {
        let i = 0;
        for (; i < this.JumpEffects.length && !(t < this.JumpEffects[i].SpeedThreshold); ++i);
        if (0 !== i) return this.JumpEffects[i - 1]
    }
    FindFlyEffectAtSpeed(t) {
        let i = 0;
        for (; i < this.FlyEffects.length && !(t < this.FlyEffects[i].SpeedThreshold); ++i);
        if (0 !== i) return this.FlyEffects[i - 1]
    }
    Init(i) {
        var e = i.MoveEffects.Num();
        this.MoveEffects.length = e;
        for (let t = 0; t < e; t++) this.MoveEffects[t] = new WaterEffectGroup, this.MoveEffects[t].Init(i
            .MoveEffects.Get(t));
        var s = i.ShallowMoveEffects.Num();
        this.ShallowMoveEffects.length = s;
        for (let t = 0; t < s; t++) this.ShallowMoveEffects[t] = new WaterEffectGroup, this.ShallowMoveEffects[t]
            .Init(i.ShallowMoveEffects.Get(t));
        this.ShallowMoveDepthThreshold = i.ShallowMoveDepthThreshold;
        var h = i.FallEffects.Num();
        this.FallEffects.length = h;
        for (let t = 0; t < h; t++) this.FallEffects[t] = new WaterEffectItem, this.FallEffects[t].Init(i
            .FallEffects.Get(t));
        var r = i.JumpEffects.Num();
        this.JumpEffects.length = r;
        for (let t = 0; t < r; t++) this.JumpEffects[t] = new WaterEffectItem, this.JumpEffects[t].Init(i
            .JumpEffects.Get(t));
        var a = i.FlyEffects.Num();
        this.FlyEffects.length = a;
        for (let t = 0; t < a; t++) this.FlyEffects[t] = new WaterEffectItem, this.FlyEffects[t].Init(i.FlyEffects
            .Get(t));
        this.FallJumpDepthThreshold = i.FallJumpDepthThreshold, this.TriggerInGrass = i.TriggerInGrass, this
            .FlyEffectHeightThreshold = i.FlyEffectTriggerHeight
    }
}
class VelocityHistoryCache {
    constructor() {
        this.VelocityHistory = [], this.VelocityHistoryArrayPtr = 0
    }
    Initialize(i) {
        this.VelocityHistory.length = i;
        for (let t = 0; t < i; t++) this.VelocityHistory[t] = Vector_1.Vector.Create(0, 0, 0)
    }
    AddVelocity(t) {
        this.VelocityHistory[this.VelocityHistoryArrayPtr].Set(t.X, t.Y, t.Z), this.VelocityHistoryArrayPtr = (this
            .VelocityHistoryArrayPtr + 1) % this.VelocityHistory.length
    }
    GetMaxVelocityDirection(t) {
        let i = 0;
        for (const e of this.VelocityHistory) i = Math.max(i, e.DotProduct(t));
        return i
    }
    GetMaxVelocity() {
        let t = 0;
        for (const i of this.VelocityHistory) t = Math.max(t, i.Size());
        return t
    }
}
class SceneCharacterWaterEffect {
    constructor() {
        this.Config = void 0, this.Owner = void 0, this.OwnerStateComponent = void 0, this.OwnerHeight = 0, this
            .IsReady = !1, this.State = 0, this.CurrentSubConfig = void 0, this.InWaterSubConfig =
            new WaterEffectSubConfig, this.SwimIdleEffect = void 0, this.SwimNormalEffect = void 0, this
            .SwimFastEffect = void 0, this.OnMaterialSubConfig = new Map, this.Handle = 0, this.AudioEffectHandle =
            0, this.HandlePath = void 0, this.CurrentSpeed = 0, this.WadeMoveSearchSpeed = 0, this
            .CurrentWaterLocation = Vector_1.Vector.Create(), this.CurrentWaterNormal = Vector_1.Vector.Create(),
            this.CurrentWaterDepth = 0, this.VelocityHistory = new VelocityHistoryCache, this.CurrentToWaterHeight =
            0, this.FlyWaterHandle = 0, this.FlyWaterEffectPath = "", this.IsTraceWater = !1, this.IsBlackWave = !1,
            this.EmptyUeTransform = new UE.TransformDouble, this.RippleSwim = void 0, this.ShoreTraceElement =
            void 0, this.ShoreTraceHandle = void 0, this.ShoreTraceDelegate = void 0, this.ShoreTraceTicker = 0,
            this.IsTracedShore = !1, this.IsMotorState = !1, this.FindNoWaterPhysicalMaterial = !1, this.EIData =
            void 0, this.VehicleEffect = void 0, this.vK0 = t => {
                if (this.IsEnabled && this.Owner && !this.IsMotorState) {
                    var i = this.Owner.CharacterActorComponent?.Entity?.GetComponent(192);
                    if (i) {
                        var e = Vector_1.Vector.Create(this.CurrentWaterNormal.X, this.CurrentWaterNormal.Y, -this
                            .CurrentWaterNormal.Z);
                        if (i.GravityDirect.DotProduct(e) < WATER_NORMAL_DOT_CHECK) return
                    }
                    void 0 !== (this.Owner.CharacterActorComponent?.Entity?.GetComponent(188))
                        ?.GetBuffById(CharacterBuffIds_1.buffId.ElevatorBuff) || (this.Owner.CharacterActorComponent
                            ?.Entity?.GetComponent(221))
                        ?.HasTag(-1921814084) || 1 !== this.State && 2 !== this.State || (i = this.CurrentSubConfig)
                        ?.ShouldUseShallowFootSplashes(this.CurrentWaterDepth) && (e = this.OwnerStateComponent
                            ?.MoveState) !== CharacterUnifiedStateTypes_1.ECharMoveState.NormalSwim && e !==
                        CharacterUnifiedStateTypes_1.ECharMoveState.FastSwim && (e = i.FindShallowMoveEffect(this
                            .CurrentWaterDepth, this.WadeMoveSearchSpeed)) && this.yK0(e, t)
                }
            }, this.W61 = (t, i, e, s) => {
                this.ShoreTraceHandle && this.ShoreTraceHandle.Frame > e || this.ShoreTraceHandle && this
                    .ShoreTraceHandle.Frame === e && this.ShoreTraceHandle.Index > s || (t ? (this.IsTracedShore &&
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderEffect", 83,
                            "LLX  TraceChange True to False"), this.IsTracedShore = !1) : (this.IsTracedShore ||
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderEffect", 83,
                            "LLX  TraceChange False to True"), this.IsTracedShore = !0))
            }, this.IsEnabled = !1
    }
    Start(t) {
        if (this.Config?.IsValid() && t) {
            this.Owner = t, this.OwnerHeight = this.Owner.CapsuleComponent ? 2 * this.Owner.CapsuleComponent
                .CapsuleHalfHeight : 0, this.InWaterSubConfig.Init(this.Config.WaterEffectConfig), this
                .SwimIdleEffect = this.Config.SwimIdleEffectRef, this.SwimNormalEffect = this.Config
                .SwimNormalEffectRef, this.SwimFastEffect = this.Config.SwimFastEffectRef, this.VehicleEffect =
                new SceneCharacterVehicleEffect_1.SceneCharacterVehicleEffect, this.VehicleEffect.Start(t), this
                .VehicleEffect.Enable();
            var i = this.Config.MaterialEffectConfig.Num();
            for (let t = 0; t < i; t++) {
                var e, s = this.Config.MaterialEffectConfig.GetKey(t),
                    h = this.Config.MaterialEffectConfig.Get(s);
                h && ((e = new WaterEffectSubConfig)
                    .Init(h), this.OnMaterialSubConfig.set(s, e))
            }
            this.VelocityHistory.Initialize(12), this.IsReady = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "RenderEffect", 25, "WaterEffect Start", ["Owner", t.GetName()])
        }
    }
    Enable() {
        var t;
        this.IsReady && (this.OwnerStateComponent = this.Owner.CharacterActorComponent?.Entity?.GetComponent(189),
            this.IsEnabled = !0, this.ShoreTraceElement = UE.NewObject(UE.TraceSphereElement.StaticClass()),
            this.ShoreTraceElement.bIsSingle = !0, this.ShoreTraceElement.bTraceComplex = !1, this
            .ShoreTraceElement.bIgnoreSelf = !0, this.ShoreTraceElement.WorldContextObject = this.Owner, this
            .ShoreTraceElement.Radius = 50, this.ShoreTraceElement.SetTraceTypeQuery(QueryTypeDefine_1
                .KuroTraceTypeQuery.Water), 0 < UE.KismetSystemLibrary.GetConsoleVariableFloatValue(
                "r.Kuro.InteractionEffect.IESystemDebugDraw") && (this.ShoreTraceElement.SetDrawDebugTrace(1),
                TraceElementCommon_1.TraceElementCommon.SetTraceColor(this.ShoreTraceElement, new UE
                    .LinearColor(255, 255, 0, 1)), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(this
                    .ShoreTraceElement, new UE.LinearColor(0, 255, 0, 1))), this.ShoreTraceDelegate = (0,
                puerts_1.toManualReleaseDelegate)(this.W61), (t = this.Owner.CharacterActorComponent?.Entity) &&
            EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnCharFootOnTheGround, this
            .vK0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("RenderEffect", 25, "WaterEffect Enabled", ["Owner",
            this.Owner.GetName()
        ])
    }
    Disable() {
        var t;
        this.IsEnabled && ((t = this.Owner?.CharacterActorComponent?.Entity) && EventSystem_1.EventSystem
            .RemoveWithTarget(t, EventDefine_1.EEventName.OnCharFootOnTheGround, this.vK0), EffectSystem_1
            .EffectSystem.IsValid(this.Handle) && (EffectSystem_1.EffectSystem.StopEffectById(this.Handle,
                "[SceneCharacterWaterEffect.Disable]", !0), this.Handle = 0), EffectSystem_1.EffectSystem
            .IsValid(this.AudioEffectHandle) && (EffectSystem_1.EffectSystem.StopEffectById(this
                .AudioEffectHandle, "[SceneCharacterWaterEffect.Disable]", !0), this.AudioEffectHandle = 0),
            this.VehicleEffect && this.VehicleEffect.Disable(), this.IsEnabled = !1, this.ShoreTraceElement
            ?.Dispose(), (this.ShoreTraceElement = void 0, puerts_1.releaseManualReleaseDelegate)(this.W61),
            Log_1.Log.CheckInfo()) && Log_1.Log.Info("RenderEffect", 25, "WaterEffect Disabled", ["Owner", this
            .Owner.GetName()
        ])
    }
    Tick() {
        if (this.IsEnabled) {
            this.VehicleEffect && this.VehicleEffect.Tick();
            var t, i, e = this.Owner.CharacterActorComponent?.Entity?.GetComponent(192);
            if (e) {
                var s = Vector_1.Vector.Create(this.CurrentWaterNormal.X, this.CurrentWaterNormal.Y, -this
                    .CurrentWaterNormal.Z);
                if (e.GravityDirect.DotProduct(s) < WATER_NORMAL_DOT_CHECK) return
            }
            void 0 !== (this.Owner.CharacterActorComponent?.Entity?.GetComponent(188))
                ?.GetBuffById(CharacterBuffIds_1.buffId.ElevatorBuff) || (this.Owner.CharacterActorComponent?.Entity
                    ?.GetComponent(221))
                ?.HasTag(-1921814084) || (!EffectSystem_1.EffectSystem.IsValid(this.Handle) || this.IsBlackWave ||
                    this.FindNoWaterPhysicalMaterial || (EffectSystem_1.EffectSystem.HandleSeekToTime(this.Handle,
                            this.CurrentSpeed, !1), e = EffectSystem_1.EffectSystem.GetEffectActor(this.Handle), (
                            s = this.CurrentWaterLocation)
                        .X = this.Owner.D_K2_GetActorLocation()
                        .X, s.Y = this.Owner.D_K2_GetActorLocation()
                        .Y, e.D_K2_SetActorLocation(s.ToUeVector(!0), !1, void 0, !0), s = this.CurrentWaterNormal
                        .ToUeVector(!0), i = this.Owner.D_GetActorForwardVector(), t = UE.KismetMathLibrary
                        .D_Cross_VectorVector(s, i), i = UE.KismetMathLibrary.D_Cross_VectorVector(t, s), e
                        .K2_SetActorRotation(UE.KismetMathLibrary.D_MakeRotationFromAxes(i, t, s), !0),
                        EffectSystem_1.EffectSystem.IsValid(this.AudioEffectHandle) && EffectSystem_1.EffectSystem
                        .GetEffectActor(this.AudioEffectHandle)
                        .D_K2_SetActorLocation(this.CurrentWaterLocation.ToUeVector(!0), !1, void 0, !0)), 0 < this
                    .OwnerHeight && (e = MathUtils_1.MathUtils.Clamp(this.CurrentWaterDepth / this.OwnerHeight, 0,
                        1), AudioSystem_1.AudioSystem.SetRtpcValue("amb_water_depth", e, {
                        Actor: this.Owner
                    })))
        }
    }
    IsMaterialInUse(t) {
        return !!this.OnMaterialSubConfig.has(t) && (!this.OnMaterialSubConfig.get(t)
            .TriggerInGrass || RenderDataManager_1.RenderDataManager.Get()
            .GetPlayerInGrass())
    }
    SetStateNone(t) {
        this.IsEnabled && (this.VelocityHistory.AddVelocity(t), this.CurrentSpeed = t.Size(), 0 !== this.State && (
            this.CurrentSubConfig && this.OnCharacterJumpOutWater(t, this.CurrentWaterLocation, this
                .CurrentWaterNormal, this.CurrentSubConfig, this.CurrentWaterDepth), this.StopEffect(), this
            .CurrentSubConfig = void 0, this.State = 0), this.VehicleEffect) && (this.VehicleEffect
            .IsVehicleWaterState = !1)
    }
    SetStateInWater(t, i, e, s, h) {
        var r;
        this.IsEnabled && ((r = this.Owner.CharacterActorComponent?.Entity?.GetComponent(246)) && r.IsOnVehicle ?
            this.SetStateNone(e) : (this.CurrentWaterDepth = t, this.CurrentWaterLocation.Set(s.X, s.Y, h), this
                .CurrentWaterNormal = i, this.VelocityHistory.AddVelocity(e), this.CurrentSpeed = e.Size(),
                0 === this.State && this.OnCharacterFallInWater(e, this.CurrentWaterLocation, i, this
                    .InWaterSubConfig, t), (r = this.OwnerStateComponent?.MoveState) ===
                CharacterUnifiedStateTypes_1.ECharMoveState.NormalSwim ? this.SpawnEffect(this.SwimNormalEffect,
                    void 0, s, !1) : r === CharacterUnifiedStateTypes_1.ECharMoveState.FastSwim ? this
                .SpawnEffect(this.SwimFastEffect, void 0, s, !1) : (this.WadeMoveSearchSpeed = this
                    .CurrentSpeed, (h = this.InWaterSubConfig.FindWadeMoveEffect(t, this.WadeMoveSearchSpeed)) ?
                    this.SpawnEffect(h.EffectDataPath, h.AudioEffectDataPath, s, !1) : !this.InWaterSubConfig
                    .ShouldUseShallowFootSplashes(t) && t > this.InWaterSubConfig.FallJumpDepthThreshold &&
                    r === CharacterUnifiedStateTypes_1.ECharMoveState.Other ? this.SpawnEffect(this
                        .SwimIdleEffect, void 0, s, !1) : this.StopEffect()), this.CurrentSubConfig = this
                .InWaterSubConfig, this.State = 1))
    }
    SetStateInWaterEnviData(t, i, e) {
        var s;
        this.IsEnabled && t && (this.EIData = t, (s = this.Owner.CharacterActorComponent?.Entity?.GetComponent(
            246)) && s.IsOnVehicle && !this.IsMotorState ? this.SetStateNone(i) : (this.CurrentWaterDepth = t
                .WaterDepth, this.CurrentWaterLocation.Set(e.X, e.Y, t.HitWaterLocation.Z), this
                .CurrentWaterNormal.Set(t.HitWaterNormal.X, t.HitWaterNormal.Y, t.HitWaterNormal.Z), this
                .VelocityHistory.AddVelocity(i), this.CurrentSpeed = i.Size(), 0 === this.State && this
                .OnCharacterFallInWater(i, this.CurrentWaterLocation, this.CurrentWaterNormal, this
                    .InWaterSubConfig, this.CurrentWaterDepth), this.IsMotorState ? (this.VehicleEffect && (this
                        .VehicleEffect.IsVehicleWaterState = !0, this.VehicleEffect.SetStateInWaterEnviData(t)),
                    this.StopEffect()) : ((s = this.OwnerStateComponent?.MoveState) ===
                    CharacterUnifiedStateTypes_1.ECharMoveState.NormalSwim ? this.SpawnEffect(this
                        .SwimNormalEffect, void 0, e, !1) : s === CharacterUnifiedStateTypes_1.ECharMoveState
                    .FastSwim ? this.SpawnEffect(this.SwimFastEffect, void 0, e, !1) : (t = this
                        .CurrentWaterNormal, this.CurrentWaterNormal.GetSafeNormal(t), i = i.DotProduct(t), t =
                        Math.sqrt(this.CurrentSpeed * this.CurrentSpeed - i * i), this.WadeMoveSearchSpeed = t,
                        (i = this.InWaterSubConfig.FindWadeMoveEffect(this.CurrentWaterDepth, t)) ? this
                        .SpawnEffect(i.EffectDataPath, i.AudioEffectDataPath, e, !1) : !this.InWaterSubConfig
                        .ShouldUseShallowFootSplashes(this.CurrentWaterDepth) && this.CurrentWaterDepth > this
                        .InWaterSubConfig.FallJumpDepthThreshold && s === CharacterUnifiedStateTypes_1
                        .ECharMoveState.Other ? this.SpawnEffect(this.SwimIdleEffect, void 0, e, !1) : this
                        .StopEffect()), this.VehicleEffect && (this.VehicleEffect.IsVehicleWaterState = !1),
                    this.CurrentSubConfig = this.InWaterSubConfig), this.State = 1))
    }
    SetStateOnMaterialEnviData(t, i, e, s) {
        this.EIData = s;
        t = this.OnMaterialSubConfig.get(t);
        t ? (this.VehicleEffect && (this.VehicleEffect.IsVehicleWaterState = !1), this.OwnerStateComponent
                ?.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.Soar && (this.CurrentWaterDepth = s
                    .WaterDepth, this.CurrentWaterLocation.Set(e.X, e.Y, s.HitWaterLocationWithOffset.Z), this
                    .CurrentWaterNormal.Set(s.HitWaterNormal.X, s.HitWaterNormal.Y, s.HitWaterNormal.Z), this
                    .VelocityHistory.AddVelocity(i), this.CurrentSpeed = i.Size(), 0 === this.State && this
                    .OnCharacterFallInWater(i, this.CurrentWaterLocation, this.CurrentWaterNormal, t, this
                        .CurrentWaterDepth), s = this.CurrentWaterNormal, this.CurrentWaterNormal.GetSafeNormal(s),
                    s = i.DotProduct(s), s = Math.sqrt(this.CurrentSpeed * this.CurrentSpeed - s * s), this
                    .WadeMoveSearchSpeed = s, (s = t.FindWadeMoveEffect(this.CurrentWaterDepth, s)) ? this
                    .SpawnEffect(s.EffectDataPath, s.AudioEffectDataPath, e, !0) : t.ShouldUseShallowFootSplashes(
                        this.CurrentWaterDepth) && this.StopEffect(), this.CurrentSubConfig = t, this.State = 2)) :
            this.SetStateNone(i)
    }
    SetWaterDataEnviDataCheckFly(t, i, e) {
        if (this.IsEnabled && t && this.Owner) {
            if (this.CurrentWaterDepth = t.WaterDepth, this.CurrentWaterNormal.Set(t.HitWaterNormal.X, t
                    .HitWaterNormal.Y, t.HitWaterNormal.Z), this.CurrentToWaterHeight = t.CapsuleToWater, this
                .CurrentWaterLocation.Set(i.X, i.Y, t.HitWaterLocation.Z), this.IsTraceWater = t.bTraceWater, this
                .IsBlackWave = t.bTouchBlackWave, this.VelocityHistory.AddVelocity(e), this.CurrentSpeed = e.Size(),
                this.Owner.CharacterMovement && !this.IsBlackWave) {
                var i = this.OwnerStateComponent?.MoveState,
                    s = (this.IsMotorState = !1, this.Owner.CharacterActorComponent?.Entity?.GetComponent(221)),
                    i = (s?.HasTag(346080557) && (this.IsMotorState = !0), i === CharacterUnifiedStateTypes_1
                        .ECharMoveState.Soar && !t.bInWater),
                    h = this.IsMotorState && this.CurrentSpeed > MOTOR_EFFECT_SPEED_CLAMP && !s?.HasTag(1566606455),
                    r = s?.HasTag(146914653) && s?.HasTag(225676701),
                    s = s?.HasTag(1528726395);
                if ((i || h || r || s) && this.IsTraceWater) {
                    i = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                        .IMAGEQUALITY);
                    if (!i || i < 2 || Info_1.Info.IsMobilePlatform()) return;
                    let t = s ? 1 : 0;
                    this.OnCharacterFlyOnWater(e, this.InWaterSubConfig, t)
                }
            }
            this.FindNoWaterPhysicalMaterial = t.HitPhysicMaterialArray.Contains("DynamicWater"), this
                .VehicleEffect && this.VehicleEffect.UpdateVehicleEffectData(t, this.IsMotorState, this
                    .VelocityHistory.GetMaxVelocity(), this.IsBlackWave)
        }
    }
    SetStateOnMaterial(t, i, e, s, h, r) {
        this.IsEnabled && ((t = this.OnMaterialSubConfig.get(t)) ? (this.CurrentWaterDepth = i, this
            .CurrentWaterLocation.Set(h.X, h.Y, r), this.CurrentWaterNormal = e, this.VelocityHistory
            .AddVelocity(s), this.CurrentSpeed = s.Size(), 0 === this.State && this.OnCharacterFallInWater(
                s, this.CurrentWaterLocation, e, t, i), this.WadeMoveSearchSpeed = this.CurrentSpeed, (r = t
                .FindWadeMoveEffect(i, this.WadeMoveSearchSpeed)) ? this.SpawnEffect(r.EffectDataPath, r
                .AudioEffectDataPath, h, !0) : t.ShouldUseShallowFootSplashes(i) && this.StopEffect(), this
            .CurrentSubConfig = t, this.State = 2) : this.SetStateNone(s))
    }
    OnCharacterFallInWater(t, i, e, s, h) {
        this.IsEnabled && !(h < s.FallJumpDepthThreshold) && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "RenderEffect", 25, "WaterEffect Spawn Fall In Water", ["Owner", this.Owner.GetName()], ["vel",
                this.VelocityHistory.GetMaxVelocityDirection(Vector_1.Vector.Create(-this.CurrentWaterNormal
                    .X, -this.CurrentWaterNormal.Y, -this.CurrentWaterNormal.Z))
            ]), h = s.FindFallEffectAtSpeed(this.VelocityHistory.GetMaxVelocityDirection(Vector_1.Vector
                .Create(-this.CurrentWaterNormal.X, -this.CurrentWaterNormal.Y, -this.CurrentWaterNormal.Z)
                ))) && (s = Vector_1.Vector.Create(i.X + t.X * this.Config.FallJumpPositionFix, i.Y + t.Y * this
            .Config.FallJumpPositionFix, i.Z), this.SpawnFallEffect(h.EffectDataPath, h.AudioEffectDataPath,
            s, e))
    }
    OnCharacterJumpOutWater(t, i, e, s, h) {
        this.IsEnabled && !(h < s.FallJumpDepthThreshold) && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "RenderEffect", 25, "WaterEffect Spawn Jump Out of Water", ["Owner", this.Owner.GetName()]), h =
            s.FindJumpEffectAtSpeed(this.VelocityHistory.GetMaxVelocityDirection(this.CurrentWaterNormal))) && (
            s = Vector_1.Vector.Create(i.X + t.X * this.Config.FallJumpPositionFix, i.Y + t.Y * this.Config
                .FallJumpPositionFix, i.Z), this.SpawnFallEffect(h.EffectDataPath, h.AudioEffectDataPath, s, e))
    }
    StopEffect() {
        const t = this.Handle;
        var i;
        t && EffectSystem_1.EffectSystem.IsValid(t) && (EffectSystem_1.EffectSystem.HandleSeekToTime(t, -1, !1), (
                    i = this.Config.TimeExistAfterDead * ONE_SECOND) > TimerSystem_1.MIN_TIME ? TimerSystem_1
                .TimerSystem.Delay(() => {
                    EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t,
                        "[SceneCharacterWaterEffect.StopEffect]", !0)
                }, i) : TimerSystem_1.TimerSystem.Next(() => {
                    EffectSystem_1.EffectSystem.StopEffectById(t, "[SceneCharacterWaterEffect.StopEffect]", !0)
                })), this.Handle = 0, EffectSystem_1.EffectSystem.IsValid(this.AudioEffectHandle) && EffectSystem_1
            .EffectSystem.StopEffectById(this.AudioEffectHandle, "[SceneCharacterWaterEffect.StopEffect]", !0), this
            .AudioEffectHandle = 0
    }
    SpawnEffect(t, i, e, s) {
        EffectSystem_1.EffectSystem.IsValid(this.Handle) && this.HandlePath === t || (this.StopEffect(), !t) || this
            .IsBlackWave || !this.EIData || this.FindNoWaterPhysicalMaterial || !s && this.EIData.CapsuleToBlock <
            this.EIData.CapsuleToWater || (this.EmptyUeTransform.SetLocation(e.ToUeVector()), this.Handle =
                EffectSystem_1.EffectSystem.SpawnEffect(this.Owner, this.EmptyUeTransform, t.ToAssetPathName(),
                    "[SceneCharacterWaterEffect.SpawnEffect]", new EffectContext_1.EffectContext(void 0, this
                    .Owner), 0), EffectSystem_1.EffectSystem.FreezeHandle(this.Handle, !0), EffectSystem_1
                .EffectSystem.IsValid(this.Handle) && (this.HandlePath = t), i && 0 < (s = i.ToAssetPathName())
                .length && (this.AudioEffectHandle = EffectSystem_1.EffectSystem.SpawnEffect(this.Owner, this
                    .EmptyUeTransform, s, "[SceneCharacterWaterEffect.SpawnEffect(Audio)]", new EffectContext_1
                    .EffectContext(void 0, this.Owner), 0)))
    }
    SpawnFallEffect(t, i, e, s) {
        if (!t || this.IsBlackWave || this.FindNoWaterPhysicalMaterial) return -1;
        var h = this.Owner?.CharacterActorComponent?.Entity?.GetComponent(192);
        if (h) {
            var r = Vector_1.Vector.Create(this.CurrentWaterNormal.X, this.CurrentWaterNormal.Y, -this
                .CurrentWaterNormal.Z);
            if (h.GravityDirect.DotProduct(r) < WATER_NORMAL_DOT_CHECK) return -1;
            if (Math.abs(h.GravityDirect.Z) < 1 - MathCommon_1.MathCommon.ThreshPointOnPlane) return -1
        }
        if (this.IsMotorState && this.VehicleEffect) return this.VehicleEffect.OnFallInWater(e, s), -1;
        this.EmptyUeTransform.SetLocation(e.ToUeVector(!0)), this.EmptyUeTransform.SetRotation(UE.KismetMathLibrary
            .D_MakeRotFromZ(s.ToUeVector(!0))
            .Quaternion());
        r = t.ToAssetPathName(), h = EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World,
            this.EmptyUeTransform, r, "[SceneCharacterWaterEffect.SpawnFallEffect]", new EffectContext_1
            .EffectContext(void 0, this.Owner));
        return i && 0 < (e = i.ToAssetPathName())
            .length && EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World, this
                .EmptyUeTransform, e, "[SceneCharacterWaterEffect.SpawnFallEffect(Audio)]", void 0, 0), h
    }
    OnCharacterFlyOnWater(i, e, s) {
        if (this.IsEnabled && !this.FindNoWaterPhysicalMaterial && !(this.CurrentToWaterHeight > e
                .FlyEffectHeightThreshold)) {
            var h = e.FindFlyEffectAtSpeed(this.VelocityHistory.GetMaxVelocity());
            if (h) {
                var r = this.Owner?.CharacterActorComponent?.Entity?.GetComponent(192);
                if (r) {
                    var a = Vector_1.Vector.Create(this.CurrentWaterNormal.X, this.CurrentWaterNormal.Y, -this
                        .CurrentWaterNormal.Z);
                    if (r.GravityDirect.DotProduct(a) < WATER_NORMAL_DOT_CHECK) return
                }
                var a = Vector_1.Vector.Create(this.CurrentWaterLocation.X + i.X *
                        FLYEFFECT_VELOCITY_XY_OFFSET_SCALE, this.CurrentWaterLocation.Y + i.Y *
                        FLYEFFECT_VELOCITY_XY_OFFSET_SCALE, this.CurrentWaterLocation.Z),
                    f = (!this.RippleSwim && this.Owner && (this.RippleSwim = UE
                            .KuroRenderingRuntimeBPPluginBPLibrary.GetActorOfClass(this.Owner, UE.BP_RippleSwim_C
                                .StaticClass())), this.RippleSwim && 1 !== s ? (f = this.RippleSwim
                            .CurrentRippleCenter.GetSafeNormal(MathCommon_1.MathCommon.SmallNumber), a.X = this
                            .CurrentWaterLocation.X + this.RippleSwim.CurrentRippleCenter.X + (this.IsMotorState ?
                                0 : f.X * this.RippleSwim.PlayerSize * FLYEFFECT_RIPPLEWATER_XY_OFFSET_SCALE), a.Y =
                            this.CurrentWaterLocation.Y + this.RippleSwim.CurrentRippleCenter.Y + (this
                                .IsMotorState ? 0 : f.Y * this.RippleSwim.PlayerSize *
                                FLYEFFECT_RIPPLEWATER_XY_OFFSET_SCALE)) : 1 === s && (a.X = this
                            .CurrentWaterLocation.X + i.X * FLYEFFECT_VELOCITY_XY_OFFSET_SCALE_MOTOR, a.Y = this
                            .CurrentWaterLocation.Y + i.Y * FLYEFFECT_VELOCITY_XY_OFFSET_SCALE_MOTOR), this
                        .ShoreTraceTicker += 1, 3 <= this.ShoreTraceTicker && r && (this.ShoreTraceTicker = 0, (f =
                                a)
                            .AdditionEqual(i.MultiplyEqual(.1)), this.ShoreTraceHandle = this.Q61(f)), Rotator_1
                        .Rotator.Create());
                r && (r = Vector_1.Vector.Create(-r.GravityDirect.X, -r.GravityDirect.Y, -r.GravityDirect.Z),
                        MathUtils_1.MathUtils.LookRotationUpFirst(i, r, f)), f.Yaw = f.Yaw + 90, this
                    .EmptyUeTransform.SetLocation(a.ToUeVector()), this.EmptyUeTransform.SetRotation(f.ToUeRotator()
                        .Quaternion());
                let t = "";
                switch (s) {
                    case 0:
                        h.EffectDataPath && (t = h.EffectDataPath?.ToAssetPathName());
                        break;
                    case 1:
                        t = FLYWATER_MOTOR_SOARING
                }
                if (!EffectSystem_1.EffectSystem.IsValid(this.FlyWaterHandle) || t !== this.FlyWaterEffectPath) {
                    if (EffectSystem_1.EffectSystem.IsValid(this.FlyWaterHandle)) {
                        const o = this.FlyWaterHandle;
                        TimerSystem_1.TimerSystem.Delay(() => {
                            EffectSystem_1.EffectSystem.IsValid(o) && EffectSystem_1.EffectSystem
                                .StopEffectById(o, "[SceneCharacterWaterEffect.StopEffect]", !0)
                        }, ONE_SECOND)
                    }
                    if ("" !== t) {
                        this.FlyWaterHandle = EffectSystem_1.EffectSystem.SpawnEffect(this.Owner, this
                            .EmptyUeTransform, t, "[SceneCharacterWaterEffect.SpawnEffect(FlyWaterEffect)]",
                            new EffectContext_1.EffectContext(void 0, this.Owner), 3);
                        const E = EffectSystem_1.EffectSystem.GetEffectActor(this.FlyWaterHandle);
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderEffect", 83,
                                "WaterEffect Spawn Fly on Water", ["WaterEffectActor", E?.D_K2_GetActorLocation()]),
                            this.FlyWaterEffectPath = t
                    }
                }
                const E = EffectSystem_1.EffectSystem.GetEffectActor(this.FlyWaterHandle);
                if (E && this.IsTraceWater && !this.IsTracedShore) {
                    E.D_K2_SetActorTransform(this.EmptyUeTransform, !1, void 0, !1);
                    i = new EffectParameterNiagara_1.EffectParameterNiagara;
                    i.UserParameterFloat = [], i.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName(
                        "DistanceToWater"), this.CurrentToWaterHeight]);
                    let t = 1;
                    0 < e.FallJumpDepthThreshold && (t = Math.min(.8, this.CurrentWaterDepth / e
                        .FallJumpDepthThreshold)), i.UserParameterFloat.push([FNameUtil_1.FNameUtil
                        .GetDynamicFName("SpriteScale"), t
                    ]), EffectSystem_1.EffectSystem.SetEffectParameterNiagara(this.FlyWaterHandle, i)
                }
            }
        }
    }
    yK0(t, i) {
        if (t.EffectDataPath && !this.IsBlackWave && this.EIData && !this.FindNoWaterPhysicalMaterial) {
            var e = this.Owner;
            if (e) {
                var s = e.Mesh;
                if (s) {
                    var h = e.CharacterActorComponent?.Entity?.GetComponent(192);
                    if (h) {
                        var r = Vector_1.Vector.Create(this.CurrentWaterNormal.X, this.CurrentWaterNormal.Y, -this
                            .CurrentWaterNormal.Z);
                        if (h.GravityDirect.DotProduct(r) < WATER_NORMAL_DOT_CHECK) return;
                        if (Math.abs(h.GravityDirect.Z) < 1 - MathCommon_1.MathCommon.ThreshPointOnPlane) return
                    }
                    this.IsMotorState && this.VehicleEffect || (r = i ? CharacterFootEffectComponent_1
                        .CharacterFootEffectComponent.LeftFootSocketName : CharacterFootEffectComponent_1
                        .CharacterFootEffectComponent.RightFootSocketName, h = s.D_GetSocketLocation(r), i =
                        this.CurrentWaterNormal, s = Vector_1.Vector.Create(h.X, h.Y, this.CurrentWaterLocation
                            .Z), this.EmptyUeTransform.SetLocation(s.ToUeVector(!0)), this.EmptyUeTransform
                        .SetRotation(UE.KismetMathLibrary.D_MakeRotFromZ(i.ToUeVector(!0))
                            .Quaternion()), r = t.EffectDataPath.ToAssetPathName(), EffectSystem_1.EffectSystem
                        .SpawnUnloopedEffect(GlobalData_1.GlobalData.World, this.EmptyUeTransform, r,
                            "[SceneCharacterWaterEffect.TrySpawnShallowMoveFootSplash]", new EffectContext_1
                            .EffectContext(void 0, e)), t.AudioEffectDataPath && 0 < (h = t.AudioEffectDataPath
                            .ToAssetPathName())
                        .length && EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData
                            .World, this.EmptyUeTransform, h,
                            "[SceneCharacterWaterEffect.TrySpawnShallowMoveFootSplash(Audio)]", void 0, 0))
                }
            }
        }
    }
    Q61(t) {
        var i = this.Owner?.CharacterActorComponent?.Entity?.GetComponent(192),
            e = Vector_1.Vector.Create(-FLYEFFECT_SHORE_TRACE_START_OFFSET * i.GravityDirect.X + t.X, -
                FLYEFFECT_SHORE_TRACE_START_OFFSET * i.GravityDirect.Y + t.Y, -FLYEFFECT_SHORE_TRACE_START_OFFSET *
                i.GravityDirect.Z + t.Z),
            i = Vector_1.Vector.Create(-FLYEFFECT_SHORE_TRACE_END_OFFSET * i.GravityDirect.X + t.X, -
                FLYEFFECT_SHORE_TRACE_END_OFFSET * i.GravityDirect.Y + t.Y, -FLYEFFECT_SHORE_TRACE_END_OFFSET * i
                .GravityDirect.Z + t.Z);
        return TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.ShoreTraceElement, e),
            TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.ShoreTraceElement, i), TraceElementCommon_1
            .TraceElementCommon.AsyncSphereTrace(this.ShoreTraceElement, "WaterEffect_ShoreTrace", this
                .ShoreTraceDelegate)
    }
}
exports.SceneCharacterWaterEffect = SceneCharacterWaterEffect;
//# sourceMappingURL=SceneCharacterWaterEffect.js.map
