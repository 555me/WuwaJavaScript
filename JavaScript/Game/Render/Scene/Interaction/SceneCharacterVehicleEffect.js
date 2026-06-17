"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneCharacterVehicleEffect = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EffectContext_1 = require("../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    MOTOR_DANQI =
    "/Game/Aki/Effect/DataAsset/Niagara/Common/Water/DA_Fx_SI3_Water_Moto_Danqi.DA_Fx_SI3_Water_Moto_Danqi",
    MOTOR_PUTONG =
    "/Game/Aki/Effect/DataAsset/Niagara/Common/Water/DA_Fx_SI3_Water_Moto_Putong.DA_Fx_SI3_Water_Moto_Putong",
    MOTOR_SHACHEN = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Moto_ShaChen.DA_Fx_Sl3_Moto_ShaChen",
    MOTOR_FALL_IN =
    "/Game/Aki/Effect/DataAsset/Niagara/Common/Water/DA_Fx_SI3_Water_Moto_Fall.DA_Fx_SI3_Water_Moto_Fall",
    MOTOR_SCREEN = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Motuo_Screen01.DA_Fx_Sl3_Motuo_Screen01",
    ICE_DQ = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Moto_Ice_DQ.DA_Fx_Sl3_Moto_Ice_DQ",
    ICE_PT = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Moto_Ice_PT.DA_Fx_Sl3_Moto_Ice_PT",
    ICE_SP_L = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Moto_Ice_SP_L.DA_Fx_Sl3_Moto_Ice_SP_L",
    ICE_SP_R = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Moto_Ice_SP_R.DA_Fx_Sl3_Moto_Ice_SP_R",
    ICE_ST = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Moto_Ice_ST.DA_Fx_Sl3_Moto_Ice_ST",
    SNOW_DQ = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Moto_Snow_DQ.DA_Fx_Sl3_Moto_Snow_DQ",
    SNOW_PT = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Moto_Snow_PT.DA_Fx_Sl3_Moto_Snow_PT",
    SNOW_SP_L = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Moto_Snow_SP_L.DA_Fx_Sl3_Moto_Snow_SP_L",
    SNOW_SP_R = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Moto_Snow_SP_R.DA_Fx_Sl3_Moto_Snow_SP_R",
    SNOW_ST = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Moto_Snow_ST.DA_Fx_Sl3_Moto_Snow_ST",
    MOTOR_LIGHT_RAIL =
    "/Game/Aki/Effect/EffectGroup/BigWorld/3_3AnYuan/DA_Fx_Group_Sl2_AY_Glg_MT.DA_Fx_Group_Sl2_AY_Glg_MT",
    MOTOR_XU_ZHI_CUBE =
    "/Game/Aki/Effect/EffectGroup/BigWorld/3_3AnYuan/DA_Fx_SI2_Group_AY_3_3_Motuo_Trail.DA_Fx_SI2_Group_AY_3_3_Motuo_Trail",
    MOTOR_EFFECT_SPEED_CLAMP = 100;
class SceneCharacterVehicleEffect {
    constructor() {
        this.Owner = void 0, this.IsReady = !1, this.IsEnabled = !1, this.MotorAttachHandle = 0, this
            .MotorAttachHandlePath = "", this.MotorScreenHandle = 0, this.MotorScreenHandlePath = "", this
            .CacheMaxSpeed = 0, this.EmptyUeTransform = new UE.TransformDouble, this.IsMotorState = !1, this
            .FindNoWaterPhysicalMaterial = !1, this.IsVehicleWaterState = !1, this.IsBlackWave = !1, this.EnviData =
            void 0
    }
    Start(t) {
        t && (this.Owner = t, this.IsReady = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("RenderEffect", 83,
            "VehicleEffect Start", ["Owner", t.GetName()])
    }
    Enable() {
        this.IsReady && (this.IsEnabled = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("RenderEffect", 83,
            "WaterEffect Enabled", ["Owner", this.Owner.GetName()])
    }
    Disable() {
        this.IsEnabled && (EffectSystem_1.EffectSystem.IsValid(this.MotorAttachHandle) && (EffectSystem_1
                .EffectSystem.StopEffectById(this.MotorAttachHandle, "[SceneCharacterWaterEffect.Disable]", !0),
                this.MotorAttachHandle = 0), EffectSystem_1.EffectSystem.IsValid(this.MotorScreenHandle) && (
                EffectSystem_1.EffectSystem.StopEffectById(this.MotorScreenHandle,
                    "[SceneCharacterWaterEffect.Disable]", !0), this.MotorScreenHandle = 0), this
            .MotorAttachHandlePath = "", this.MotorScreenHandlePath = "", this.IsEnabled = !1, Log_1.Log
            .CheckInfo()) && Log_1.Log.Info("RenderEffect", 83, "WaterEffect Disabled", ["Owner", this.Owner
            .GetName()
        ])
    }
    Tick() {
        !this.IsEnabled || this.IsVehicleWaterState || this.MotorAttachHandlePath !== MOTOR_PUTONG && this
            .MotorAttachHandlePath !== MOTOR_DANQI || this.StopMotorAttachEffect()
    }
    SetStateInWaterEnviData(t) {
        this.IsEnabled && t && (this.EnviData = t, this.IsMotorState && ((this.Owner.CharacterActorComponent?.Entity
                ?.GetComponent(221))
            ?.HasTag(232903598) ? this.FindNoWaterPhysicalMaterial || this.SpawnMotorAttachEffect(
                MOTOR_DANQI) : this.CacheMaxSpeed > MOTOR_EFFECT_SPEED_CLAMP ? this
            .FindNoWaterPhysicalMaterial || this.SpawnMotorAttachEffect(MOTOR_PUTONG) : this
            .StopMotorAttachEffect()), t = this.GetScreenEffectPath(t), this.UpdateMotorScreenEffect(t))
    }
    UpdateVehicleEffectData(t, e, _, i) {
        this.IsEnabled && t && this.Owner && (this.IsMotorState = e, this.CacheMaxSpeed = _, this.IsBlackWave = i,
            e = this.Owner.CharacterActorComponent?.Entity?.GetComponent(221), _ = this.GetAttachEffectPath(t),
            this.IsMotorState && !e?.HasTag(1566606455) && "" !== _ && this.CacheMaxSpeed >
            MOTOR_EFFECT_SPEED_CLAMP && !t.bInWater ? this.SpawnMotorAttachEffect(_) : this
            .IsPlayingAttachEffectButNotWater() && this.StopMotorAttachEffect(), this
            .FindNoWaterPhysicalMaterial = t.HitPhysicMaterialArray.Contains("DynamicWater"), i = this
            .GetScreenEffectPath(t), this.UpdateMotorScreenEffect(i))
    }
    OnFallInWater(t, e) {
        this.IsEnabled && (Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderEffect", 83,
            "VehicleEffect Spawn Fall In Water", ["Owner", this.Owner.GetName()], ["vel", this
                .CacheMaxSpeed]), this.SpawnFallEffect(t, e))
    }
    StopMotorAttachEffect() {
        var t = this.MotorAttachHandle;
        t && EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1
            .EffectSystem.StopEffectById(t, "[SceneCharacterWaterEffect.StopMotorAttachEffect]", !1), this
            .MotorAttachHandle = 0, this.MotorAttachHandlePath = ""
    }
    StopMotorScreenEffect() {
        const t = this.MotorScreenHandle;
        t && EffectSystem_1.EffectSystem.IsValid(t) && TimerSystem_1.TimerSystem.Delay(() => {
            EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t,
                "[SceneCharacterVehicleEffect.StopMotorScreenEffect]", !1)
        }, TimerSystem_1.MIN_TIME), this.MotorScreenHandle = 0, this.MotorScreenHandlePath = ""
    }
    SpawnMotorAttachEffect(t) {
        var e, _;
        this.IsBlackWave || this.CacheMaxSpeed < MOTOR_EFFECT_SPEED_CLAMP || !this.Owner || EffectSystem_1
            .EffectSystem.IsValid(this.MotorAttachHandle) && this.MotorAttachHandlePath === t || (this
                .StopMotorAttachEffect(), this.MotorAttachHandle = EffectSystem_1.EffectSystem.SpawnEffect(this
                    .Owner, this.EmptyUeTransform, t, "[SceneCharacterWaterEffect.SpawnMotorAttachEffect]",
                    new EffectContext_1.EffectContext(void 0, this.Owner), 0), EffectSystem_1.EffectSystem.IsValid(
                    this.MotorAttachHandle) && ((e = EffectSystem_1.EffectSystem.GetEffectActor(this
                        .MotorAttachHandle))
                    ?.K2_AttachToActor(this.Owner, void 0, 2, 2, 2, !1), (_ = new UE.TransformDouble)
                    .SetLocation(new UE.VectorDouble(0, 0, -80)), e?.D_K2_SetActorRelativeTransform(_, !1, void 0, !
                        0), this.MotorAttachHandlePath = t))
    }
    GetScreenEffectPath(t) {
        var e;
        return this.Owner && this.IsMotorState && (e = this.Owner.CharacterActorComponent?.Entity?.GetComponent(
                221))
            ?.HasTag(232903598) && t.bInWater && !this.FindNoWaterPhysicalMaterial && !e?.HasTag(-1921814084) ?
            MOTOR_SCREEN : ""
    }
    UpdateMotorScreenEffect(t) {
        "" === (t = this.IsBlackWave || this.CacheMaxSpeed < MOTOR_EFFECT_SPEED_CLAMP || !this.Owner ? "" : t) ?
        EffectSystem_1.EffectSystem.IsValid(this.MotorScreenHandle) && this.StopMotorScreenEffect(): EffectSystem_1
            .EffectSystem.IsValid(this.MotorScreenHandle) && this.MotorScreenHandlePath === t || (this
                .StopMotorScreenEffect(), this.MotorScreenHandle = EffectSystem_1.EffectSystem.SpawnEffect(this
                    .Owner, this.EmptyUeTransform, t, "[SceneCharacterVehicleEffect.UpdateMotorScreenEffect]",
                    new EffectContext_1.EffectContext(void 0, this.Owner), 0), EffectSystem_1.EffectSystem.IsValid(
                    this.MotorScreenHandle) && (EffectSystem_1.EffectSystem.GetEffectActor(this.MotorScreenHandle)
                    ?.K2_AttachToActor(this.Owner, void 0, 2, 2, 2, !1), this.MotorScreenHandlePath = t))
    }
    SpawnFallEffect(t, e) {
        return this.FindNoWaterPhysicalMaterial ? -1 : (this.EmptyUeTransform.SetLocation(t.ToUeVector(!0)), this
            .EmptyUeTransform.SetRotation(UE.KismetMathLibrary.D_MakeRotFromZ(e.ToUeVector(!0))
                .Quaternion()), EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World,
                this.EmptyUeTransform, MOTOR_FALL_IN, "[SceneCharacterVehicleEffect.SpawnFallEffect]",
                new EffectContext_1.EffectContext(void 0, this.Owner)))
    }
    GetAttachEffectPath(t) {
        let e = "";
        var _;
        return !t.HitPhysicMaterialArray.Contains("DirtLand") && !t.HitPhysicMaterialArray.Contains("SoilLand") || t
            .HitPhysicMaterialArray.Contains("Highway") || (e = MOTOR_SHACHEN), this.Owner && (t
                .HitPhysicMaterialArray.Contains("SnowLand") || t.HitPhysicMaterialArray.Contains(
                    "PM_LandThickSnow") ? (_ = this.Owner.CharacterActorComponent?.Entity?.GetComponent(221), e = _
                    ?.HasTag(232903598) ? SNOW_DQ : SNOW_PT, _?.HasTag(2003525802) && (e = this.DriftingLift() ?
                        SNOW_SP_L : SNOW_SP_R), _?.HasTag(-1260861532) && (e = SNOW_ST)) : t.HitTagArray.Contains(
                    "ObjTrail") && (_ = this.Owner.CharacterActorComponent?.Entity?.GetComponent(221), e = _
                    ?.HasTag(232903598) ? ICE_DQ : ICE_PT, _?.HasTag(2003525802) && (e = this.DriftingLift() ?
                        ICE_SP_L : ICE_SP_R), _?.HasTag(-1260861532)) && (e = ICE_ST), t.HitPhysicMaterialArray
                .Contains("LightRail") ? e = MOTOR_LIGHT_RAIL : t.HitPhysicMaterialArray.Contains("XuZhiCube") && (
                    e = MOTOR_XU_ZHI_CUBE)), e
    }
    IsPlayingAttachEffectButNotWater() {
        return "" !== this.MotorAttachHandlePath && this.MotorAttachHandlePath !== MOTOR_PUTONG && this
            .MotorAttachHandlePath !== MOTOR_DANQI
    }
    DriftingLift() {
        return this.Owner.K2_GetActorRotation()
            .Roll < 0
    }
}
exports.SceneCharacterVehicleEffect = SceneCharacterVehicleEffect;
//# sourceMappingURL=SceneCharacterVehicleEffect.js.map
