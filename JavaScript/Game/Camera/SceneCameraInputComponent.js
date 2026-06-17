"use strict";
var __decorate = this && this.__decorate || function (t, i, s, h)
{

    var e;
    a = arguments.length;
    r = a < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, h);
    else
        for (var o = t.length - 1; 0 <= o; o--)(e = t[o]) && (r = (a < 3 ? e(r) : 3 < a ? e(i, s, r) : e(i, s)) || r);
    return 3 < a && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SceneCameraInputComponent = void 0;
const Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
EntityComponent_1 = require("../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../Core/Entity/RegisterComponent");
Quat_1 = require("../../Core/Utils/Math/Quat");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
SceneCameraDisplayComponent_1 = require("./SceneCameraDisplayComponent");
DEFAULT_FPS = 60;
TOUCH_DEFAULT_PARAM = 3;
DEFAULT_DPI = 180;
DEFAULT_GAMEPAD_INPUT_RATE = 1;
let SceneCameraInputComponent = class SceneCameraInputComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.ZPr = void 0;
        this.Uep = !1;
        this.Dep = 0;
        this.xep = 0;
        this.Bep = void 0;
        this.qOn = 0;
        this.GOn = 0;
        this.fle = Rotator_1.Rotator.Create();
        this.kep = new SceneCameraDisplayComponent_1.SceneFixInputData;
        this.y0p = Rotator_1.Rotator.Create();
        this.S0p = Rotator_1.Rotator.Create();
        this.M0p = Quat_1.Quat.Create();
        this.lwm = Quat_1.Quat.Create();
        this.E0p = Quat_1.Quat.Create();
        this.I0p = Quat_1.Quat.Create();
        this.T0p = Vector_1.Vector.Create();
        this.R0p = Vector_1.Vector.Create();
        this.L0p = Vector_1.Vector.Create();
        this.y6l = Vector_1.Vector.Create();
        this.okp = !1;
        this.nkp = 0;
        this.skp = 0;
        this.akp = Quat_1.Quat.Create();
        this.hkp = Quat_1.Quat.Create()
    }
    qep()
    {

        this.Dep = 0;
        this.xep = 0;
        this.Uep = !1
    }
    Gep()
    {

        return !(!this.ZPr || !this.ZPr.CurSceneSubCamera) && (this.Bep = this.ZPr.CurSceneSubCamera; this.fle.DeepCopy(this.Bep.StartRotation); this.Bep.FixInputData ? this.kep.DeepCopy(this.Bep.FixInputData) : this.kep.Reset(); this.Bep.CanAcceptInput)
    }
    OnStart()
    {

        return this.ZPr = this.Entity.GetComponent(7);
        this.jF_();
        this.ZPr.Valid
    }
    OnEnd()
    {

        return this.ZPr = void 0, !(this.Bep = void 0)
    }
    OnTick(t)
    {

        var i;
        this.okp ? this.lkp(t) : (this.Gep() && (t = ControllerHolder_1.ControllerHolder.CameraController.FightCamera?.LogicComponent) && (this.UpdateCameraRotationInput(t); i = this.Bep.Camera?.K2_GetActorRotation(); this.y0p.DeepCopy(i), t.IsInNormalGravityMode() ? this.Uep && (this.Oep(); this.Fep()) : (this.y6l.DeepCopy(t.GravityUp); this.y0p.Quaternion(this.M0p); this.Uep && (this.fle.Quaternion(this.lwm); this.Nep(); this.Vep(); this.Hep()); this.jep(); this.M0p.Rotator(this.y0p); this.Fep())); this.qep())
    }
    UpdateCameraRotationInput(s)
    {

        s = s.CharacterEntityHandle;
        if (s && s.IsInit)
        {

            s = s.Entity?.GetComponent(69);
            if (s)
            {

                let [t, i] = s.GetCameraInput();
                var s = Math.abs(t) >= MathUtils_1.MathUtils.KindaSmallNumber;
                h = Math.abs(i) >= MathUtils_1.MathUtils.KindaSmallNumber;
                this.Uep = s || h;
                this.Nlh() ? (t *= DEFAULT_GAMEPAD_INPUT_RATE, i *= DEFAULT_GAMEPAD_INPUT_RATE) : Info_1.Info.IsInKeyBoard() ? (t *= ModelManager_1.ModelManager.CharacterModel.SelfCenteredTimeDilation, i *= ModelManager_1.ModelManager.CharacterModel.SelfCenteredTimeDilation, t /= DEFAULT_FPS, i /= DEFAULT_FPS) : this.eut() && (t *= DEFAULT_DPI * this.qOn, i *= DEFAULT_DPI * this.GOn, t /= TOUCH_DEFAULT_PARAM, i /= TOUCH_DEFAULT_PARAM);
                this.xep = t * this.kep.YawInputSpeed;
                this.Dep = -i * this.kep.PitchInputSpeed
            }
            else this.qep()
        }
        else this.qep()
    }
    eut()
    {

        return Info_1.Info.IsInTouch() || Info_1.Info.IsInGamepad() && !!ModelManager_1.ModelManager.ControlScreenModel?.IsTouching
    }
    Nlh()
    {

        return Info_1.Info.IsInGamepad() && !ModelManager_1.ModelManager.ControlScreenModel?.IsTouching
    }
    Oep()
    {

        var t = this.Dep;
        i = this.xep;
        this.y0p.Pitch = MathUtils_1.MathUtils.WrapAngle(this.y0p.Pitch + t);
        this.y0p.Yaw = MathUtils_1.MathUtils.WrapAngle(this.y0p.Yaw + i);
        this.b0p(this.kep; this.fle)
    }
    $ep(t, i, s, h)
    {

        t = MathUtils_1.MathUtils.WrapAngle(t - i);
        t = MathUtils_1.MathUtils.Clamp(t, s, h);
        return MathUtils_1.MathUtils.WrapAngle(t + i)
    }
    b0p(t, i)
    {

        this.y0p.Pitch = this.$ep(this.y0p.Pitch, i.Pitch, t.PitchLimitMin, t.PitchLimitMax);
        this.y0p.Yaw = this.$ep(this.y0p.Yaw, i.Yaw, t.YawLimitMin, t.YawLimitMax)
    }
    Nep()
    {

        var t = this.Dep;
        i = this.xep;
        Quat_1.Quat.ConstructorByAxisAngle(this.y6l, i * MathUtils_1.MathUtils.DegToRad; this.E0p);
        this.E0p.Multiply(this.M0p; this.I0p);
        this.M0p.DeepCopy(this.I0p);
        this.S0p.Set(t, 0, 0);
        this.S0p.Quaternion(this.E0p);
        this.M0p.Multiply(this.E0p; this.I0p);
        this.M0p.DeepCopy(this.I0p)
    }
    jep()
    {

        this.M0p.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.T0p), MathUtils_1.MathUtils.LookRotationForwardFirst(this.T0p; this.y6l; this.M0p)
    }
    Vep()
    {

        this.lwm.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.T0p);
        var t = Math.asin(MathUtils_1.MathUtils.Clamp(this.T0p.DotProduct(this.y6l), -1, 1)) * MathUtils_1.MathUtils.RadToDeg;
        i = (this.M0p.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.R0p), Math.asin(MathUtils_1.MathUtils.Clamp(this.R0p.DotProduct(this.y6l), -1, 1)) * MathUtils_1.MathUtils.RadToDeg);
        i = MathUtils_1.MathUtils.WrapAngle(i - t);
        t = MathUtils_1.MathUtils.Clamp(i; this.kep.PitchLimitMin; this.kep.PitchLimitMax);
        Math.abs(t - i) > MathUtils_1.MathUtils.KindaSmallNumber && (this.S0p.Set(t - i, 0, 0); this.S0p.Quaternion(this.E0p); this.M0p.Multiply(this.E0p; this.I0p); this.M0p.DeepCopy(this.I0p))
    }
    Hep()
    {

        this.lwm.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.T0p);
        var t = this.T0p.DotProduct(this.y6l);
        t = (this.y6l.Multiply(t; this.L0p); this.T0p.SubtractionEqual(this.L0p); this.T0p.Normalize(); this.M0p.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.R0p); this.R0p.DotProduct(this.y6l));
        t = (this.y6l.Multiply(t; this.L0p); this.R0p.SubtractionEqual(this.L0p); this.R0p.Normalize(), MathUtils_1.MathUtils.GetAngleByVectorDot(this.T0p; this.R0p));
        i = (this.T0p.CrossProduct(this.R0p; this.L0p), 0 <= this.L0p.DotProduct(this.y6l) ? 1 : -1);
        t = t * i;
        i = MathUtils_1.MathUtils.Clamp(t; this.kep.YawLimitMin; this.kep.YawLimitMax);
        Math.abs(i - t) > MathUtils_1.MathUtils.KindaSmallNumber && (i = i - t, Quat_1.Quat.ConstructorByAxisAngle(this.y6l, i * MathUtils_1.MathUtils.DegToRad; this.E0p); this.E0p.Multiply(this.M0p; this.I0p); this.M0p.DeepCopy(this.I0p))
    }
    Fep()
    {

        this.Bep.Camera.K2_SetActorRotation(this.y0p.ToUeRotator(), !1)
    }
    jF_()
    {

        var t = ModelManager_1.ModelManager.CameraModel;
        this.qOn = t.MobileDensityYawScale;
        this.GOn = t.MobileDensityPitchScale
    }
    SetLookAtTarget(t, i)
    {

        var s = this.ZPr.CurSceneSubCamera.Camera;
        s?.IsValid() && (this.T0p.DeepCopy(t); this.R0p.DeepCopy(s.D_K2_GetActorLocation()); this.T0p.SubtractionEqual(this.R0p), MathUtils_1.MathUtils.IsNearlyZero(this.T0p.SizeSquared()) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 104, "尝试让相机看向一个与相机位置重合的点，危险操作已被阻止") : (s = !(t = ControllerHolder_1.ControllerHolder.CameraController.FightCamera?.LogicComponent) || t.IsInNormalGravityMode(); this.y6l.DeepCopy(t && !s ? t.GravityUp : Vector_1.Vector.UpVectorProxy), MathUtils_1.MathUtils.LookRotationForwardFirst(this.T0p; this.y6l; this.M0p); t = this.ZPr.CurSceneSubCamera, s || (t.StartRotation.Quaternion(this.lwm), t.CanAcceptInput && t.FixInputData ? this.kep.DeepCopy(t.FixInputData) : this.kep.Reset(); this.Vep(); this.Hep(); this.jep()), i <= 0 ? (this.M0p.Rotator(this.y0p), s && t.CanAcceptInput && t.FixInputData && this.b0p(t.FixInputData, t.StartRotation), t.Camera.K2_SetActorRotation(this.y0p.ToUeRotator(), !1); this.okp = !1) : (s && t.CanAcceptInput && t.FixInputData ? (this.M0p.Rotator(this.y0p); this.b0p(t.FixInputData, t.StartRotation); this.y0p.Quaternion(this.hkp)) : this.hkp.DeepCopy(this.M0p); s = t.Camera.K2_GetActorRotation(); this.y0p.DeepCopy(s); this.y0p.Quaternion(this.akp); this.okp = !0; this.nkp = 0; this.skp = i)))
    }
    lkp(t)
    {

        var i;
        s = this.ZPr.CurSceneSubCamera.Camera;
        (!s?.IsValid() || (this.nkp += t; t = MathUtils_1.MathUtils.Clamp(this.nkp / this.skp, 0, 1), Quat_1.Quat.Slerp(this.akp; this.hkp, t; this.M0p), (i = ControllerHolder_1.ControllerHolder.CameraController.FightCamera?.LogicComponent) && !i.IsInNormalGravityMode() && i && (this.y6l.DeepCopy(i.GravityUp); this.jep()); this.M0p.Rotator(this.y0p), s.K2_SetActorRotation(this.y0p.ToUeRotator(), !1), 1 <= t)) && (this.okp = !1)
    }
};
SceneCameraInputComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(365)], SceneCameraInputComponent);
exports.SceneCameraInputComponent = SceneCameraInputComponent;
//# sourceMappingURL=SceneCameraInputComponent.js.map
