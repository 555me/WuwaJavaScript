"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PilotThrowCamera = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    AUDIO_EVENT_Y = "play_npc_zhipaojubi_elevation_y",
    AUDIO_EVENT_X = "play_npc_zhipaojubi_rotate_x",
    AUDIO_EVENT_LIMIE = "play_npc_zhipaojubi_limit",
    LERP_DURATION = .15,
    FEEDBACK_NAME = "TieyuThrow";
class PilotThrowCamera {
    constructor() {
        this.BL0 = void 0, this.Ic = void 0, this.Tae = void 0, this.Nce = void 0, this.EKm = void 0, this.c$o =
            void 0, this.yLe = void 0, this.Lz = Vector_1.Vector.Create(), this.Gue = Rotator_1.Rotator.Create(),
            this.EPn = Rotator_1.Rotator.Create(), this.Adc = Rotator_1.Rotator.Create(), this.IKm = LERP_DURATION,
            this.mUo = 0, this.dUo = 0, this.Oef = 0, this.wZd = void 0, this.bFf = -1, this.RFf = -1, this.LFf = !
            1, this.hhg = !1, this.TKm = 0, this.bKm = .5, this.RKm = !1
    }
    OnInit(t, i) {
        this.BL0 = i, this.Ic = t, this.Eme(), ControllerHolder_1.ControllerHolder.GamepadController
            .TryAddFeedbackReason("PilotThrow", FEEDBACK_NAME)
    }
    Update(t) {
        var i, s;
        this.RKm ? ControllerHolder_1.ControllerHolder.PilotThrowController.NeedKeepCameraAndUi ? this.Nce?.Valid ?
            ([this.mUo, this.dUo] = this.Nce.GetCameraInput(), 0 !== this.mUo && -1 === this.bFf ? (this.bFf =
                    AudioSystem_1.AudioSystem.PostEvent(AUDIO_EVENT_Y), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "Camera", 31, "[PilotThrowCamera] PostEvent AUDIO_EVENT_Y")) : 0 === this.mUo && -1 !== this
                .bFf && (AudioSystem_1.AudioSystem.ExecuteAction(this.bFf, 0), Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("Camera", 31, "[PilotThrowCamera] Stop AUDIO_EVENT_Y"), this.bFf = -1), 0 !== this.dUo &&
                -1 === this.RFf ? (this.RFf = AudioSystem_1.AudioSystem.PostEvent(AUDIO_EVENT_X), Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("Camera", 31, "[PilotThrowCamera] PostEvent AUDIO_EVENT_X")) :
                0 === this.dUo && -1 !== this.RFf && (AudioSystem_1.AudioSystem.ExecuteAction(this.RFf, 0), Log_1
                    .Log.CheckDebug() && Log_1.Log.Debug("Camera", 31, "[PilotThrowCamera] Stop AUDIO_EVENT_X"),
                    this.RFf = -1), this.Nlh() ? (this.mUo *= ModelManager_1.ModelManager.PilotThrowModel.Setting
                    .手柄移动系数.X, this.dUo *= ModelManager_1.ModelManager.PilotThrowModel.Setting.手柄移动系数.Y) : this
                .eut() ? (this.mUo *= ModelManager_1.ModelManager.PilotThrowModel.Setting.触屏移动系数.X, this.dUo *=
                    ModelManager_1.ModelManager.PilotThrowModel.Setting.触屏移动系数.Y) : Info_1.Info.IsInKeyBoard() && (
                    this.mUo *= ModelManager_1.ModelManager.CharacterModel.SelfCenteredTimeDilation, this.dUo *=
                    ModelManager_1.ModelManager.CharacterModel.SelfCenteredTimeDilation, this.mUo /= 60, this.dUo /=
                    60, this.mUo *= ModelManager_1.ModelManager.PilotThrowModel.Setting.PC移动系数.X, this.dUo *=
                    ModelManager_1.ModelManager.PilotThrowModel.Setting.PC移动系数.Y), MathUtils_1.MathUtils
                .IsNearlyZero(this.mUo) && MathUtils_1.MathUtils.IsNearlyZero(this.dUo) ? MathUtils_1.MathUtils
                .IsNearlyZero(this.mUo) && MathUtils_1.MathUtils.IsNearlyZero(this.dUo) && this.IKm >=
                LERP_DURATION && (this.EPn.Yaw > this.Adc.Yaw + this.yLe.MaxYawAngleDelta ? (this.EPn.Yaw = this.Adc
                        .Yaw + this.yLe.MaxYawAngleDelta, this.IKm = 0) : this.EPn.Yaw < this.Adc.Yaw - this.yLe
                    .MaxYawAngleDelta && (this.EPn.Yaw = this.Adc.Yaw - this.yLe.MaxYawAngleDelta, this.IKm = 0)) :
                (this.IKm = 0, this.EPn.Yaw += this.mUo, this.EPn.Pitch -= this.dUo, this.EPn.Yaw = MathUtils_1
                    .MathUtils.Clamp(this.EPn.Yaw, this.Adc.Yaw - (this.yLe.MaxYawAngleDelta + this.Oef), this.Adc
                        .Yaw + (this.yLe.MaxYawAngleDelta + this.Oef)), this.EPn.Pitch = MathUtils_1.MathUtils
                    .Clamp(this.EPn.Pitch, this.yLe.MinPitchAngle, this.yLe.MaxPitchAngle)), this.Gue.Yaw > this.Adc
                .Yaw + this.yLe.MaxYawAngleDelta && !this.LFf && (this.LFf = !0, AudioSystem_1.AudioSystem
                    .PostEvent(AUDIO_EVENT_LIMIE), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Camera", 31,
                    "[PilotThrowCamera] PostEvent AUDIO_EVENT_LIMIE"), this.Gue.Yaw < this.Adc.Yaw - this.yLe
                .MaxYawAngleDelta && !this.LFf && (this.LFf = !0, AudioSystem_1.AudioSystem.PostEvent(
                    AUDIO_EVENT_LIMIE), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Camera", 31,
                    "[PilotThrowCamera] PostEvent AUDIO_EVENT_LIMIE"), this.IKm > LERP_DURATION ? (this.hhg && (this
                    .hhg = !1, ControllerHolder_1.ControllerHolder.GamepadController.StopKuroForceFeedback(
                        ModelManager_1.ModelManager.PilotThrowModel.Setting.手柄震动配置, FNameUtil_1.FNameUtil
                        .GetDynamicFName("PilotThrowCamera"))), this.Ic.D_K2_SetActorLocationAndRotation(this
                    .EKm.CameraLocation.ToUeVector(), this.EKm.CameraRotation.ToUeRotator(), !1, void 0, !0)) : (
                    this.IKm += t, !this.hhg && this.Nlh() ? (this.hhg = !0, ControllerHolder_1.ControllerHolder
                        .GamepadController.PlayKuroForceFeedback(ModelManager_1.ModelManager.PilotThrowModel.Setting
                            .手柄震动配置, FNameUtil_1.FNameUtil.GetDynamicFName("PilotThrowCamera"), !0, !1, !1,
                            "PilotThrowCamera")) : this.hhg && !this.Nlh() && (this.hhg = !1, ControllerHolder_1
                        .ControllerHolder.GamepadController.StopKuroForceFeedback(ModelManager_1.ModelManager
                            .PilotThrowModel.Setting.手柄震动配置, FNameUtil_1.FNameUtil.GetDynamicFName(
                                "PilotThrowCamera"))), s = Rotator_1.Rotator.Create(), Rotator_1.Rotator.Lerp(this
                        .Gue, this.EPn, MathUtils_1.MathUtils.Clamp(this.IKm / LERP_DURATION, 0, 1), s), this.Gue
                    .DeepCopy(s), this.EKm?.SetRotation(s.ToUeRotator()), this.Ic.D_K2_SetActorLocationAndRotation(
                        this.EKm.CameraLocation.ToUeVector(), this.EKm.CameraRotation.ToUeRotator(), !1, void 0, !0
                        ), this.Gue.Yaw <= this.Adc.Yaw + this.yLe.MaxYawAngleDelta && this.Gue.Yaw >= this.Adc
                    .Yaw - this.yLe.MaxYawAngleDelta && this.LFf && (this.LFf = !1, Log_1.Log.CheckDebug()) && Log_1
                    .Log.Debug("Camera", 31, "[PilotThrowCamera] Reset PlayedAudioEventLimit"), this.wZd && this.wZd
                    .Valid && (s = this.EKm.CameraRotation.ToUeRotator(), i = ModelManager_1.ModelManager
                        .PilotThrowModel.Setting.铁驭旋转偏移, s = new UE.Rotator(s.Pitch, s.Yaw + i, 0), this.wZd
                        .GetComponent(1)
                        ?.SetActorRotation(s)))) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 31,
                "[PilotThrowCamera] Update InputComp is undefined") : this.BL0.FightCamera.LogicComponent
            .ExitSpecialGameplayCamera() : this.wKm(t)
    }
    OnDestroy() {
        this.Tae = void 0, this.Nce = void 0, this.EKm?.SetRotation(this.Gue.ToUeRotator()), ControllerHolder_1
            .ControllerHolder.GamepadController.RemoveFeedbackReason("PilotThrow"), ControllerHolder_1
            .ControllerHolder.GamepadController.StopKuroForceFeedback(ModelManager_1.ModelManager.PilotThrowModel
                .Setting.手柄震动配置, FNameUtil_1.FNameUtil.GetDynamicFName("PilotThrowCamera")), -1 !== this.RFf && (
                AudioSystem_1.AudioSystem.ExecuteAction(this.RFf, 0), this.RFf = -1), -1 !== this.bFf && (
                AudioSystem_1.AudioSystem.ExecuteAction(this.bFf, 0), this.bFf = -1)
    }
    Eme() {
        var t, i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        i?.Valid ? (this.Tae = i.Entity?.GetComponent(3)
                ?.Actor, this.Tae instanceof TsBaseCharacter_1.default ? (this.Nce = i.Entity?.GetComponent(69),
                    this.Nce || Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 31,
                        "[PilotThrowCamera] OnInitInternal InputComp is undefined"), this.EKm = this.BL0.FightCamera
                    ?.LogicComponent, this.EKm ? (i = ModelManager_1.ModelManager.PilotThrowModel
                        ?.GetCurrentInteractHookPoint()) ? (i = ModelManager_1.ModelManager.CreatureModel
                        .GetEntityByPbDataId(i)
                        ?.Entity)
                    ?.Valid ? (this.c$o = i.GetComponent(1)
                        ?.Owner, this.c$o?.IsValid() ? (this.yLe = i.GetComponent(92)
                            ?.GetHookInteractConfig(), this.yLe ? (t = ModelManager_1.ModelManager.PilotThrowModel
                                .GetCurrentTitanEntityId(), this.wZd = ModelManager_1.ModelManager.CreatureModel
                                .GetEntityByPbDataId(t)
                                ?.Entity, this.Oef = ModelManager_1.ModelManager.PilotThrowModel.Setting.边缘超出角度,
                                this.Gue.DeepCopy(this.EKm.CameraRotation), this.Lz.DeepCopy(this.EKm
                                    .CameraLocation), this.Ic?.D_K2_SetActorLocationAndRotation(this.Lz
                                .ToUeVector(), this.Gue.ToUeRotator(), !1, void 0, !0), this.Ic.CameraComponent
                                ?.SetFieldOfView(this.EKm.Fov), ModelManager_1.ModelManager.PilotThrowModel
                                .ForceLookDir ? (ModelManager_1.ModelManager.PilotThrowModel.ForceLookDir.Rotation(
                                        this.EPn), ModelManager_1.ModelManager.PilotThrowModel.ForceLookDir =
                                    void 0) : (t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(i
                                        .GetComponent(0)
                                        .GetPbDataId())
                                    .Transform.Rot, i = Rotator_1.Rotator.Create(t?.Y ?? 0, t?.Z ?? 0, t?.X ?? 0),
                                    this.EPn.DeepCopy(i)), this.EPn.Pitch = this.yLe.DefaultPitchAngle, this.bKm =
                                ModelManager_1.ModelManager.PilotThrowModel.Setting.启动镜头插值) : Log_1.Log
                        .CheckError() && Log_1.Log.Error("Camera", 31,
                                "[PilotThrowCamera] OnInitInternal TitanHookConfig is undefined")) : Log_1.Log
                        .CheckError() && Log_1.Log.Error("Camera", 31,
                            "[PilotThrowCamera] OnInitInternal TitanActor is invalid")) : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("Camera", 31, "[PilotThrowCamera] OnInitInternal hookEntity is invalid") : Log_1
                    .Log.CheckError() && Log_1.Log.Error("Camera", 31,
                        "[PilotThrowCamera] OnInitInternal hookEntityId is undefined") : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("Camera", 31,
                        "[PilotThrowCamera] OnInitInternal FightCameraLogicComponent is undefined")) : Log_1.Log
                .CheckError() && Log_1.Log.Error("Camera", 31,
                    "[PilotThrowCamera] OnInitInternal character is not TsBaseCharacter")) : Log_1.Log
        .CheckError() && Log_1.Log.Error("Camera", 31, "[PilotThrowCamera] OnInitInternal curEntity is invalid")
    }
    wKm(t) {
        this.Ic?.IsValid() && (this.TKm < this.bKm ? (this.TKm += t, t = Math.min(this.TKm / this.bKm, 1), Rotator_1
            .Rotator.Lerp(this.Gue, this.EPn, t, this.Adc), this.EKm?.SetRotation(this.Adc.ToUeRotator()),
            this.Ic.D_K2_SetActorLocationAndRotation(this.EKm.CameraLocation.ToUeVector(), this.EKm
                .CameraRotation.ToUeRotator(), !1, void 0, !0)) : (this.EKm?.SetRotation(this.EPn
            .ToUeRotator()), this.Lz.DeepCopy(this.EKm.CameraLocation), this.Gue.DeepCopy(this.EKm
            .CameraRotation), this.Adc.DeepCopy(this.Gue), this.Ic.D_K2_SetActorLocationAndRotation(this
            .Lz.ToUeVector(), this.Gue.ToUeRotator(), !1, void 0, !0), this.RKm = !0))
    }
    eut() {
        return Info_1.Info.IsInTouch() || Info_1.Info.IsInGamepad() && !!ModelManager_1.ModelManager
            .ControlScreenModel?.IsTouching
    }
    Nlh() {
        return Info_1.Info.IsInGamepad() && !ModelManager_1.ModelManager.ControlScreenModel?.IsTouching
    }
}
exports.PilotThrowCamera = PilotThrowCamera;
//# sourceMappingURL=PilotThrowCamera.js.map
