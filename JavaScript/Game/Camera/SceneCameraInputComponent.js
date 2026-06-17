"use strict";
var __decorate = this && this.__decorate || function (t, i, s, h) {
    var e, a = arguments.length,
        r = a < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, h);
    else
        for (var _ = t.length - 1; 0 <= _; _--)(e = t[_]) && (r = (a < 3 ? e(r) : 3 < a ? e(i, s, r) : e(i, s)) ||
            r);
    return 3 < a && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneCameraInputComponent = void 0;
const Info_1 = require("../../Core/Common/Info"),
    Log_1 = require("../../Core/Common/Log"),
    EntityComponent_1 = require("../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../Core/Entity/RegisterComponent"),
    Quat_1 = require("../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../Manager/ModelManager"),
    SceneCameraDisplayComponent_1 = require("./SceneCameraDisplayComponent"),
    DEFAULT_FPS = 60,
    TOUCH_DEFAULT_PARAM = 3,
    DEFAULT_DPI = 180,
    DEFAULT_GAMEPAD_INPUT_RATE = 1;
let SceneCameraInputComponent = class SceneCameraInputComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.xL0 = void 0, this.ZPr = void 0, this.bep = !1, this.wep = 0, this.Pep = 0,
            this.Aep = void 0, this.qOn = 0, this.GOn = 0, this.fle = Rotator_1.Rotator.Create(), this.Uep =
            new SceneCameraDisplayComponent_1.SceneFixInputData, this.lyp = Rotator_1.Rotator.Create(), this
            ._yp = Rotator_1.Rotator.Create(), this.uyp = Quat_1.Quat.Create(), this.lwm = Quat_1.Quat.Create(),
            this.cyp = Quat_1.Quat.Create(), this.dyp = Quat_1.Quat.Create(), this.myp = Vector_1.Vector
            .Create(), this.gyp = Vector_1.Vector.Create(), this.fyp = Vector_1.Vector.Create(), this.y6l =
            Vector_1.Vector.Create(), this.iFp = !1, this.rFp = 0, this.oFp = 0, this.nFp = Quat_1.Quat
        .Create(), this.sFp = Quat_1.Quat.Create()
    }
    get CameraModel() {
        return this.xL0
    }
    Dep() {
        this.wep = 0, this.Pep = 0, this.bep = !1
    }
    xep() {
        return !(!this.ZPr || !this.ZPr.CurSceneSubCamera) && (this.Aep = this.ZPr.CurSceneSubCamera, this.fle
            .DeepCopy(this.Aep.StartRotation), this.Aep.FixInputData ? this.Uep.DeepCopy(this.Aep
                .FixInputData) : this.Uep.Reset(), this.Aep.CanAcceptInput)
    }
    OnCreate(t) {
        return this.xL0 = t, !0
    }
    OnStart() {
        return this.ZPr = this.Entity.GetComponent(7), this.jF_(), this.ZPr.Valid
    }
    OnEnd() {
        return this.ZPr = void 0, !(this.Aep = void 0)
    }
    OnTick(t) {
        var i;
        this.iFp ? this.aFp(t) : (this.xep() && (t = this.CameraModel?.FightCamera?.LogicComponent) && (this
            .UpdateCameraRotationInput(t), i = this.Aep.Camera?.K2_GetActorRotation(), this.lyp
            .DeepCopy(i), t.IsInNormalGravityMode() ? this.bep && (this.Bep(), this.kep()) : (this.y6l
                .DeepCopy(t.GravityUp), this.lyp.Quaternion(this.uyp), this.bep && (this.fle.Quaternion(
                    this.lwm), this.qep(), this.Gep(), this.Oep()), this.Fep(), this.uyp.Rotator(this
                    .lyp), this.kep())), this.Dep())
    }
    UpdateCameraRotationInput(s) {
        s = s.CharacterEntityHandle;
        if (s && s.IsInit) {
            s = s.Entity?.GetComponent(69);
            if (s) {
                let [t, i] = s.GetCameraInput();
                var s = Math.abs(t) >= MathUtils_1.MathUtils.KindaSmallNumber,
                    h = Math.abs(i) >= MathUtils_1.MathUtils.KindaSmallNumber;
                this.bep = s || h, this.Nlh() ? (t *= DEFAULT_GAMEPAD_INPUT_RATE, i *=
                        DEFAULT_GAMEPAD_INPUT_RATE) : Info_1.Info.IsInKeyBoard() ? (t *= ModelManager_1
                        .ModelManager.CharacterModel.SelfCenteredTimeDilation, i *= ModelManager_1.ModelManager
                        .CharacterModel.SelfCenteredTimeDilation, t /= DEFAULT_FPS, i /= DEFAULT_FPS) : this
                    .eut() && (t *= DEFAULT_DPI * this.qOn, i *= DEFAULT_DPI * this.GOn, t /=
                        TOUCH_DEFAULT_PARAM, i /= TOUCH_DEFAULT_PARAM), this.Pep = t * this.Uep.YawInputSpeed,
                    this.wep = -i * this.Uep.PitchInputSpeed
            } else this.Dep()
        } else this.Dep()
    }
    eut() {
        return Info_1.Info.IsInTouch() || Info_1.Info.IsInGamepad() && !!ModelManager_1.ModelManager
            .ControlScreenModel?.IsTouching
    }
    Nlh() {
        return Info_1.Info.IsInGamepad() && !ModelManager_1.ModelManager.ControlScreenModel?.IsTouching
    }
    Bep() {
        var t = this.wep,
            i = this.Pep;
        this.lyp.Pitch = MathUtils_1.MathUtils.WrapAngle(this.lyp.Pitch + t), this.lyp.Yaw = MathUtils_1
            .MathUtils.WrapAngle(this.lyp.Yaw + i), this.Cyp(this.Uep, this.fle)
    }
    Nep(t, i, s, h) {
        t = MathUtils_1.MathUtils.WrapAngle(t - i), t = MathUtils_1.MathUtils.Clamp(t, s, h);
        return MathUtils_1.MathUtils.WrapAngle(t + i)
    }
    Cyp(t, i) {
        this.lyp.Pitch = this.Nep(this.lyp.Pitch, i.Pitch, t.PitchLimitMin, t.PitchLimitMax), this.lyp.Yaw =
            this.Nep(this.lyp.Yaw, i.Yaw, t.YawLimitMin, t.YawLimitMax)
    }
    qep() {
        var t = this.wep,
            i = this.Pep;
        Quat_1.Quat.ConstructorByAxisAngle(this.y6l, i * MathUtils_1.MathUtils.DegToRad, this.cyp), this.cyp
            .Multiply(this.uyp, this.dyp), this.uyp.DeepCopy(this.dyp), this._yp.Set(t, 0, 0), this._yp
            .Quaternion(this.cyp), this.uyp.Multiply(this.cyp, this.dyp), this.uyp.DeepCopy(this.dyp)
    }
    Fep() {
        this.uyp.RotateVector(Vector_1.Vector.ForwardVectorProxy, this.myp), MathUtils_1.MathUtils
            .LookRotationForwardFirst(this.myp, this.y6l, this.uyp)
    }
    Gep() {
        this.lwm.RotateVector(Vector_1.Vector.ForwardVectorProxy, this.myp);
        var t = Math.asin(MathUtils_1.MathUtils.Clamp(this.myp.DotProduct(this.y6l), -1, 1)) * MathUtils_1
            .MathUtils.RadToDeg,
            i = (this.uyp.RotateVector(Vector_1.Vector.ForwardVectorProxy, this.gyp), Math.asin(MathUtils_1
                .MathUtils.Clamp(this.gyp.DotProduct(this.y6l), -1, 1)) * MathUtils_1.MathUtils.RadToDeg),
            i = MathUtils_1.MathUtils.WrapAngle(i - t),
            t = MathUtils_1.MathUtils.Clamp(i, this.Uep.PitchLimitMin, this.Uep.PitchLimitMax);
        Math.abs(t - i) > MathUtils_1.MathUtils.KindaSmallNumber && (this._yp.Set(t - i, 0, 0), this._yp
            .Quaternion(this.cyp), this.uyp.Multiply(this.cyp, this.dyp), this.uyp.DeepCopy(this.dyp))
    }
    Oep() {
        this.lwm.RotateVector(Vector_1.Vector.ForwardVectorProxy, this.myp);
        var t = this.myp.DotProduct(this.y6l),
            t = (this.y6l.Multiply(t, this.fyp), this.myp.SubtractionEqual(this.fyp), this.myp.Normalize(), this
                .uyp.RotateVector(Vector_1.Vector.ForwardVectorProxy, this.gyp), this.gyp.DotProduct(this.y6l)),
            t = (this.y6l.Multiply(t, this.fyp), this.gyp.SubtractionEqual(this.fyp), this.gyp.Normalize(),
                MathUtils_1.MathUtils.GetAngleByVectorDot(this.myp, this.gyp)),
            i = (this.myp.CrossProduct(this.gyp, this.fyp), 0 <= this.fyp.DotProduct(this.y6l) ? 1 : -1),
            t = t * i,
            i = MathUtils_1.MathUtils.Clamp(t, this.Uep.YawLimitMin, this.Uep.YawLimitMax);
        Math.abs(i - t) > MathUtils_1.MathUtils.KindaSmallNumber && (i = i - t, Quat_1.Quat
            .ConstructorByAxisAngle(this.y6l, i * MathUtils_1.MathUtils.DegToRad, this.cyp), this.cyp
            .Multiply(this.uyp, this.dyp), this.uyp.DeepCopy(this.dyp))
    }
    kep() {
        this.Aep.Camera.K2_SetActorRotation(this.lyp.ToUeRotator(), !1)
    }
    jF_() {
        var t = ModelManager_1.ModelManager.CameraModel;
        this.qOn = t.MobileDensityYawScale, this.GOn = t.MobileDensityPitchScale
    }
    SetLookAtTarget(t, i) {
        var s = this.ZPr.CurSceneSubCamera.Camera;
        s?.IsValid() && (this.myp.DeepCopy(t), this.gyp.DeepCopy(s.D_K2_GetActorLocation()), this.myp
            .SubtractionEqual(this.gyp), MathUtils_1.MathUtils.IsNearlyZero(this.myp.SizeSquared()) ? Log_1
            .Log.CheckWarn() && Log_1.Log.Warn("Camera", 104, "尝试让相机看向一个与相机位置重合的点，危险操作已被阻止") : (s = !(t =
                    this.CameraModel?.FightCamera?.LogicComponent) || t.IsInNormalGravityMode(), this.y6l
                .DeepCopy(t && !s ? t.GravityUp : Vector_1.Vector.UpVectorProxy), MathUtils_1.MathUtils
                .LookRotationForwardFirst(this.myp, this.y6l, this.uyp), t = this.ZPr.CurSceneSubCamera,
                s || (t.StartRotation.Quaternion(this.lwm), t.CanAcceptInput && t.FixInputData ? this.Uep
                    .DeepCopy(t.FixInputData) : this.Uep.Reset(), this.Gep(), this.Oep(), this.Fep()), i <=
                0 ? (this.uyp.Rotator(this.lyp), s && t.CanAcceptInput && t.FixInputData && this.Cyp(t
                    .FixInputData, t.StartRotation), t.Camera.K2_SetActorRotation(this.lyp
                .ToUeRotator(), !1), this.iFp = !1) : (s && t.CanAcceptInput && t.FixInputData ? (this.uyp
                        .Rotator(this.lyp), this.Cyp(t.FixInputData, t.StartRotation), this.lyp.Quaternion(
                            this.sFp)) : this.sFp.DeepCopy(this.uyp), s = t.Camera.K2_GetActorRotation(),
                    this.lyp.DeepCopy(s), this.lyp.Quaternion(this.nFp), this.iFp = !0, this.rFp = 0, this
                    .oFp = i)))
    }
    aFp(t) {
        var i, s = this.ZPr.CurSceneSubCamera.Camera;
        (!s?.IsValid() || (this.rFp += t, t = MathUtils_1.MathUtils.Clamp(this.rFp / this.oFp, 0, 1), Quat_1
            .Quat.Slerp(this.nFp, this.sFp, t, this.uyp), (i = this.CameraModel?.FightCamera
                ?.LogicComponent) && !i.IsInNormalGravityMode() && i && (this.y6l.DeepCopy(i.GravityUp),
                this.Fep()), this.uyp.Rotator(this.lyp), s.K2_SetActorRotation(this.lyp.ToUeRotator(), !1),
            1 <= t)) && (this.iFp = !1)
    }
    OnClear() {
        return !(this.xL0 = void 0)
    }
};
SceneCameraInputComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(369)], SceneCameraInputComponent),
    exports.SceneCameraInputComponent = SceneCameraInputComponent;
//# sourceMappingURL=SceneCameraInputComponent.js.map
