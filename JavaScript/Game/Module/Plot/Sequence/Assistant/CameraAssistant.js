"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CameraAssistant = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    CameraBlueprintFunctionLibrary_1 = require("../../../../Camera/CameraBlueprintFunctionLibrary"),
    CameraController_1 = require("../../../../Camera/CameraController"),
    Global_1 = require("../../../../Global"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    MovementLockController_1 = require("../../../MovementLock/MovementLockController"),
    UiCameraPostEffectComponent_1 = require("../../../UiCamera/UiCameraComponent/UiCameraPostEffectComponent"),
    UiCameraManager_1 = require("../../../UiCamera/UiCameraManager"),
    SequenceDefine_1 = require("../SequenceDefine"),
    SeqBaseAssistant_1 = require("./SeqBaseAssistant");
class CameraAssistant extends SeqBaseAssistant_1.SeqBaseAssistant {
    constructor() {
        super(...arguments), this.aio = !1, this.dYs = void 0, this.CYs = void 0, this.pYi = new Map, this.GYm = void 0
    }
    PreAllPlay() {
        var e, r, o, t;
        this.Model.IsViewTargetControl && (0 < (e = this.Model.SequenceData.相机过渡时间) && (t = ModelManager_1.ModelManager.CameraModel.SequenceCamera.DisplayComponent.CineCamera.GetCineCameraComponent(), this.Model.SequenceData.约束宽高比 ? t.bConstrainAspectRatio || (o = (0, puerts_1.$ref)(0), r = (0, puerts_1.$ref)(0), Global_1.Global.CharacterController.GetViewportSize(o, r), o = (0, puerts_1.$unref)(o) / (0, puerts_1.$unref)(r), t.bConstrainAspectRatio = !0, t.Filmback.SensorWidth = t.Filmback.SensorHeight * o) : t.bConstrainAspectRatio && ControllerHolder_1.ControllerHolder.PlotController.ManualAdaptAspectRatio(e * CommonDefine_1.MILLIONSECOND_PER_SECOND)), r = this.Model.SequenceData.CameraBlendInTime, (o = CameraController_1.CameraController.SequenceCamera.GetComponent(10))?.GetIsInCinematic() && o?.GetIfNeedWaitInPlot() && o.StopSequence(), CameraController_1.CameraController.EnterCameraMode(1, r), this.aio = !0, this.Model.SequenceData.IsEnableDynamicStreamingSource && (this.GYm = ActorSystem_1.ActorSystem.Spawn(UE.BP_KuroStreamingSourceProxy_Seq_C.StaticClass(), new UE.TransformDouble, void 0), ControllerHolder_1.ControllerHolder.GameModeController?.SwitchStreamingSource(this.GYm, !1, !1, 2)), ModelManager_1.ModelManager.PlotModel.PlotConfig.IsPreStreaming) && (this.dYs || (this.dYs = ActorSystem_1.ActorSystem.Spawn(UE.BP_StreamingSourceActor_C.StaticClass(), new UE.TransformDouble, void 0)), this.CYs || (this.CYs = ActorSystem_1.ActorSystem.Spawn(UE.BP_StreamingSourceActor_C.StaticClass(), new UE.TransformDouble, void 0), t = ModelManager_1.ModelManager.CameraModel.SequenceCamera.DisplayComponent.CineCamera, this.CYs.K2_AttachToActor(t, void 0, 2, 1, 1, !1)))
    }
    PreEachPlay() {
        var e = UE.NewArray(UE.Actor),
            r = ModelManager_1.ModelManager.CameraModel.SequenceCamera.DisplayComponent.CineCamera;
        (this.Model.SequenceData.相机过渡时间 <= 0 || 0 !== this.Model.SubSeqIndex) && r.ResetSeqCineCamSetting(), e.Add(r), this.Model.CurLevelSeqActor.SetBindingByTag(SequenceDefine_1.CAMERA_TAG, e, !1, !0), CameraController_1.CameraController.SequenceCamera.DisplayComponent.CineCamera.D_K2_SetActorTransform(ModelManager_1.ModelManager.CameraModel.CameraTransform, !1, void 0, !0), this.GYm?.IsValid() && ((r = UE.NewArray(UE.Actor)).Add(this.GYm), this.Model.CurLevelSeqActor.SetBindingByTag(SequenceDefine_1.SeqStreamingSourceProxy_TAG, r, !1, !0))
    }
    EachStop() {}
    AllStop() {
        var e, r, o;
        this.Model.IsViewTargetControl && !this.Model.IsSeamless && (this.Model.Config.KeepCamera ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情Seq结束时相机状态: KeepCamera"), this.aio = !1, (o = ModelManager_1.ModelManager.CameraModel).SaveSeqCamera(), (o = o.GetSavedSeqCameraThings()) || Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "读取Sequence相机信息时，信息不存在"), (e = UiCameraManager_1.UiCameraManager.Get()).SetWorldLocation(o.CameraLocation), e.SetWorldRotation(o.CameraRotation), (r = e.GetUiCameraComponent(UiCameraPostEffectComponent_1.UiCameraPostEffectComponent)).SetCameraAperture(o.CurrentAperture), r.SetCameraFocalDistance(o.FocusSettings.ManualFocusDistance), r.SetCameraFieldOfView(o.FieldOfView), CameraController_1.CameraController.ExitCameraMode(1), e.Enter()) : (ModelManager_1.ModelManager.CameraModel.SequenceCamera.DisplayComponent.CineCamera.LookatTrackingSettings.bEnableLookAtTracking = !1, this.Model.Config.ResetCamera ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情Seq结束时相机状态: ResetCamera"), CameraBlueprintFunctionLibrary_1.default.ResetFightCameraPitchAndArmLength()) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情Seq结束时相机状态: 继承seq相机"), (r = CameraController_1.CameraController.SequenceCamera.DisplayComponent.CineCamera.K2_GetActorRotation()).Roll = 0, CameraController_1.CameraController.FightCamera.LogicComponent.SetRotation(r)), o = this.Model.SequenceData.CameraBlendOutTime, this.aio = !1, 0 === o && ControllerHolder_1.ControllerHolder.SequenceController.DisableMotionBlurAwhile(), CameraController_1.CameraController.ExitCameraMode(1, o, 0, 0)))
    }
    async AllStopPromise() {
        return ModelManager_1.ModelManager.SequenceModel?.IsTempEnableDynamicStreamingSource && this.GYm && 2 === MovementLockController_1.MovementLockController.LockMode && await ControllerHolder_1.ControllerHolder.GameModeController?.ResetStreamingSourceAttachment(), !0
    }
    End() {
        if (CameraController_1.CameraController.FightCamera.LogicComponent.ExitCameraGuideAtOnce(), this.dYs && this.dYs.WorldPartitionStreamingSource?.DisableStreamingSource(), this.CYs && this.CYs.WorldPartitionStreamingSource?.DisableStreamingSource(), this.GYm && (ModelManager_1.ModelManager.GameModeModel?.DetachStreamingSourceFromActor(), ActorSystem_1.ActorSystem.Put("CameraAssistant.DestroySeqDynamicStreamingSourceProxy", this.GYm), ModelManager_1.ModelManager.GameModeModel.AttachStreamingSourcesToActor(ControllerHolder_1.ControllerHolder.RoleTriggerController.GetMyRoleTriggerOrUndefined()), MovementLockController_1.MovementLockController.Unlock()), !this.Model.IsSeamless) {
            var e, r;
            this.aio && CameraController_1.CameraController.ExitCameraMode(1), ModelManager_1.ModelManager.CameraModel.SequenceCamera.DisplayComponent.CineCamera.LookatTrackingSettings.bEnableLookAtTracking = !1;
            for ([e, r] of this.pYi) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "清理相机震动", ["path", e]), Global_1.Global.CharacterCameraManager.StopCameraShake(r);
            this.pYi.clear()
        }
    }
    CalcPreloadLocation() {}
    StartCameraShake(e) {
        if (UE.KismetSystemLibrary.IsValidSoftClassReference(e)) {
            const r = e.ToAssetPathName();
            this.pYi.has(r) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "相机震动已存在", ["path", r]) : ResourceSystem_1.ResourceSystem.LoadAsync(r, UE.Class, e => {
                this.Model?.IsPlaying && e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "开始相机震动", ["path", r]), e = Global_1.Global.CharacterCameraManager.StartMatineeCameraShake(e)) && this.pYi.set(r, e)
            })
        }
    }
    StopCameraShake(e) {
        if (UE.KismetSystemLibrary.IsValidSoftClassReference(e)) {
            e = e.ToAssetPathName();
            const r = this.pYi.get(e);
            r && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "停止相机震动", ["path", e]), Global_1.Global.CharacterCameraManager.StopCameraShake(r), this.pYi.delete(e))
        } else {
            for (const [, r] of this.pYi) Global_1.Global.CharacterCameraManager.StopCameraShake(r);
            this.pYi.clear()
        }
    }
}
exports.CameraAssistant = CameraAssistant;
//# sourceMappingURL=CameraAssistant.js.map