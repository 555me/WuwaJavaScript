"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiCameraHandleData = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    CameraUtility_1 = require("../../../Camera/CameraUtility"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RenderModuleController_1 = require("../../../Render/Manager/RenderModuleController"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiCameraAnimationManager_1 = require("../UiCameraAnimationManager");
class UiCameraHandleData {
    constructor() {
        this.DPo = void 0, this.RPo = void 0, this.UPo = void 0, this.XAo = void 0, this.APo = void 0, this.PPo =
            void 0, this.xPo = new UE.Vector, this.wPo = new Map, this.BPo = UE.NewArray(UE.Actor), this.bPo =
            void 0, this.qPo = void 0, this.GPo = new UE.TransformDouble, this.NPo = Vector_1.Vector.Create(), this
            .OPo = Vector_1.Vector.Create(), this.kPo = Vector_1.Vector.Create(), this.FPo = void 0, this.VPo =
            void 0, this.IsEmptyState = !1, this.ReplaceCameraTag = void 0
    }
    ToString() {
        return `UniqueId:${this.DPo},HandleName:${this.PPo},ViewName:` + this.RPo
    }
    static NewByHandleName(t, i) {
        var e = UiCameraAnimationManager_1.UiCameraAnimationManager.GenerateHandleDataUniqueId(),
            r = new UiCameraHandleData;
        return r.UniqueId = e, r.HandleName = t, i?.IsValid() && (r.APo = i), r.Refresh(), r
    }
    static NewByView(t, i, e) {
        var r, a = UiCameraAnimationManager_1.UiCameraAnimationManager.GetCameraMappingData(t);
        if (a) return (r = new UiCameraHandleData)
            .UniqueId = i || UiCameraAnimationManager_1.UiCameraAnimationManager.GenerateHandleDataUniqueId(), r
            .HandleName = a.GetSourceHandleName(), r.ViewName = t, r.UiCameraMappingConfig = a
            .GetUiCameraMappingConfig(), r.APo = e, r.Refresh(), r
    }
    Reset() {
        this.DPo = void 0, this.RPo = void 0, this.UPo = void 0, this.PPo = void 0, this.xPo = void 0, this.wPo
            .clear(), this.bPo = void 0, this.qPo = void 0, this.FPo = void 0, this.VPo = void 0, this.BPo.Empty(),
            this.XAo = void 0
    }
    Refresh() {
        var t;
        this.XAo = ConfigManager_1.ConfigManager.UiCameraAnimationConfig.GetUiCameraAnimationConfig(this
            .HandleName), this.XAo && (t = this.XAo.TargetType, this.IsEmptyState = this.XAo.IsEmptyState, this
                .FPo = UiCameraAnimationManager_1.UiCameraAnimationManager.GetTargetActor(t, this.XAo), this.VPo =
                UiCameraAnimationManager_1.UiCameraAnimationManager.GetTargetActorSkeletalMesh(t, this.XAo), this
                .ReplaceCameraTag = this.XAo.ReplaceCameraTag, this.bPo = this.vDc(this.ReplaceCameraTag), this
                .qPo = this.bPo?.GetCineCameraComponent())
    }
    set UniqueId(t) {
        this.DPo = t
    }
    get UniqueId() {
        return this.DPo
    }
    set HandleName(t) {
        this.PPo = t
    }
    get HandleName() {
        return this.PPo
    }
    set ViewName(t) {
        this.RPo = t
    }
    get ViewName() {
        return this.RPo
    }
    set UiCameraMappingConfig(t) {
        this.UPo = t
    }
    get UiCameraMappingConfig() {
        return this.UPo
    }
    get ExternalTransform() {
        return this.APo
    }
    GetHandleName() {
        return this.PPo
    }
    IsEqual(t) {
        return this.HandleName === t.HandleName && this.ReplaceCameraTag === t.ReplaceCameraTag && this.ViewName ===
            t.ViewName && this.UniqueId === t.UniqueId
    }
    GetUiCameraAnimationConfig() {
        return this.XAo
    }
    GetTargetActor() {
        return this.FPo
    }
    GetTargetSkeletalMesh() {
        return this.VPo
    }
    GetTargetSkeletalMeshTransform() {
        var t = this.GetTargetSkeletalMesh();
        if (t) return this.GPo.SetLocation(t.D_K2_GetComponentLocation()), this.GPo.SetRotation(t
            .K2_GetComponentQuaternion()), this.GPo.SetScale3D(t.D_K2_GetComponentScale()), this.GPo
    }
    GetTargetSkeletalMeshSocketTransform() {
        var t = this.GetUiCameraAnimationConfig(),
            t = FNameUtil_1.FNameUtil.GetDynamicFName(t.SocketName),
            i = this.GetTargetSkeletalMesh();
        if (i) return i.D_GetSocketTransform(t)
    }
    GetTargetArmLength() {
        var t, i;
        return ModelManager_1.ModelManager.CameraModel.MainModel.GetSavedSeqCameraThings() ? 0 : this.bPo
        ?.IsValid() ? (t = this.GetTargetActor())
            ?.IsValid() && this.XAo.bTargetActorAsCenter ? (t = Vector_1.Vector.Create(t.D_K2_GetActorLocation()),
                i = Vector_1.Vector.Create(this.bPo.D_K2_GetActorLocation()), Vector_1.Vector.Dist2D(t, i)) : 0 :
            this.GetUiCameraAnimationConfig()
            .ArmLength
    }
    GetTargetArmOffsetLocation() {
        var t;
        return ModelManager_1.ModelManager.CameraModel.MainModel.GetSavedSeqCameraThings() || this.qPo?.IsValid() ?
            Vector_1.Vector.ZeroVectorDouble : (t = this.GetUiCameraAnimationConfig(), new UE.VectorDouble(t
                .ArmOffsetLocation))
    }
    GetTargetArmOffsetRotation() {
        if (ModelManager_1.ModelManager.CameraModel.MainModel.GetSavedSeqCameraThings()) return Rotator_1.Rotator
            .ZeroRotator;
        if (this.bPo && this.XAo.bTargetActorAsCenter) {
            var t = this.GetTargetActor();
            if (t) return t = this.HPo(t.D_K2_GetActorLocation(), this.bPo.D_K2_GetActorLocation(), this.bPo
                .K2_GetActorRotation()), UE.KismetMathLibrary.D_FindLookAtRotation(this.bPo
                .D_K2_GetActorLocation(), t)
        }
        return this.GetUiCameraAnimationConfig()
            .ArmOffsetRotation
    }
    GetTargetArmCollisionTest() {
        return !ModelManager_1.ModelManager.CameraModel.MainModel.GetSavedSeqCameraThings() && !this.bPo
        ?.IsValid() && this.GetUiCameraAnimationConfig()
            .ArmCollisionTest
    }
    GetTargetFieldOfView() {
        var t = ModelManager_1.ModelManager.CameraModel.MainModel.GetSavedSeqCameraThings();
        return t ? t.FieldOfView : this.qPo?.IsValid() ? this.XAo.IsDynamicFov ? this.yDc(this.qPo.FieldOfView, this
                .qPo.AspectRatio) : this.qPo.FieldOfView : this.GetUiCameraAnimationConfig()
            .CameraFieldOfView
    }
    yDc(t, i) {
        var e = UiLayer_1.UiLayer.GetViewportSize(),
            t = MathCommon_1.MathCommon.DegreeToRadian(t),
            e = e.X / e.Y,
            i = 2 * Math.atan(i / e * Math.tan(t / 2));
        return MathCommon_1.MathCommon.RadianToDegree(i)
    }
    GetTargetFocalDistance() {
        var t = ModelManager_1.ModelManager.CameraModel.MainModel.GetSavedSeqCameraThings();
        return t ? t.FocusSettings.ManualFocusDistance : this.qPo?.IsValid() ? this.qPo.FocusSettings
            .ManualFocusDistance : this.GetUiCameraAnimationConfig()
            .FocalDistance
    }
    GetTargetAperture() {
        var t = ModelManager_1.ModelManager.CameraModel.MainModel.GetSavedSeqCameraThings();
        return t ? t.CurrentAperture : this.qPo?.IsValid() ? this.qPo.CurrentAperture : this
            .GetUiCameraAnimationConfig()
            .Aperture
    }
    GetTargetFocalRegion() {
        return ModelManager_1.ModelManager.CameraModel.MainModel.GetSavedSeqCameraThings() ? 0 : this.qPo
        ?.IsValid() ? this.qPo.CurrentFocalRegion : this.GetUiCameraAnimationConfig()
            .FocalRegion
    }
    GetDefaultLocation() {
        if (this.ExternalTransform) return this.ExternalTransform.GetLocation();
        var t = this.GetUiCameraAnimationConfig();
        if (t) {
            var i = t.TargetType;
            if (3 !== i && 4 !== i && 5 !== i) {
                const e = UE.KismetMathLibrary.Conv_VectorToVectorDouble(t.Location);
                return e
            }
            if (RenderModuleController_1.RenderModuleController.DebugNewUiSceneWorkflow && RenderModuleController_1
                .RenderModuleController.DebugInUiSceneRendering) return (i = new UE.VectorDouble)
                .X = t.Location.X + RenderModuleController_1.RenderModuleController.DebugUiSceneLoadOffset.X, i
                .Y = t.Location.Y + RenderModuleController_1.RenderModuleController.DebugUiSceneLoadOffset.Y, i
                .Z = t.Location.Z + RenderModuleController_1.RenderModuleController.DebugUiSceneLoadOffset.Z, i;
            const e = UE.KismetMathLibrary.Conv_VectorToVectorDouble(t.Location);
            return e
        }
    }
    HPo(t, i, e) {
        this.NPo.DeepCopy(t), this.OPo.DeepCopy(i);
        t = Vector_1.Vector.Dist2D(this.NPo, this.OPo), i = e.Pitch, e = MathCommon_1.MathCommon.WrapAngle(i), i =
            MathCommon_1.MathCommon.DegreeToRadian(e), e = t * Math.tan(i) + this.OPo.Z;
        return this.kPo.Set(this.NPo.X, this.NPo.Y, e), this.kPo.ToUeVector()
    }
    GetTargetLocation() {
        var t = ModelManager_1.ModelManager.CameraModel.MainModel.GetSavedSeqCameraThings();
        if (t) return t.CameraLocation;
        if (this.ExternalTransform) return this.ExternalTransform.GetLocation();
        var t = this.XAo.LocationType,
            i = this.XAo?.ReplaceCameraTag;
        if (!StringUtils_1.StringUtils.IsEmpty(i)) return this.bPo?.IsValid() ? (i = this.GetTargetActor())
            ?.IsValid() && this.XAo.bTargetActorAsCenter ? this.HPo(i.D_K2_GetActorLocation(), this.bPo
                .D_K2_GetActorLocation(), this.bPo.K2_GetActorRotation()) : this.bPo.D_K2_GetActorLocation() :
            void 0;
        var e = this.GetDefaultLocation();
        switch (t) {
            case 0:
                return e;
            case 1:
                var r, a = this.GetTargetSkeletalMeshTransform();
                return a ? (s = (r = this.GetTargetSkeletalMesh())
                        .GetOwner())
                    ?.IsValid() ? s.D_K2_GetActorLocation()
                    .Equals(r.D_K2_GetComponentLocation(), MathUtils_1.MathUtils.SmallNumber) ? e : UE
                    .KismetMathLibrary.D_TransformLocation(a, e) : void 0 : void(Log_1.Log.CheckError() && Log_1.Log
                        .Error("CameraAnimation", 58, "播放Ui镜头获得对应相机位置时，拿不到对应的Actor骨骼，不播放镜头动画"));
            case 2:
                var s = this.GetTargetSkeletalMeshSocketTransform();
                return s ? UE.KismetMathLibrary.D_TransformLocation(s, e) : void(Log_1.Log.CheckError() && Log_1.Log
                    .Error("CameraAnimation", 58, "播放Ui镜头获得对应相机位置时，拿不到对应的Actor骨骼，不播放镜头动画"))
        }
    }
    GetDefaultRotation() {
        var t = this.ExternalTransform;
        if (t) return t.GetRotation()
            .Rotator();
        t = this.GetUiCameraAnimationConfig();
        if (t) {
            if (this.bPo?.IsValid()) return this.bPo.K2_GetActorRotation();
            if (!t.IsTrack) return t.Rotation;
            var i = ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraLocation;
            if (t.IsTrackWorldLocation) {
                var e = t.TrackLocation;
                const a = UE.KismetMathLibrary.FindLookAtRotation(i.ToUeVectorOld(), e);
                return t.bOverrideTrackPitch && (a.Pitch = t.TrackPitchOverride), a
            }
            e = this.GetTargetActor();
            if (!e) return t.Rotation;
            if (this.xPo) {
                var r = t.TrackLocation,
                    e = e.D_K2_GetActorLocation();
                this.xPo.X = e.X + r.X, this.xPo.Y = e.Y + r.Y, this.xPo.Z = e.Z + r.Z;
                const a = UE.KismetMathLibrary.FindLookAtRotation(i.ToUeVectorOld(), this.xPo);
                return t.bOverrideTrackPitch && (a.Pitch = t.TrackPitchOverride), a
            }
        }
    }
    GetTargetRotation() {
        var t = ModelManager_1.ModelManager.CameraModel.MainModel.GetSavedSeqCameraThings();
        if (t) return t.CameraRotation;
        t = this.ExternalTransform;
        if (t) return t.GetRotation()
            .Rotator();
        t = this.XAo?.ReplaceCameraTag;
        if (!StringUtils_1.StringUtils.IsEmpty(t)) return this.bPo?.IsValid() ? this.GetTargetActor()
            ?.IsValid() && this.XAo.bTargetActorAsCenter ? Rotator_1.Rotator.ZeroRotator : this.bPo
            .K2_GetActorRotation() : void 0;
        var i = this.GetDefaultRotation();
        switch (this.XAo.RotationType) {
            case 0:
                return i;
            case 2:
                var e = this.GetTargetActor();
                return e ? (e = e.D_GetTransform(), r = Rotator_1.Rotator.Create(0, i.Yaw, 0), UE.KismetMathLibrary
                    .D_TransformRotation(e, r.ToUeRotator())) : i;
            case 1:
                var e = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.GetComponent(5)
                    .CameraRotationInGravity.Yaw,
                    r = Rotator_1.Rotator.Create(0, e, 0);
                return CameraUtility_1.CameraUtility.GetRotatorInNormal(r, r), r.ToUeRotator();
            case 3:
                var e = this.GetTargetActor();
                return e ? (r = e.D_GetTransform(), (e = this.GetTargetSkeletalMesh()) ? (e = e.RelativeRotation,
                    e = Rotator_1.Rotator.Create(e.Pitch + i.Pitch, e.Yaw + i.Yaw, e.Roll + i.Roll), UE
                    .KismetMathLibrary.D_TransformRotation(r, e.ToUeRotator())) : void(Log_1.Log
                .CheckError() && Log_1.Log.Error("CameraAnimation", 58,
                    "播放Ui镜头获得对应相机旋转时，拿不到对应的Actor骨骼，不播放镜头动画"))) : void(Log_1.Log.CheckError() && Log_1.Log.Error(
                    "CameraAnimation", 58, "播放Ui镜头获得对应相机旋转时，拿不到对应的Actor，不播放镜头动画"))
        }
    }
    GetTargetPostProcessBlendWeight() {
        return (this.qPo?.IsValid() ? this.qPo : this.GetUiCameraAnimationConfig())
            .PostProcessBlendWeight
    }
    vDc(t) {
        if (!StringUtils_1.StringUtils.IsEmpty(t)) {
            var t = FNameUtil_1.FNameUtil.GetDynamicFName(this.ReplaceCameraTag),
                i = (0, puerts_1.$ref)(this.BPo),
                t = (UE.GameplayStatics.GetAllActorsOfClassWithTag(GlobalData_1.GlobalData.World, UE.CineCameraActor
                    .StaticClass(), t, i), (0, puerts_1.$unref)(i));
            if (t && !(t.Num() < 1)) return t.Get(0)
        }
    }
    GetReplaceCameraActor() {
        return this.bPo
    }
    GetReplaceCameraComponent() {
        return this.qPo
    }
    CanApplyAnimationHandle() {
        var t = this.GetUiCameraAnimationConfig();
        if (!t) return !1;
        var i = t.TargetType,
            e = FNameUtil_1.FNameUtil.GetDynamicFName(t.SocketName),
            t = 2 === t.LocationType;
        if (2 === i || 1 === i) {
            if (!this.VPo) return !1;
            if (t) {
                if (FNameUtil_1.FNameUtil.IsEmpty(e)) return !1;
                if (!this.VPo.DoesSocketExist(e)) return !1
            }
        }
        return !0
    }
}
exports.UiCameraHandleData = UiCameraHandleData;
//# sourceMappingURL=UiCameraHandleData.js.map
