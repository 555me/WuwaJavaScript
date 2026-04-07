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
    MOTOR_DANQI = "/Game/Aki/Effect/DataAsset/Niagara/Common/Water/DA_Fx_SI3_Water_Moto_Danqi.DA_Fx_SI3_Water_Moto_Danqi",
    MOTOR_PUTONG = "/Game/Aki/Effect/DataAsset/Niagara/Common/Water/DA_Fx_SI3_Water_Moto_Putong.DA_Fx_SI3_Water_Moto_Putong",
    MOTOR_SHACHEN = "/Game/Aki/Effect/DataAsset/Niagara/Common/Snow/DA_Fx_Sl3_Moto_ShaChen.DA_Fx_Sl3_Moto_ShaChen",
    MOTOR_FALL_IN = "/Game/Aki/Effect/DataAsset/Niagara/Common/Water/DA_Fx_SI3_Water_Moto_Fall.DA_Fx_SI3_Water_Moto_Fall",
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
    MOTOR_LIGHT_RAIL = "/Game/Aki/Effect/EffectGroup/BigWorld/3_3AnYuan/DA_Fx_Group_Sl2_AY_Glg_MT.DA_Fx_Group_Sl2_AY_Glg_MT",
    MOTOR_XU_ZHI_CUBE = "/Game/Aki/Effect/EffectGroup/BigWorld/3_3AnYuan/DA_Fx_SI2_Group_AY_3_3_Motuo_Trail.DA_Fx_SI2_Group_AY_3_3_Motuo_Trail",
    MOTOR_EFFECT_SPEED_CLAMP = 100;
class SceneCharacterVehicleEffect {
    constructor() {
        this.Owner = void 0, this.IsReady = !1, this.IsEnabled = !1, this.MotorAttachHandle = 0, this.MotorAttachHandlePath = "", this.MotorScreenHandle = 0, this.CacheMaxSpeed = 0, this.EmptyUeTransform = new UE.TransformDouble, this.IsMotorState = !1, this.FindNoWaterPhysicalMaterial = !1, this.IsVehicleWaterState = !1, this.IsBlackWave = !1, this.EnviData = void 0
    }
    Start(t) {
        t && (this.Owner = t, this.IsReady = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("RenderEffect", 83, "VehicleEffect Start", ["Owner", t.GetName()])
    }
    Enable() {
        this.IsReady && (this.IsEnabled = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("RenderEffect", 83, "WaterEffect Enabled", ["Owner", this.Owner.GetName()])
    }
    Disable() {
        this.IsEnabled && (EffectSystem_1.EffectSystem.IsValid(this.MotorAttachHandle) && (EffectSystem_1.EffectSystem.StopEffectById(this.MotorAttachHandle, "[SceneCharacterWaterEffect.Disable]", !0), this.MotorAttachHandle = 0), EffectSystem_1.EffectSystem.IsValid(this.MotorScreenHandle) && (EffectSystem_1.EffectSystem.StopEffectById(this.MotorScreenHandle, "[SceneCharacterWaterEffect.Disable]", !0), this.MotorScreenHandle = 0), this.MotorAttachHandlePath = "", this.IsEnabled = !1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("RenderEffect", 83, "WaterEffect Disabled", ["Owner", this.Owner.GetName()])
    }
    Tick() {
        !this.IsEnabled || this.IsVehicleWaterState || this.MotorAttachHandlePath !== MOTOR_PUTONG && this.MotorAttachHandlePath !== MOTOR_DANQI || this.StopMotorAttachEffect()
    }
    SetStateInWaterEnviData(t) {
        this.IsEnabled && t && (this.EnviData = t, this.IsMotorState) && ((this.Owner.CharacterActorComponent?.Entity?.GetComponent(220))?.HasTag(232903598) ? this.FindNoWaterPhysicalMaterial || (this.SpawnMotorAttachEffect(MOTOR_DANQI), this.SpawnMotorScreenEffect()) : this.CacheMaxSpeed > MOTOR_EFFECT_SPEED_CLAMP ? this.FindNoWaterPhysicalMaterial || this.SpawnMotorAttachEffect(MOTOR_PUTONG) : this.StopMotorAttachEffect())
    }
    UpdateVehicleEffectData(t, _, e, a) {
        this.IsEnabled && t && this.Owner && (this.IsMotorState = _, this.CacheMaxSpeed = e, this.IsBlackWave = a, _ = this.Owner.CharacterActorComponent?.Entity?.GetComponent(220), e = this.GetAttachEffectPath(t), this.IsMotorState && !_?.HasTag(1566606455) && "" !== e && this.CacheMaxSpeed > MOTOR_EFFECT_SPEED_CLAMP && !t.bInWater ? this.SpawnMotorAttachEffect(e) : this.IsPlayingAttachEffectButNotWater() && this.StopMotorAttachEffect(), this.IsMotorState && _?.HasTag(232903598) && t.bInWater || EffectSystem_1.EffectSystem.IsValid(this.MotorScreenHandle) && this.StopMotorScreenEffect(), this.FindNoWaterPhysicalMaterial = t.HitPhysicMaterialArray.Contains("DynamicWater"))
    }
    OnFallInWater(t, _) {
        this.IsEnabled && (Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderEffect", 83, "VehicleEffect Spawn Fall In Water", ["Owner", this.Owner.GetName()], ["vel", this.CacheMaxSpeed]), this.SpawnFallEffect(t, _))
    }
    StopMotorAttachEffect() {
        var t = this.MotorAttachHandle;
        t && EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t, "[SceneCharacterWaterEffect.StopMotorAttachEffect]", !1), this.MotorAttachHandle = 0, this.MotorAttachHandlePath = ""
    }
    StopMotorScreenEffect() {
        const t = this.MotorScreenHandle;
        t && EffectSystem_1.EffectSystem.IsValid(t) && TimerSystem_1.TimerSystem.Delay(() => {
            EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t, "[SceneCharacterWaterEffect.StopMotorScreenEffect]", !1)
        }, TimerSystem_1.MIN_TIME), this.MotorScreenHandle = 0
    }
    SpawnMotorAttachEffect(t) {
        var _, e;
        this.IsBlackWave || this.CacheMaxSpeed < MOTOR_EFFECT_SPEED_CLAMP || !this.Owner || EffectSystem_1.EffectSystem.IsValid(this.MotorAttachHandle) && this.MotorAttachHandlePath === t || (this.StopMotorAttachEffect(), this.MotorAttachHandle = EffectSystem_1.EffectSystem.SpawnEffect(this.Owner, this.EmptyUeTransform, t, "[SceneCharacterWaterEffect.SpawnMotorAttachEffect]", new EffectContext_1.EffectContext(void 0, this.Owner), 0), EffectSystem_1.EffectSystem.IsValid(this.MotorAttachHandle) && ((_ = EffectSystem_1.EffectSystem.GetEffectActor(this.MotorAttachHandle))?.K2_AttachToActor(this.Owner, void 0, 2, 2, 2, !1), (e = new UE.TransformDouble).SetLocation(new UE.VectorDouble(0, 0, -80)), _?.D_K2_SetActorRelativeTransform(e, !1, void 0, !0), this.MotorAttachHandlePath = t))
    }
    SpawnMotorScreenEffect() {
        EffectSystem_1.EffectSystem.IsValid(this.MotorScreenHandle) || (this.StopMotorScreenEffect(), this.IsBlackWave) || this.CacheMaxSpeed < MOTOR_EFFECT_SPEED_CLAMP || !this.Owner || (this.MotorScreenHandle = EffectSystem_1.EffectSystem.SpawnEffect(this.Owner, this.EmptyUeTransform, MOTOR_SCREEN, "[SceneCharacterWaterEffect.SpawnMotorAttachEffect]", new EffectContext_1.EffectContext(void 0, this.Owner), 0), EffectSystem_1.EffectSystem.IsValid(this.MotorScreenHandle) && EffectSystem_1.EffectSystem.GetEffectActor(this.MotorScreenHandle)?.K2_AttachToActor(this.Owner, void 0, 2, 2, 2, !1))
    }
    SpawnFallEffect(t, _) {
        return this.FindNoWaterPhysicalMaterial ? -1 : (this.EmptyUeTransform.SetLocation(t.ToUeVector(!0)), this.EmptyUeTransform.SetRotation(UE.KismetMathLibrary.D_MakeRotFromZ(_.ToUeVector(!0)).Quaternion()), EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World, this.EmptyUeTransform, MOTOR_FALL_IN, "[SceneCharacterVehicleEffect.SpawnFallEffect]", new EffectContext_1.EffectContext(void 0, this.Owner)))
    }
    GetAttachEffectPath(t) {
        let _ = "";
        var e;
        return !t.HitPhysicMaterialArray.Contains("DirtLand") && !t.HitPhysicMaterialArray.Contains("SoilLand") || t.HitPhysicMaterialArray.Contains("Highway") || (_ = MOTOR_SHACHEN), this.Owner && (t.HitPhysicMaterialArray.Contains("SnowLand") || t.HitPhysicMaterialArray.Contains("PM_LandThickSnow") ? (e = this.Owner.CharacterActorComponent?.Entity?.GetComponent(220), _ = e?.HasTag(232903598) ? SNOW_DQ : SNOW_PT, e?.HasTag(2003525802) && (_ = this.DriftingLift() ? SNOW_SP_L : SNOW_SP_R), e?.HasTag(-1260861532) && (_ = SNOW_ST)) : t.HitTagArray.Contains("ObjTrail") && (e = this.Owner.CharacterActorComponent?.Entity?.GetComponent(220), _ = e?.HasTag(232903598) ? ICE_DQ : ICE_PT, e?.HasTag(2003525802) && (_ = this.DriftingLift() ? ICE_SP_L : ICE_SP_R), e?.HasTag(-1260861532)) && (_ = ICE_ST), (this.Owner.CharacterActorComponent?.Entity?.GetComponent(220))?.HasTag(342806233) && t.HitPhysicMaterialArray.Contains("LightRail") ? _ = MOTOR_LIGHT_RAIL : t.HitPhysicMaterialArray.Contains("XuZhiCube") && (_ = MOTOR_XU_ZHI_CUBE)), _
    }
    IsPlayingAttachEffectButNotWater() {
        return "" !== this.MotorAttachHandlePath && this.MotorAttachHandlePath !== MOTOR_PUTONG && this.MotorAttachHandlePath !== MOTOR_DANQI
    }
    DriftingLift() {
        return this.Owner.K2_GetActorRotation().Roll < 0
    }
}
exports.SceneCharacterVehicleEffect = SceneCharacterVehicleEffect;
//# sourceMappingURL=SceneCharacterVehicleEffect.js.map