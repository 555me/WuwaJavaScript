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
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    CameraBlueprintFunctionLibrary_1 = require("../../../../Camera/CameraBlueprintFunctionLibrary"),
    CameraController_1 = require("../../../../Camera/CameraController"),
    GameSettingsDefine_1 = require("../../../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../../../GameSettings/GameSettingsManager"),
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
        super(...arguments), this.aio = !1, this.dYs = void 0, this.CYs = void 0, this.pYi = new Map, this.mZm =
            void 0
    }
    PreAllPlay() {
        if (this.Model.IsViewTargetControl) {
            var e = this.Model.SequenceData.相机过渡时间;
            const a = ModelManager_1.ModelManager.CameraModel.MainModel.SequenceCamera.DisplayComponent
                .CineCamera;
            var r = a.GetCineCameraComponent(),
                o = (0 < e && (this.Model.SequenceData.约束宽高比 ? r.bConstrainAspectRatio || (t = (0, puerts_1
                                .$ref)(0), o = (0, puerts_1.$ref)(0), Global_1.Global.CharacterController
                            .GetViewportSize(t, o), t = (0, puerts_1.$unref)(t) / (0, puerts_1.$unref)(o), r
                            .bConstrainAspectRatio = !0, r.Filmback.SensorWidth = r.Filmback.SensorHeight * t) :
                        r.bConstrainAspectRatio && ControllerHolder_1.ControllerHolder.PlotController
                        .ManualAdaptAspectRatio(e * CommonDefine_1.MILLIONSECOND_PER_SECOND)), this.Model
                    .SequenceData.CameraBlendInTime),
                t = CameraController_1.CameraController.MainModel.SequenceCamera.GetComponent(10),
                e = (t?.GetIsInCinematic() && t?.GetIfNeedWaitInPlot() && t.StopSequence(), this.Model
                    .SequenceData.使用UI黑边),
                t = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                    .FlowAdaptation);
            if (e && 0 < o && t && (this.Model.EnablingUiBlend = !0, r.bConstrainAspectRatio = !1,
                    ControllerHolder_1.ControllerHolder.MovieModeController.EnterMovieMode({
                        BlendTime: o
                    }, e => {
                        e || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 74, "进入UI黑边失败"), this.Model
                            .EnablingUiBlend = !1)
                    })), CameraController_1.CameraController.EnterCameraMode(1, o), this.aio = !0, this.Model
                .SequenceData.IsEnableDynamicStreamingSource && (this.mZm = ActorSystem_1.ActorSystem.Spawn(UE
                        .BP_KuroStreamingSourceProxy_Seq_C.StaticClass(), new UE.TransformDouble, void 0),
                    ControllerHolder_1.ControllerHolder.GameModeController?.SwitchStreamingSource(this.mZm, !1,
                        !1, 2)), ModelManager_1.ModelManager.PlotModel.PlotConfig.IsPreStreaming && (this.dYs ||
                    (this.dYs = ActorSystem_1.ActorSystem.Spawn(UE.BP_StreamingSourceActor_C.StaticClass(),
                        new UE.TransformDouble, void 0)), !this.CYs)) {
                this.CYs = ActorSystem_1.ActorSystem.Spawn(UE.BP_StreamingSourceActor_C.StaticClass(), new UE
                    .TransformDouble, void 0);
                const a = ModelManager_1.ModelManager.CameraModel.MainModel.SequenceCamera.DisplayComponent
                    .CineCamera;
                this.CYs.K2_AttachToActor(a, void 0, 2, 1, 1, !1)
            }
        }
    }
    PreEachPlay() {
        if (this.Model.IsViewTargetControl) {
            var r, o = UE.NewArray(UE.Actor),
                t = ModelManager_1.ModelManager.CameraModel.MainModel.SequenceCamera.DisplayComponent
                .CineCamera;
            (this.Model.SequenceData.相机过渡时间 <= 0 || 0 !== this.Model.SubSeqIndex) && t.ResetSeqCineCamSetting(),
                o.Add(t), this.Model.CurLevelSeqActor.SetBindingByTag(SequenceDefine_1.CAMERA_TAG, o, !1, !0);
            let e = ModelManager_1.ModelManager.CameraModel.MainModel.CameraTransform;
            this.Model.SequenceData.混入到相机首帧 && 0 === this.Model.SubSeqIndex && (t = Transform_1.Transform
                    .Create(), o = (0, puerts_1.$ref)(t.ToUeTransformOld()), r = this.Model.CurLevelSeqActor
                    .GetSequence(), UE.KuroSequenceRuntimeFunctionLibrary.GetFrameTransformByTag(r,
                        SequenceDefine_1.CAMERA_TAG, UE.KuroSequenceRuntimeFunctionLibrary.GetPlaybackStart(r),
                        o) ? (t.FromUeTransform((0, puerts_1.$unref)(o)), e = t.ToUeTransform(), this.Model
                        .RelativeTransform && (r = Transform_1.Transform.Create(), t.ComposeTransforms(this
                            .Model.RelativeTransform, r), e = r.ToUeTransform())) : Log_1.Log.CheckWarn() &&
                    Log_1.Log.Warn("Plot", 74, "未能获取到Sequence起始帧的相机Transform，无法启用起始帧过渡")), CameraController_1
                .CameraController.MainModel.SequenceCamera.DisplayComponent.CineCamera.D_K2_SetActorTransform(e,
                    !1, void 0, !0), this.mZm?.IsValid() && ((o = UE.NewArray(UE.Actor))
                    .Add(this.mZm), this.Model.CurLevelSeqActor.SetBindingByTag(SequenceDefine_1
                        .SeqStreamingSourceProxy_TAG, o, !1, !0))
        }
    }
    EachStop() {}
    AllStop() {
        var e, r, o;
        !this.Model.IsViewTargetControl || this.Model.IsSeamless && ControllerHolder_1.ControllerHolder
            .FlowController.CollectSeamlessFinalize(2) || (this.Model.Config.KeepCamera ? (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情Seq结束时相机状态: KeepCamera"), this.aio = !1,
                this.Model.EnablingUiBlend && (ControllerHolder_1.ControllerHolder.MovieModeController
                    .ExitMovieMode({
                        BlendTime: 0
                    }), this.Model.EnablingUiBlend = !1), (o = ModelManager_1.ModelManager.CameraModel)
                .MainModel.SaveSeqCamera(), (o = o.MainModel.GetSavedSeqCameraThings()) || Log_1.Log
                .CheckError() && Log_1.Log.Error("Camera", 58, "读取Sequence相机信息时，信息不存在"), (e =
                    UiCameraManager_1.UiCameraManager.Get())
                .SetWorldLocation(o.CameraLocation), e.SetWorldRotation(o.CameraRotation), (r = e
                    .GetUiCameraComponent(UiCameraPostEffectComponent_1.UiCameraPostEffectComponent))
                .SetCameraAperture(o.CurrentAperture), r.SetCameraFocalDistance(o.FocusSettings
                    .ManualFocusDistance), r.SetCameraFieldOfView(o.FieldOfView), CameraController_1
                .CameraController.ExitCameraMode(1), e.Enter()) : (ModelManager_1.ModelManager.CameraModel
                .MainModel.SequenceCamera.DisplayComponent.CineCamera.LookatTrackingSettings
                .bEnableLookAtTracking = !1, this.Model.Config.ResetCamera ? (Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("Plot", 26, "剧情Seq结束时相机状态: ResetCamera"),
                    CameraBlueprintFunctionLibrary_1.default.ResetFightCameraPitchAndArmLength()) : (Log_1
                    .Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情Seq结束时相机状态: 继承seq相机"), (r =
                        CameraController_1.CameraController.MainModel.SequenceCamera.DisplayComponent
                        .CineCamera.K2_GetActorRotation())
                    .Roll = 0, CameraController_1.CameraController.MainModel.FightCamera.LogicComponent
                    .SetRotation(r)), o = this.Model.SequenceData.CameraBlendOutTime, this.aio = !1, 0 ===
                o && ControllerHolder_1.ControllerHolder.SequenceController.DisableMotionBlurAwhile(), this
                .Model.EnablingUiBlend && (ControllerHolder_1.ControllerHolder.MovieModeController
                    .ExitMovieMode({
                        BlendTime: o
                    }), this.Model.EnablingUiBlend = !1), CameraController_1.CameraController
                .ExitCameraMode(1, o, 0, 0)))
    }
    async AllStopPromise() {
        return this.Model.IsViewTargetControl && this.mZm && 2 === MovementLockController_1
            .MovementLockController.LockMode && await ControllerHolder_1.ControllerHolder.GameModeController
            ?.ResetStreamingSourceAttachment(), !0
    }
    End() {
        if (this.Model.IsViewTargetControl) {
            var e, r;
            CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.ExitCameraGuideAtOnce(),
                this.dYs && this.dYs.WorldPartitionStreamingSource?.DisableStreamingSource(), this.CYs && this
                .CYs.WorldPartitionStreamingSource?.DisableStreamingSource(), this.mZm && (ModelManager_1
                    .ModelManager.GameModeModel?.DetachStreamingSourceFromActor(), ActorSystem_1.ActorSystem
                    .Put("CameraAssistant.DestroySeqDynamicStreamingSourceProxy", this.mZm), ModelManager_1
                    .ModelManager.GameModeModel.AttachStreamingSourcesToActor(ControllerHolder_1
                        .ControllerHolder.RoleTriggerController.GetMyRoleTriggerOrUndefined()),
                    MovementLockController_1.MovementLockController.Unlock()), ModelManager_1.ModelManager
                .CameraModel.MainModel.SequenceCamera.DisplayComponent.CineCamera.LookatTrackingSettings
                .bEnableLookAtTracking = !1;
            for ([e, r] of this.pYi) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "清理相机震动", ["path",
                e]), Global_1.Global.CharacterCameraManager.StopCameraShake(r);
            this.pYi.clear(), !this.aio || ControllerHolder_1.ControllerHolder.FlowController
                .CollectSeamlessFinalize(4) || CameraController_1.CameraController.ExitCameraMode(1), !this
                .Model.EnablingUiBlend || ControllerHolder_1.ControllerHolder.FlowController
                .CollectSeamlessFinalize(2) || (ControllerHolder_1.ControllerHolder.MovieModeController
                    .ExitMovieMode({
                        BlendTime: 0
                    }), this.Model.EnablingUiBlend = !1)
        }
    }
    CalcPreloadLocation() {}
    StartCameraShake(e) {
        if (UE.KismetSystemLibrary.IsValidSoftClassReference(e)) {
            const r = e.ToAssetPathName();
            this.pYi.has(r) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "相机震动已存在", ["path", r]) :
                ResourceSystem_1.ResourceSystem.LoadAsync(r, UE.Class, e => {
                    this.Model?.IsPlaying && e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
                            "开始相机震动", ["path", r]), e = Global_1.Global.CharacterCameraManager
                        .StartMatineeCameraShake(e)) && this.pYi.set(r, e)
                })
        }
    }
    StopCameraShake(e) {
        if (UE.KismetSystemLibrary.IsValidSoftClassReference(e)) {
            e = e.ToAssetPathName();
            const r = this.pYi.get(e);
            r && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "停止相机震动", ["path", e]), Global_1.Global
                .CharacterCameraManager.StopCameraShake(r), this.pYi.delete(e))
        } else {
            for (const [, r] of this.pYi) Global_1.Global.CharacterCameraManager.StopCameraShake(r);
            this.pYi.clear()
        }
    }
}
exports.CameraAssistant = CameraAssistant;
//# sourceMappingURL=CameraAssistant.js.map
