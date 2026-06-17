"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DefaultLevelSequencePlayParam = exports.FollowTargetSetting = exports.BindTargetSetting = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    TickSystem_1 = require("../../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils"),
    CharacterNameDefines_1 = require("../../NewWorld/Character/Common/CharacterNameDefines"),
    UiManager_1 = require("../../Ui/UiManager"),
    CAMERA_TAG = new UE.FName("SequenceCamera"),
    PROFILE_KEY = "SimpleLevelSequenceActor_CheckCollision_Camera";
class BindTargetSetting {
    constructor(t, i, s, h, e, r, o, a) {
        this.BindTargetType = t, this.AttachSocketName = i, this.AttachLocationOffset = s, this
            .AttachRotatorOffset = h, this.SpecificLocationOffset = e, this.SpecificRotatorOffset = r, this
            .WorldLocation = o, this.WorldRotation = a
    }
    IsBindToTarget() {
        return 0 === this.BindTargetType
    }
    IsBindToTargetAndPutWorld() {
        return 1 === this.BindTargetType
    }
    IsBindToWorld() {
        return 2 === this.BindTargetType
    }
}
exports.BindTargetSetting = BindTargetSetting;
class FollowTargetSetting {
    constructor(t, i, s, h, e, r, o) {
        this.IsFollowTarget = t, this.IsFollowTargetPitch = i, this.PitchFollowSpeed = s, this.IsFollowTargetYaw =
            h, this.YawFollowSpeed = e, this.IsFollowTargetAngle = r, this.AngleFollowSpeed = o
    }
}
exports.FollowTargetSetting = FollowTargetSetting;
class DefaultLevelSequencePlayParam {
    constructor(t, i, s, h, e, r, o) {
        this.InTime = t, this.OutTime = i, this.SmoothFactor = s, this.SmoothDelta = h, this.BindSetting = e, this
            .FollowSetting = r, this.Target = o, this.MaxDelayUpdateFrame = 4, this.InitPlayerRotator = Rotator_1
            .Rotator.Create(), this.InitPlayerFloorLocation = Vector_1.Vector.Create(), this.DelayUpdateFrame = 0,
            this.PlayedTime = 0, this.TimeLength = 0, this.HasLastFrameFloorLocationZ = !1, this
            .LastFrameFloorLocationZ = 0
    }
}
exports.DefaultLevelSequencePlayParam = DefaultLevelSequencePlayParam;
class SimpleLevelSequenceActor {
    constructor(t) {
        this.bPe = void 0, this.qPe = void 0, this.Oxr = void 0, this.jnf = void 0, this.Tae = void 0, this.GPe = UE
            .NewArray(UE.Actor), this.NPe = 0, this.OPe = 0, this.kPe = 0, this.FPe = 0, this.VPe = 0, this.HPe = 0,
            this.jPe = 0, this.WPe = 0, this.KPe = !1, this.QPe = !1, this.XPe = !1, this.$Pe = "", this.qQc = "",
            this.rT1 = !1, this.oT1 = -1, this.nT1 = 1, this.sT1 = void 0, this.aT1 = 0, this.YPe = !1, this.JPe = !
            1, this.erv = !1, this.X2n = !1, this.jNf = !1, this.zPe = 1, this.exe = void 0, this.txe = !1, this
            .ixe = 0, this.oxe = 0, this.rxe = !1, this.nxe = 1, this.sxe = !1, this.$nf = void 0, this.Wnf =
            TickSystem_1.TickSystem.InvalidId, this.Ikf = !1, this.Fse = void 0, this.rlf = Rotator_1.Rotator
            .Create(), this.cie = Rotator_1.Rotator.Create(), this.e7o = Quat_1.Quat.Create(), this.cz = Vector_1
            .Vector.Create(), this.fz = Vector_1.Vector.Create(), this.pz = Vector_1.Vector.Create(), this.tdc =
            Vector_1.Vector.Create(), this.Mme = new UE.TransformDouble(new UE.Rotator(0, 0, 0), new UE
                .VectorDouble(0, 0, 0), new UE.VectorDouble(1, 1, 1)), this.sZu = void 0, this.uIn = void 0, this
            .Otr = void 0, this.hT1 = () => {
                ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera.GetComponent(10)
                    ?.GetIsInCinematic() || this.sxe ? this.PlayLevelSequence() : this.XPe || !this.hxe ? (Log_1.Log
                        .CheckInfo() && Log_1.Log.Info("UiCore", 45, "DoPlayToMark为JumpToEnd或者没有camera轨道", [
                            "CameraMode", ModelManager_1.ModelManager.CameraModel?.MainModel.CameraMode
                        ]), this.PlayLevelSequence()) : (this.YPe ? Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "UiCore", 45, "DoPlayToMark非首次绑定", ["CameraMode", ModelManager_1.ModelManager
                            .CameraModel?.MainModel.CameraMode
                        ]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 45, "DoPlayToMark首次绑定", [
                        "CameraMode", ModelManager_1.ModelManager.CameraModel?.MainModel.CameraMode
                    ]), 1 === this.jPe ? this.lxe(this.ixe, this.VPe, this.NPe, this.OPe, () => {
                        this._xe()
                    }, () => {
                        this.PlayLevelSequence()
                    }) : this._xe(() => {
                        this.PlayLevelSequence()
                    }))
            }, this.B_e = () => {
                this.exe = void 0, ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera
                    .LogicComponent.CameraInputController.Unlock(this), this.rxe = !1, ControllerHolder_1
                    .ControllerHolder.LevelLoadingController.CloseLoading(8, "SimpleLevelSequenceProcess"), this
                    .Wnf !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.Wnf), this
                        .Wnf = TickSystem_1.TickSystem.InvalidId), this.$nf && this.$nf.BindSetting
                .IsBindToTarget() && this.Oxr?.K2_DetachFromActor(1, 1, 1), this.$nf = void 0, this.JPe ||
                    ModelManager_1.ModelManager.StaticSceneModel.IsForceKeepUi || ControllerHolder_1
                    .ControllerHolder.CameraController.MainModel.SceneCamera.DisplayComponent.SetUiActive(!0)
            }, this.Qnf = i => {
                if (this.qPe?.IsValid() && (!this.X2n || this.jNf)) {
                    this.jNf = !1, this.qPe.bOverrideInstanceData = !0;
                    var t = this.qPe.SequencePlayer;
                    if (this.Tae = Global_1.Global.BaseCharacter, t?.IsValid() && this.Tae?.IsValid() && this.$nf) {
                        var s = this.$nf.BindSetting;
                        if (s.IsBindToTarget()) {
                            this.cz.DeepCopy(s.AttachLocationOffset);
                            var h = FNameUtil_1.FNameUtil.IsNothing(s.AttachSocketName) ? CharacterNameDefines_1
                                .CharacterNameDefines.ROOT : s.AttachSocketName,
                                h = (h.op_Equality(CharacterNameDefines_1.CharacterNameDefines.ROOT) || (h = this
                                    .Tae.Mesh.D_GetSocketTransform(h, 2), h = this.Tae.Mesh
                                    .D_GetSocketTransform(CharacterNameDefines_1.CharacterNameDefines.ROOT, 2)
                                    .TransformPosition(h.GetLocation()), this.fz.DeepCopy(h), this.cz
                                    .AdditionEqual(this.fz)), this.Tae.CharacterActorComponent);
                            this.cie.DeepCopy(h.ActorRotationProxy), this.cie.Pitch = 0, this.cie.Roll = 0, this.cie
                                .Quaternion(this.e7o), this.e7o.RotateVector(this.cz, this.cz), this.cz
                                .AdditionEqual(h.FloorLocation), this.cie.AdditionEqual(s.AttachRotatorOffset), this
                                .cie.Quaternion(this.e7o), this.$nf.HasLastFrameFloorLocationZ || (this.$nf
                                    .HasLastFrameFloorLocationZ = !0, this.$nf.LastFrameFloorLocationZ = this.cz.Z);
                            let t = this.$nf.LastFrameFloorLocationZ;
                            Math.abs(t - this.cz.Z) >= this.$nf.SmoothDelta && (t = MathUtils_1.MathUtils.Lerp(t,
                                        this.cz.Z, MathUtils_1.MathUtils.Clamp(this.$nf.SmoothFactor * i *
                                            MathUtils_1.MathUtils.MillisecondToSecond, 0, 1)), this.$nf
                                    .LastFrameFloorLocationZ = t), this.fz.DeepCopy(this.cz), this.fz.Z = t, this
                                .Mme.SetLocation(this.fz.ToUeVector()), this.Mme.SetRotation(this.e7o.ToUeQuat()),
                                this.jnf.TransformOrigin = UE.KismetMathLibrary.Conv_TransformDoubleToTransform(this
                                    .Mme)
                        } else s.IsBindToTargetAndPutWorld() ? (this.cie.DeepCopy(this.$nf.InitPlayerRotator), this
                            .cie.Roll = 0, this.cie.Quaternion(this.e7o), this.e7o.RotateVector(s
                                .SpecificLocationOffset, this.cz), this.cz.AdditionEqual(this.$nf
                                .InitPlayerFloorLocation), this.cie.AdditionEqual(s.SpecificRotatorOffset), this
                            .cie.Quaternion(this.e7o), this.jnf.TransformOriginActor = void 0, this.Mme
                            .SetLocation(this.cz.ToUeVector()), this.Mme.SetRotation(this.e7o.ToUeQuat()), this
                            .jnf.TransformOrigin = UE.KismetMathLibrary.Conv_TransformDoubleToTransform(this
                                .Mme)) : s.IsBindToWorld() && (s.WorldRotation.Quaternion(this.e7o), this.Mme
                            .SetLocation(s.WorldLocation.ToUeVector()), this.Mme.SetRotation(this.e7o
                            .ToUeQuat()), this.jnf.TransformOrigin = UE.KismetMathLibrary
                            .Conv_TransformDoubleToTransform(this.Mme));
                        this.$nf.PlayedTime += i * MathUtils_1.MathUtils.MillisecondToSecond, t.PlayToSeconds(this
                                .$nf.PlayedTime), this.$nf.DelayUpdateFrame === this.$nf.MaxDelayUpdateFrame && this
                            .rlf.DeepCopy(this.exe.Camera.K2_GetActorRotation()), this.$nf.FollowSetting
                            .IsFollowTarget && this.$nf.DelayUpdateFrame >= this.$nf.MaxDelayUpdateFrame && (this.fz
                                .DeepCopy(this.Tae.CharacterActorComponent.FloorLocation), this.pz.DeepCopy(this.exe
                                    .Camera.D_K2_GetActorLocation()), this.fz.SubtractionEqual(this.pz), this.fz
                                .Normalize(), this.fz.Rotation(this.cie), this.rlf.Vector(this.tdc), this.$nf
                                .FollowSetting.IsFollowTargetAngle ? (Quat_1.Quat.FindBetween(this.fz, this.tdc,
                                        this.e7o), h = Math.acos(Vector_1.Vector.DotProduct(this.fz, this.tdc)) *
                                    MathUtils_1.MathUtils.RadToDeg, t = 1 < (s = this.$nf.FollowSetting
                                        .AngleFollowSpeed * i * MathUtils_1.MathUtils.MillisecondToSecond) || s <
                                    0 ? h : h * s, s = MathUtils_1.MathUtils.Clamp(t / h, 0, 1), MathUtils_1
                                    .MathUtils.SqLerpVector(this.tdc, this.fz, s, this.fz), this.fz.Rotation(this
                                        .rlf)) : this.$nf.FollowSetting.IsFollowTargetPitch ? (t = this.cie.Pitch,
                                    h = this.rlf.Pitch, s = MathUtils_1.MathUtils.WrapAngle(t - h), s = 1 < (t =
                                        this.$nf.FollowSetting.PitchFollowSpeed * i * MathUtils_1.MathUtils
                                        .MillisecondToSecond) || t < 0 ? s : s * t, this.rlf.Pitch = MathUtils_1
                                    .MathUtils.WrapAngle(h + s)) : this.$nf.FollowSetting.IsFollowTargetYaw && (t =
                                    this.cie.Yaw, h = this.rlf.Yaw, s = MathUtils_1.MathUtils.WrapAngle(t - h), i =
                                    1 < (t = this.$nf.FollowSetting.YawFollowSpeed * i * MathUtils_1.MathUtils
                                        .MillisecondToSecond) || t < 0 ? s : s * t, this.rlf.Yaw = MathUtils_1
                                    .MathUtils.WrapAngle(h + i)), this.exe.Camera.K2_SetActorRotation(this.rlf
                                    .ToUeRotator(), !0)), this.$nf.DelayUpdateFrame++, this.i0g() && (this.Ikf = !0,
                                this.StopSequence()), this.$nf.PlayedTime >= this.$nf.TimeLength && (this.Ikf = !0,
                                this.StopSequence())
                    }
                }
            }, (this.bPe = t)
            .HasBindingTag(CAMERA_TAG, !0) && (this.hxe = !0), this.mxe()
    }
    AddOnPauseCallback(t) {
        this.sZu = t
    }
    ClearOnPausedCallback() {
        this.sZu = void 0
    }
    AddOnStopCallback(t) {
        this.uIn = t
    }
    ClearOnStopCallback() {
        this.uIn = void 0
    }
    AddOnFinishedCallback(t) {
        this.Otr = t
    }
    ClearOnFinishedCallback() {
        this.Otr = void 0
    }
    UpdateSettings(t) {
        this.JPe = t ?? !1
    }
    SetCanPlayInLoading(t) {
        this.erv = t
    }
    GetPlayer() {
        return this.qPe?.SequencePlayer
    }
    IsDirectorValid() {
        return this.qPe?.IsValid() ?? !1
    }
    SetTransformOriginActor(t) {
        this.qPe && (this.qPe.bOverrideInstanceData = !0, this.jnf) && (this.jnf.TransformOriginActor = t)
    }
    IsPlaying() {
        return !this.X2n && (0 === this.zPe || (this.GetPlayer()
            ?.IsPlaying() ?? !1))
    }
    ForceSwitchSceneCamera(t) {
        return this.qPe?.IsValid() ? this.hxe ? (this.sxe = !0, t ? (this.txe = !0, this._xe(() => {
            UiManager_1.UiManager.OpenView("TimeTrackControlView", void 0, t => {
                t ? ControllerHolder_1.ControllerHolder.CameraController.MainModel
                    .IsToSceneCameraMode() || (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "SceneGameplay", 45, "时间控制装置启动请求:失败，IsToSceneCameraMode"),
                        TsInteractionUtils_1.TsInteractionUtils.ClearCurrentOpenViewName(),
                        ControllerHolder_1.ControllerHolder.TimeTrackController
                        .HandleTimeTrackControlViewClose(), UiManager_1.UiManager
                        .GetViewByName("TimeTrackControlView")
                        ?.CloseMe(), ControllerHolder_1.ControllerHolder.TimeTrackController
                        .FinishCallback(!1)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "SceneGameplay", 45,
                            "时间控制装置启动请求:失败，OpenView(EUiViewName.TimeTrackControlView"),
                        TsInteractionUtils_1.TsInteractionUtils.ClearCurrentOpenViewName(),
                        ControllerHolder_1.ControllerHolder.TimeTrackController
                        .HandleTimeTrackControlViewClose(), ControllerHolder_1
                        .ControllerHolder.TimeTrackController.FinishCallback(!1))
            })
        })) : (this.txe = !1, this.dxe()), !0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 45,
            "时间控制装置启动请求:失败，!this.HasCameraTrack"), !1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "SceneGameplay", 45, "时间控制装置启动请求:失败，!this.Director?.IsValid()"), !1)
    }
    SetOriginTransform() {
        if (this.qPe) {
            let t = new UE.VectorDouble;
            var i = (0, puerts_1.$ref)(t);
            this.qPe.GetSequence()
                ?.D_GetCenterOffset(i) ? t = (0, puerts_1.$unref)(i) : t.Set(0, 0, 0), this.qPe
                .bOverrideInstanceData = !0, this.qPe.DefaultInstanceData?.IsA(UE.DefaultLevelSequenceInstanceData
                    .StaticClass()) && (this.qPe.DefaultInstanceData.TransformOrigin = new UE.Transform(t
                    .op_ToVector()))
        }
    }
    PlaySequence(t) {
        var i = this.qPe?.SequencePlayer?.GetEndTime();
        this.NPe = t.InTime, this.OPe = t.OutTime, this.Tae = t.Target, this.$nf = t, this.$nf.DelayUpdateFrame = 0,
            this.$nf.PlayedTime = 0, this.$nf.TimeLength = i ? (i.Time.FrameNumber.Value + i.Time.SubFrame) * i.Rate
            .Denominator / i.Rate.Numerator : 0, this.zPe = 0, this.JPe = !0, this.jNf = !0, this.gxe()
    }
    PlayToMarkOld(t, i, s, h) {
        this.Cxe(t) && (this.$Pe = t, this.NPe = i, this.FPe = s, this.XPe = h, this.zPe = 1, this.gxe())
    }
    PlayToMark(t, i, s, h, e) {
        if (this.Cxe(t)) {
            if (this.$Pe = t, i) switch (this.jPe = i.TransitType, this.jPe) {
                case 0:
                    this.VPe = i.Duration ?? 0, this.NPe = i.Duration ?? 0, this.OPe = 0, this.KPe = i
                        .IsValid ?? !1;
                    break;
                case 1:
                    this.VPe = i.Duration ?? 0, this.NPe = i.TransitFadeIn ?? 0, this.OPe = i.TransitFadeOut ??
                        0, this.KPe = i.IsValid ?? !1, this.ixe = i.Mask
            }
            if (s) switch (this.WPe = s.TransitType, this.WPe) {
                case 0:
                    this.HPe = s.Duration ?? 0, this.kPe = 0, this.FPe = s.Duration ?? 0, this.QPe = s
                        .IsValid ?? !1;
                    break;
                case 1:
                    this.HPe = s.Duration ?? 0, this.kPe = s.TransitFadeIn ?? 0, this.FPe = s.TransitFadeOut ??
                        0, this.QPe = s.IsValid ?? !1, this.oxe = s.Mask
            }
            this.XPe = e, this.sT1 = h, this.zPe = 1, this.gxe()
        }
    }
    PlayLoopBetweenMarks(t, i, s, h, e, r) {
        if (this.qQc = i ? t.RightMark : t.LeftMark, this.$Pe = i ? t.LeftMark : t.RightMark, s) switch (this.jPe =
            s.TransitType, this.jPe) {
            case 0:
                this.VPe = s.Duration ?? 0, this.NPe = s.Duration ?? 0, this.OPe = 0, this.KPe = s.IsValid ?? !
                1;
                break;
            case 1:
                this.VPe = s.Duration ?? 0, this.NPe = s.TransitFadeIn ?? 0, this.OPe = s.TransitFadeOut ?? 0,
                    this.KPe = s.IsValid ?? !1, this.ixe = s.Mask
        }
        if (h) switch (this.WPe = h.TransitType, this.WPe) {
            case 0:
                this.HPe = h.Duration ?? 0, this.kPe = 0, this.FPe = h.Duration ?? 0, this.QPe = h.IsValid ?? !
                1;
                break;
            case 1:
                this.HPe = h.Duration ?? 0, this.kPe = h.TransitFadeIn ?? 0, this.FPe = h.TransitFadeOut ?? 0,
                    this.QPe = h.IsValid ?? !1, this.oxe = h.Mask
        }
        this.sT1 = e, this.XPe = r, this.zPe = 4, this.gxe()
    }
    PlayLoop(t, i, s, h, e) {
        if (this.$Pe = "", s) switch (this.jPe = s.TransitType, this.jPe) {
            case 0:
                this.VPe = s.Duration ?? 0, this.NPe = s.Duration ?? 0, this.OPe = 0, this.KPe = s.IsValid ?? !
                1;
                break;
            case 1:
                this.VPe = s.Duration ?? 0, this.NPe = s.TransitFadeIn ?? 0, this.OPe = s.TransitFadeOut ?? 0,
                    this.KPe = s.IsValid ?? !1, this.ixe = s.Mask
        }
        if (h) switch (this.WPe = h.TransitType, this.WPe) {
            case 0:
                this.HPe = h.Duration ?? 0, this.kPe = 0, this.FPe = h.Duration ?? 0, this.QPe = h.IsValid ?? !
                1;
                break;
            case 1:
                this.HPe = h.Duration ?? 0, this.kPe = h.TransitFadeIn ?? 0, this.FPe = h.TransitFadeOut ?? 0,
                    this.QPe = h.IsValid ?? !1, this.oxe = h.Mask
        }
        this.sT1 = e, this.rT1 = t, this.oT1 = i, this.zPe = 3, this.gxe()
    }
    gxe() {
        this.erv || ModelManager_1.ModelManager.GameModeModel.WorldDoneAndLoadingClosed ? this.hT1() : EventSystem_1
            .EventSystem.Has(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.hT1) || EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.hT1)
    }
    PlayLevelSequence() {
        switch (this.zPe) {
            case 0:
                this.Knf();
                break;
            case 1:
            case 2:
                this.lT1(this.$Pe, this.XPe);
                break;
            case 3:
                this._T1(this.rT1, this.oT1);
                break;
            case 4:
                this.GQc(this.XPe)
        }
    }
    Knf() {
        var t;
        this.qPe?.IsValid() && (this.qPe.bOverrideInstanceData = !0, (t = this.qPe.SequencePlayer)
            ?.IsValid()) && this.Tae?.IsValid() && this.$nf && (this.Oxr || (this.Oxr = ActorSystem_1
                .ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble), this.Oxr
                .D_AddComponentByClass(UE.SceneComponent.StaticClass(), !1, this.Oxr.D_GetTransform(), !1)),
            this.Wnf = TickSystem_1.TickSystem.Add(this.Qnf, "SimpleLevelSequenceActor", 4, !1)
            .Id, this.$nf.InitPlayerRotator.DeepCopy(this.Tae.CharacterActorComponent.ActorRotationProxy), this
            .$nf.InitPlayerFloorLocation.DeepCopy(this.Tae.CharacterActorComponent.FloorLocation), t.Play(), t
            .SetPlayRate(0), t.Pause(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Interaction", 57,
            "LevelSequence默认播放", ["levelSequence", this.bPe.GetName()])
    }
    lT1(t, i) {
        if (this.qPe?.IsValid()) {
            this.qPe.bOverrideInstanceData = !0;
            var s = this.qPe.SequencePlayer;
            if (s?.IsValid()) {
                if (this.aT1 && (UE.KuroSequenceRuntimeFunctionLibrary.StopEasingPlayRate(this.qPe, this.aT1), this
                        .aT1 = 0), i) s.Play(), s.SetPlaybackPosition(new UE.MovieSceneSequencePlaybackParams(new UE
                        .FrameTime, 0, t, 2, 1)), this.nT1 = this.sT1?.PlayRateAbs ?? 1, this.qPe.SequencePlayer
                    ?.SetPlayRate(this.nxe * this.nT1), s.Pause();
                else switch (this.zPe) {
                    case 1:
                        s.PlayTo(new UE.MovieSceneSequencePlaybackParams(new UE.FrameTime, 0, t, 2, 0)), this
                            .nT1 = this.sT1?.PlayRateAbs ?? 1, this.sT1?.EaseDuration ? this.aT1 = UE
                            .KuroSequenceRuntimeFunctionLibrary.EasePlayRateTo(this.qPe, this.nxe * this.nT1,
                                this.sT1.EaseType, this.sT1.EaseDuration, this.sT1.EaseExponent) : this.qPe
                            .SequencePlayer?.SetPlayRate(this.nxe * this.nT1);
                        break;
                    case 2:
                        s.PlayTo_Circle(new UE.MovieSceneSequencePlaybackParams(new UE.FrameTime, 0, t, 2, 0), !
                                0), this.nT1 = this.sT1?.PlayRateAbs ?? 1, this.sT1?.EaseDuration ? this.aT1 =
                            UE.KuroSequenceRuntimeFunctionLibrary.EasePlayRateTo(this.qPe, this.nxe * this.nT1,
                                this.sT1.EaseType, this.sT1.EaseDuration, this.sT1.EaseExponent) : this.qPe
                            .SequencePlayer?.SetPlayRate(this.nxe * this.nT1)
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 33, "LevelSequence播放至对应mark", [
                    "levelSequence", this.bPe.GetName()
                ], ["mark", t])
            }
        }
    }
    _T1(t, i) {
        var s;
        this.qPe?.IsValid() && (this.qPe.bOverrideInstanceData = !0, (s = this.qPe.SequencePlayer)
            ?.IsValid()) && (this.aT1 && (UE.KuroSequenceRuntimeFunctionLibrary.StopEasingPlayRate(this.qPe,
            this.aT1), this.aT1 = 0), 3 === this.zPe && (t ? s.PlayReverseLooping(i) : s.PlayLooping(i),
            this.nT1 = this.sT1?.PlayRateAbs ?? 1, this.sT1?.EaseDuration ? this.aT1 = UE
            .KuroSequenceRuntimeFunctionLibrary.EasePlayRateTo(this.qPe, this.nxe * this.nT1, this.sT1
                .EaseType, this.sT1.EaseDuration, this.sT1.EaseExponent) : this.qPe.SequencePlayer
            ?.SetPlayRate(this.nxe * this.nT1)), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Interaction", 39,
            "LevelSequence循环播放", ["levelSequence", this.bPe.GetName()], ["bReverse", t], ["numLoops", i])
    }
    GQc(t) {
        if (this.qPe?.IsValid()) {
            this.qPe.bOverrideInstanceData = !0;
            const e = this.qPe.SequencePlayer;
            var i, s, h;
            e?.IsValid() && (this.aT1 && (UE.KuroSequenceRuntimeFunctionLibrary.StopEasingPlayRate(this.qPe, this
                    .aT1), this.aT1 = 0), this.nT1 = this.sT1?.PlayRateAbs ?? 1, this.sT1?.EaseDuration ? this
                .aT1 = UE.KuroSequenceRuntimeFunctionLibrary.EasePlayRateTo(this.qPe, this.nxe * this.nT1, this
                    .sT1.EaseType, this.sT1.EaseDuration, this.sT1.EaseExponent) : this.qPe.SequencePlayer
                ?.SetPlayRate(this.nxe * this.nT1), h = this.GetMarkValue(this.qQc), i = this.GetMarkValue(this
                    .$Pe), void 0 !== h) && void 0 !== i && h !== i && (s = this.GetCurrentFrame(), this.XPe ||
                (h < i && i < s || i < h && s < i) ? (this.AddOnPauseCallback(() => {
                        this.ClearOnPausedCallback(), e.PlayTo_Loop(new UE.MovieSceneSequencePlaybackParams(
                            new UE.FrameTime, 0, this.$Pe, 2, 0), this.qQc)
                    }), h = new UE.MovieSceneSequencePlaybackParams(new UE.FrameTime, 0, this.qQc, 2, 1), this
                    .XPe ? (e.Play(), e.SetPlaybackPosition(h), e.Pause()) : e.PlayTo(h)) : e.PlayTo_Loop(new UE
                    .MovieSceneSequencePlaybackParams(new UE.FrameTime, 0, this.$Pe, 2, 0), this.qQc))
        }
    }
    mxe() {
        var t = new UE.MovieSceneSequencePlaybackSettings,
            t = (t.bDisableMovementInput = !1, t.bDisableLookAtInput = !1, this.qPe = ActorSystem_1.ActorSystem.Get(
                    UE.LevelSequenceActor.StaticClass(), new UE.TransformDouble, void 0, !1), this.qPe
                .PlaybackSettings = t, this.qPe.SetSequence(this.bPe), this.jnf = this.qPe.DefaultInstanceData, this
                .qPe.SequencePlayer);
        t?.IsValid() ? (t.OnPause.Add(this.pxe.bind(this)), t.OnStop.Add(this.vxe.bind(this)), t.OnFinished.Add(this
            .Mxe.bind(this))) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 45,
            "SimpleLevelSequenceActor 没找到Player")
    }
    r0g() {
        this.Fse?.IsValid() || (this.Fse = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.Fse.bIsSingle = !
            1, this.Fse.bTraceComplex = !1, this.Fse.bIgnoreSelf = !0, this.Fse.WorldContextObject =
            GlobalData_1.GlobalData.World, this.Fse.Radius = 10, this.Fse.SetTraceTypeQuery(QueryTypeDefine_1
                .KuroTraceTypeQuery.Camera))
    }
    vxe() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 33, "SimpleLevelSequenceActor OnSequenceStop", [
            "levelSequence", this.bPe.GetName()
        ]), this.uIn?.(this.Ikf), this.qPe?.IsValid() && !this.XPe && (1 !== this.WPe || this.sxe ? this.Exe() :
            this.lxe(this.oxe, this.HPe, this.kPe, this.FPe, () => {
                ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent
                    .ExitSceneSubCamera(this.exe, void 0, this.WPe)
            }, () => {
                this.Exe()
            }))
    }
    pxe() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 33, "SimpleLevelSequenceActor OnSequencePause", [
            "levelSequence", this.bPe.GetName()
        ]), this.sZu?.(), this.XPe || 0 === this.zPe || (1 !== this.WPe || this.sxe ? this.Exe() : this.lxe(this
            .oxe, this.HPe, this.kPe, this.FPe, () => {
                ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent
                    .ExitSceneSubCamera(this.exe, void 0, this.WPe)
            }, () => {
                this.Exe()
            }))
    }
    Mxe() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 33, "SimpleLevelSequenceActor OnSequenceFinish", [
            "levelSequence", this.bPe.GetName()
        ]), this.Otr?.(), this.XPe || (1 !== this.WPe || this.sxe ? this.Exe() : this.lxe(this.oxe, this.HPe,
            this.kPe, this.FPe, () => {
                ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent
                    .ExitSceneSubCamera(this.exe, void 0, this.WPe)
            }, () => {
                this.Exe()
            }))
    }
    Exe() {
        Global_1.Global.CharacterCameraManager.FadeAmount = 0, !this.hxe || ModelManager_1.ModelManager
            .StaticSceneModel.IsNotAutoExitSceneCamera && this.txe || this.sxe || this.dxe()
    }
    Cxe(i) {
        var s = this.bPe.GetMovieScene();
        let h = !1;
        if (s)
            for (let t = 0; t < s.MarkedFrames.Num(); t++)
                if (s.MarkedFrames.Get(t)
                    .Label === i) {
                    h = !0;
                    break
                } return !!h || (Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 33, "mark配置不合法", [
            "levelSequence", this.bPe.GetName()
        ], ["mark", i]), !1)
    }
    _xe(t = () => {}) {
        this.qPe?.IsValid() ? ModelManager_1.ModelManager.PlotModel.IsInHighLevelPlot() ? (Log_1.Log.CheckWarn() &&
            Log_1.Log.Warn("Camera", 45, "SimpleLevelSeqeunce:演出中触发了场景镜头切换 请检查配置"), t()) : (this.JPe ||
            ModelManager_1.ModelManager.StaticSceneModel.IsForceKeepUi || this.IsPlaying() || ControllerHolder_1
            .ControllerHolder.CameraController.MainModel.SceneCamera.DisplayComponent.SetUiActive(!1), this.exe
            ?.IsBinding || (this.exe = ControllerHolder_1.ControllerHolder.CameraController.MainModel
                .SceneCamera.DisplayComponent.GetUnBoundSceneCamera(0), this.exe.IsKeepUi = this.JPe, this.KPe ?
                this.exe.FadeIn = 0 !== this.NPe ? this.NPe : this.VPe : this.exe.FadeIn = 0, this.QPe ? this
                .exe.FadeOut = 0 !== this.FPe ? this.FPe : this.HPe : this.exe.FadeOut = 0), this.GPe.Empty(),
            this.GPe.Add(this.exe.Camera), this.qPe.SetBindingByTag(CAMERA_TAG, this.GPe, !0), 3 ===
            ModelManager_1.ModelManager.CameraModel.MainModel.CameraMode ? (this.YPe = !0, this.exe
                .IsBinding = !0, ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera
                .PlayerComponent.EnterSceneSubCamera(this.exe), t()) : this.sxe ? 1 === this.jPe ? this.lxe(this
                .ixe, this.VPe, this.NPe, this.OPe, () => {
                    ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(3, 0, 0, 0, () => {
                        ControllerHolder_1.ControllerHolder.CameraController.MainModel
                            .IsToSceneCameraMode() ? t() : (TsInteractionUtils_1.TsInteractionUtils
                                .ClearCurrentOpenViewName(), ControllerHolder_1.ControllerHolder
                                .TimeTrackController.HandleTimeTrackControlViewClose())
                    }, !0)
                }) : ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(3, this.NPe ?? 1, 0,
                0, () => {
                    ControllerHolder_1.ControllerHolder.CameraController.MainModel.IsToSceneCameraMode() ? t() :
                        (TsInteractionUtils_1.TsInteractionUtils.ClearCurrentOpenViewName(), ControllerHolder_1
                            .ControllerHolder.TimeTrackController.HandleTimeTrackControlViewClose())
                }, !0) : (ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(3, 1 === this
                .jPe ? 0 : this.NPe ?? 1, 0, 0), t(), this.YPe = !0, this.exe.IsBinding = !0)) : (Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("UiCore", 45, "SimpleLevelSeqeunce:EnterSceneCamera Director为空"), t()
            )
    }
    dxe() {
        this.qPe.ResetBindings(), this.YPe = !1, this.exe?.IsBinding ? this.sxe ? 1 === this.WPe ? this.lxe(this
                .ixe, this.VPe, this.NPe, this.OPe, () => {
                    this.exe.FadeOut = 0, ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera
                        .PlayerComponent.ExitSceneSubCamera(this.exe, this.B_e, this.WPe)
                }) : (this.exe.FadeOut = 0 !== this.FPe ? this.FPe : this.HPe, ControllerHolder_1.ControllerHolder
                .CameraController.MainModel.SceneCamera.PlayerComponent.ExitSceneSubCamera(this.exe, this.B_e, this
                    .WPe)) : 1 === this.WPe ? this.B_e() : ControllerHolder_1.ControllerHolder.CameraController
            .MainModel.SceneCamera.PlayerComponent.ExitSceneSubCamera(this.exe, this.B_e, this.WPe) : this.B_e()
    }
    lxe(t, i, s, h, e = () => {}, r = () => {}) {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent
            .CameraInputController.Lock(this), this.rxe = !0, ControllerHolder_1.ControllerHolder
            .LevelLoadingController.OpenLoading(8, 3, "SimpleLevelSequenceProcess", () => {
                e && e(), i <= 0 ? (r && r(), ControllerHolder_1.ControllerHolder.LevelLoadingController
                        .CloseLoading(8, "SimpleLevelSequenceProcess", void 0, h ?? 0)) : TimerSystem_1
                    .TimerSystem.Delay(() => {
                        r && r(), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(8,
                            "SimpleLevelSequenceProcess", void 0, h ?? 0)
                    }, (i ?? 0) * MathUtils_1.MathUtils.SecondToMillisecond)
            }, s ?? 0, 0 === t ? IAction_1.EFadeInScreenShowType.Black : IAction_1.EFadeInScreenShowType.White)
    }
    SetSequenceData(t) {
        t !== this.bPe && (this.bPe = t, this.qPe.SetSequence(t))
    }
    Clear() {
        if (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.hT1) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.hT1), this
            .exe && (this.exe.IsBinding && (this.JPe || ModelManager_1.ModelManager.StaticSceneModel
                    .IsForceKeepUi || this.txe || ControllerHolder_1.ControllerHolder.CameraController.MainModel
                    .SceneCamera.DisplayComponent.SetUiActive(!0), ControllerHolder_1.ControllerHolder
                    .CameraController.MainModel.SceneCamera.PlayerComponent.ExitSceneSubCamera(this.exe)),
                ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.DisplayComponent
                .RemoveBoundSceneCamera(this.exe)), this.aT1 && (UE.KuroSequenceRuntimeFunctionLibrary
                .StopEasingPlayRate(this.qPe, this.aT1), this.aT1 = 0), this.qPe?.IsValid()) {
            const t = this.qPe;
            t.SequencePlayer?.Stop(), TimerSystem_1.TimerSystem.Next(() => {
                ActorSystem_1.ActorSystem.Put("SimpleLevelSequenceActor.Clear", t)
            }), this.qPe = void 0
        }
        this.Fse?.IsValid() && (this.Fse.Dispose(), this.Fse = void 0), this.rxe && (ControllerHolder_1
            .ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraInputController
            .Unlock(this), this.rxe = !1), this.ClearOnPausedCallback()
    }
    PlayToMarkByCheckWay(t, i, s, h, e) {
        if (this.Cxe(t)) {
            if (this.$Pe = t, i) switch (this.jPe = i.TransitType, this.jPe) {
                case 0:
                    this.VPe = i.Duration ?? 0, this.NPe = i.Duration ?? 0, this.OPe = 0, this.KPe = i
                        .IsValid ?? !1;
                    break;
                case 1:
                    this.VPe = i.Duration ?? 0, this.NPe = i.TransitFadeIn ?? 0, this.OPe = i.TransitFadeOut ??
                        0, this.KPe = i.IsValid ?? !1, this.ixe = i.Mask
            }
            if (s) switch (this.WPe = s.TransitType, this.WPe) {
                case 0:
                    this.HPe = s.Duration ?? 0, this.kPe = 0, this.FPe = s.Duration ?? 0, this.QPe = s
                        .IsValid ?? !1;
                    break;
                case 1:
                    this.HPe = s.Duration ?? 0, this.kPe = s.TransitFadeIn ?? 0, this.FPe = s.TransitFadeOut ??
                        0, this.QPe = s.IsValid ?? !1, this.oxe = s.Mask
            }
            this.XPe = e, this.sT1 = h, this.CheckLatestWay(), this.gxe()
        }
    }
    GetMarkValue(i) {
        var s = this.bPe.GetMovieScene();
        for (let t = 0; t < s.MarkedFrames.Num(); t++)
            if (s.MarkedFrames.Get(t)
                .Label === i) return this.Sxe(s.MarkedFrames.Get(t)
                .FrameNumber.Value)
    }
    CheckLatestWay() {
        var t, i, s, h;
        this.bPe.GetMovieScene() ? (h = this.qPe.SequencePlayer, t = this.GetMarkValue(this.$Pe), i = h
            .GetStartTime()
            .Time.FrameNumber.Value, s = h.GetEndTime()
            .Time.FrameNumber.Value, h = h.GetCurrentTime()
            .Time.FrameNumber.Value, Math.abs(t - h) > Math.abs(s - i - Math.abs(t - h)) ? this.zPe = 2 : this
            .zPe = 1) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 45, "检查最短路径，但movieScene为空")
    }
    Sxe(t) {
        var i = this.bPe.GetMovieScene();
        return t * i.DisplayRate.Numerator / i.TickResolution.Numerator
    }
    SetTimeDilation(t) {
        this.nxe !== t && (this.nxe = t, this.yxe())
    }
    yxe() {
        this.aT1 && (UE.KuroSequenceRuntimeFunctionLibrary.StopEasingPlayRate(this.qPe, this.aT1), this.aT1 = 0),
            this.qPe.SequencePlayer.SetPlayRate(this.nxe * this.nT1)
    }
    GetCurrentFrame() {
        return this.qPe ? this.qPe.SequencePlayer.GetCurrentTime()
            .Time.FrameNumber.Value : 0
    }
    IsReversePlay() {
        return this.rT1
    }
    StopSequence() {
        this.qPe && this.qPe.SequencePlayer.Stop()
    }
    Pause() {
        this.qPe && (this.X2n = !0, 0 !== this.zPe) && this.qPe.SequencePlayer.Pause()
    }
    Resume() {
        this.qPe && (this.X2n = !1, 0 !== this.zPe) && this.qPe.SequencePlayer.Play()
    }
    i0g() {
        var t = Global_1.Global.BaseCharacter;
        return !!(t?.IsValid() && t.CharacterActorComponent?.Valid && this.exe?.Camera?.IsValid()) && (this.r0g(),
            this.Fse.ActorsToIgnore.Empty(), this.Fse.ActorsToIgnore.Add(t), this.cz.FromUeVector(this.exe
                .Camera.D_K2_GetActorLocation()), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this
                .Fse, t.CharacterActorComponent.ActorLocationProxy), TraceElementCommon_1.TraceElementCommon
            .SetEndLocation(this.Fse, this.cz), TraceElementCommon_1.TraceElementCommon.SphereTrace(this.Fse,
                PROFILE_KEY))
    }
}
exports.default = SimpleLevelSequenceActor;
//# sourceMappingURL=SimpleLevelSequenceActor.js.map
