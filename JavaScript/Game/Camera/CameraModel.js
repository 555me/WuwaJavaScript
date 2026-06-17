"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.CameraModel = exports.CameraSpecificLocLocation = exports.CameraSpecificLockEntity = exports
    .CameraSpecificLockTarget = exports.SeqCameraThings = exports.EHideHeadDisabledEnum = exports
    .CAMER_DEFAULT_NEAR_CLIP = exports.MAIN_CAMERA = void 0;
const cpp_1 = require("cpp"),
    Info_1 = require("../../Core/Common/Info"),
    Log_1 = require("../../Core/Common/Log"),
    ModelBase_1 = require("../../Core/Framework/ModelBase"),
    Rotator_1 = require("../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    Platform_1 = require("../../Launcher/Platform/Platform"),
    GameSettingsDeviceRender_1 = require("../GameSettings/GameSettingsDeviceRender"),
    Global_1 = require("../Global"),
    CloudGameManager_1 = require("../Manager/CloudGameManager"),
    ModelManager_1 = require("../Manager/ModelManager"),
    CameraModelInstance_1 = require("./CameraModelInstance"),
    MIN_PHYSICAL_DENSITY_DPI = 160,
    DEFAULT_DPI = 180;
var EHideHeadDisabledEnum;
exports.MAIN_CAMERA = "MainCamera", exports.CAMER_DEFAULT_NEAR_CLIP = 10, (EHideHeadDisabledEnum = exports
        .EHideHeadDisabledEnum || (exports.EHideHeadDisabledEnum = {}))
    .UI = "UI";
class SeqCameraThings {
    constructor() {
        this.CameraLocation = Vector_1.Vector.Create()
            .ToUeVector(), this.CameraRotation = Rotator_1.Rotator.Create()
            .ToUeRotator(), this.CameraScale = Vector_1.Vector.Create()
            .ToUeVector(), this.OriginRootTransform = void 0, this.ConstrainAspectRatio = !1, this.CurrentAperture =
            0, this.CurrentFocalLength = 0, this.FocusSettings = void 0, this.LensSettings = void 0, this
            .FieldOfView = 0
    }
}
exports.SeqCameraThings = SeqCameraThings;
class CameraSpecificLockTarget {
    constructor(t, e, i) {
        this.Type = t, this.Id = e, this.Priority = i, this.MarkDelete = !1
    }
    IsValid() {
        return !0
    }
}
class CameraSpecificLockEntity extends(exports.CameraSpecificLockTarget = CameraSpecificLockTarget) {
    constructor(t, e, i) {
        super(0, i, e), this.EntityId = t, this.Priority = e, this.Id = i
    }
    IsValid() {
        return ModelManager_1.ModelManager.CharacterModel.GetHandle(this.EntityId)
            ?.Valid ?? !1
    }
}
exports.CameraSpecificLockEntity = CameraSpecificLockEntity;
class CameraSpecificLocLocation extends CameraSpecificLockTarget {
    constructor(t, e, i) {
        super(1, i, e), this.Location = t, this.Priority = e, this.Id = i
    }
}
exports.CameraSpecificLocLocation = CameraSpecificLocLocation;
class CameraModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.MainModel = new CameraModelInstance_1.CameraModelInstance(exports
            .MAIN_CAMERA), this.LL0 = new Map, this.xOn = 0, this.POn = 0, this.BOn = 0, this.wOn = 0, this
            .OF_ = 0, this.GF_ = 0, this.FF_ = 0, this.NF_ = 0, this.bOn = 0, this.VF_ = 0, this
            .MobileDensityYawScale = 0, this.MobileDensityPitchScale = 0
    }
    CreateSeparateCameraModel(t) {
        var e = this.GetSeparateCameraModel(t);
        return e || (e = new CameraModelInstance_1.CameraModelInstance(t), this.LL0.set(t, e), e.Init(), e)
    }
    GetSeparateCameraModel(t = exports.MAIN_CAMERA) {
        return t === exports.MAIN_CAMERA ? this.MainModel : this.LL0.has(t) ? this.LL0.get(t) : void 0
    }
    HasSeparateCamera() {
        return 0 < this.LL0.size
    }
    DestroySeparateCameraModel(t) {
        var e;
        t !== exports.MAIN_CAMERA && (e = this.GetSeparateCameraModel(t)) && (e.Clear(), this.LL0.delete(t))
    }
    OnInit() {
        return this.jF_(), this.MainModel.Init()
    }
    ModelIterator(t) {
        t(this.MainModel);
        for (var [, e] of this.LL0) t(e)
    }
    OnClear() {
        return this.ModelIterator(t => {
                t.Clear()
            }), this.LL0.clear(), Global_1.Global.CharacterController?.RemoveAdditionalPlayerCameraManagers(), !
            0
    }
    jF_() {
        Info_1.Info.IsMobilePlatform() ? 2 === Info_1.Info.PlatformType && Platform_1.Platform
        .IsHuaWeiDevice() || Platform_1.Platform.IsHonorDevice() ? this.HF_() : this.$F_() : CloudGameManager_1
            .CloudGameManager.IsCloudGame ? this.wL0() : (this.MobileDensityYawScale = 1 / DEFAULT_DPI, this
                .MobileDensityPitchScale = 1 / DEFAULT_DPI)
    }
    HF_() {
        var t = cpp_1.KuroScreen.GetPhysicalScreenResolution(),
            e = t.X,
            t = t.Y,
            i = cpp_1.KuroScreen.GetPhysicalScreenResolutionV2(),
            s = i.X,
            i = i.Y,
            a = cpp_1.KuroScreen.GetDisplayScreenResolution(),
            h = a.X,
            a = a.Y,
            r = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDefaultScreenResolution(),
            o = r.X,
            r = r.Y;
        this.BOn = Math.max(e, t), this.wOn = Math.min(e, t), this.OF_ = Math.max(s, i), this.GF_ = Math.min(s,
                i), this.FF_ = Math.max(h, a), this.NF_ = Math.min(h, a), this.xOn = Math.max(o, r), this.POn =
            Math.min(o, r), this.bOn = Math.max(cpp_1.KuroScreen.GetPhysicalScreenDensityDPI(),
                MIN_PHYSICAL_DENSITY_DPI), this.VF_ = this.BOn / this.FF_ * this.bOn, (MathUtils_1.MathUtils
                .IsNearlyEqual(this.OF_, 0) || MathUtils_1.MathUtils.IsNearlyEqual(this.GF_, 0)) && (this.OF_ =
                this.xOn, this.GF_ = this.POn), this.MobileDensityYawScale = this.OF_ / (this.xOn * this.VF_),
            this.MobileDensityPitchScale = this.GF_ / (this.POn * this.VF_), Log_1.Log.CheckInfo() && Log_1.Log
            .Info("Camera", 57, "CameraModel HuaWeiParam", ["GameScreenWidth", this.xOn], ["GameScreenHeight",
                this.POn
            ], ["PhysicalScreenWidth", this.BOn], ["PhysicalScreenHeight", this.wOn], [
                "PhysicalScreenWidthV2", this.OF_
            ], ["PhysicalScreenHeightV2", this.GF_], ["DisplayScreenWidth", this.FF_], [
                "DisplayScreenHeight", this.NF_
            ], ["PhysicalDensityDpi", this.bOn], ["RealPhysicalDensityDpi", this.VF_], [
                "MobileDensityYawScale", this.MobileDensityYawScale
            ], ["MobileDensityPitchScale", this.MobileDensityPitchScale])
    }
    $F_() {
        var t = cpp_1.KuroScreen.GetPhysicalScreenResolution(),
            e = t.X,
            t = t.Y,
            i = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDefaultScreenResolution(),
            s = i.X,
            i = i.Y;
        this.xOn = Math.max(s, i), this.POn = Math.min(s, i), this.BOn = Math.max(e, t), this.wOn = Math.min(e,
                t), 1 === Info_1.Info.PlatformType ? this.bOn = Math.max(cpp_1.KuroScreen
                .ComputePhysicalScreenDensity(), MIN_PHYSICAL_DENSITY_DPI) : this.bOn = Math.max(cpp_1
                .KuroScreen.GetPhysicalScreenDensityDPI(), MIN_PHYSICAL_DENSITY_DPI), (MathUtils_1.MathUtils
                .IsNearlyEqual(this.BOn, 0) || MathUtils_1.MathUtils.IsNearlyEqual(this.wOn, 0)) && (this.BOn =
                this.xOn, this.wOn = this.POn), this.MobileDensityYawScale = this.BOn / (this.xOn * this.bOn),
            this.MobileDensityPitchScale = this.wOn / (this.POn * this.bOn), Log_1.Log.CheckInfo() && Log_1.Log
            .Info("Camera", 57, "CameraModel MobileParam", ["GameScreenWidth", this.xOn], ["GameScreenHeight",
                this.POn
            ], ["PhysicalScreenWidth", this.BOn], ["PhysicalScreenHeight", this.wOn], ["PhysicalDensityDpi",
                this.bOn
            ], ["MobileDensityYawScale", this.MobileDensityYawScale], ["MobileDensityPitchScale", this
                .MobileDensityPitchScale
            ])
    }
    wL0() {
        var t = CloudGameManager_1.CloudGameManager.DeviceScreenWidth,
            e = CloudGameManager_1.CloudGameManager.DeviceScreenHeight,
            i = (this.bOn = CloudGameManager_1.CloudGameManager.CloudGameDpi, CloudGameManager_1
                .CloudGameManager.ScreenWidth),
            s = CloudGameManager_1.CloudGameManager.ScreenHeight;
        this.xOn = Math.max(i, s), this.POn = Math.min(i, s), this.BOn = Math.max(t, e), this.wOn = Math.min(t,
                e), (MathUtils_1.MathUtils.IsNearlyEqual(this.BOn, 0) || MathUtils_1.MathUtils.IsNearlyEqual(
                this.wOn, 0)) && (this.BOn = this.xOn, this.wOn = this.POn), this.MobileDensityYawScale = this
            .BOn / (this.xOn * this.bOn), this.MobileDensityPitchScale = this.wOn / (this.POn * this.bOn), Log_1
            .Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "CameraModel CloudGameParam", ["GameScreenWidth",
                this.xOn
            ], ["GameScreenHeight", this.POn], ["PhysicalScreenWidth", this.BOn], ["PhysicalScreenHeight",
                this.wOn
            ], ["PhysicalDensityDpi", this.bOn], ["MobileDensityYawScale", this.MobileDensityYawScale], [
                "MobileDensityPitchScale", this.MobileDensityPitchScale
            ])
    }
}
exports.CameraModel = CameraModel;
//# sourceMappingURL=CameraModel.js.map
