"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CameraDiveController = void 0;
const Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
CameraUtility_1 = require("../CameraUtility");
CameraControllerBase_1 = require("./CameraControllerBase");
DEFAULT_VERTICAL_INPUT_ANGLE = 5;
DEFAULT_ADJUST_DELAY_TIME = 1;
DEFAULT_TARGET_UP_PITCH = 85;
DEFAULT_TARGET_DOWN_PITCH = -85;
DEFAULT_ANGULAR_SPEED = 60;
INPUT_STICKY_TIME = .1;
DIRECTION_SWITCH_DELAY = .15;
FADE_OUT_DURATION = .1;
MIN_TARGET_PITCH = -90;
MAX_TARGET_PITCH = 90;
MAX_VERTICAL_INPUT_ANGLE = 89.9;
class CameraDiveController extends CameraControllerBase_1.CameraControllerBase
{
    constructor(t)
    {
        super(t);
        this.DivingCameraTargetUpPitch = DEFAULT_TARGET_UP_PITCH;
        this.DivingCameraTargetDownPitch = DEFAULT_TARGET_DOWN_PITCH;
        this.DivingCameraAngularSpeed = DEFAULT_ANGULAR_SPEED;
        this.DivingCameraAdjustDelayTime = DEFAULT_ADJUST_DELAY_TIME;
        this.M9M = 0;
        this.E9M = 0;
        this.I9M = 0;
        this.T9M = 0;
        this.R9M = 0;
        this.w9M = 0;
        this.L9M = 0;
        this.P9M = 0;
        this.BIm = Rotator_1.Rotator.Create()
    }
    Name()
    {
        return "DiveController"
    }
    OnInit()
    {
        this.SetConfigMap(1, "DivingCameraTargetUpPitch");
        this.SetConfigMap(2, "DivingCameraTargetDownPitch");
        this.SetConfigMap(3, "DivingCameraAngularSpeed");
        this.SetConfigMap(4, "DivingCameraAdjustDelayTime");
        this.RegisterPairConfigKey(2, 1)
    }
    OnEnable()
    {
        this.b9M();
        this.p5r(0);
        this.Camera.CameraAdjustController.Lock(this);
        this.Camera.CameraAutoController.Lock(this);
        this.Camera.CameraSidestepController.Lock(this);
        this.Camera.CameraClimbController.Lock(this)
    }
    OnDisable()
    {
        this.Camera.CameraAdjustController.Unlock(this);
        this.Camera.CameraAutoController.Unlock(this);
        this.Camera.CameraSidestepController.Unlock(this);
        this.Camera.CameraClimbController.Unlock(this);
        this.b9M();
        this.p5r(0)
    }
    UpdateCustomEnableCondition()
    {
        return this.Camera.IsInDivingState()
    }
    UpdateInternal(t)
    {
        if (this.D9M(t); this.A9M()) this.b9M();
        this.p5r(0);
        else switch (this.M9M)
        {
            case 0:
                this.U9M(t);
                break;
            case 1:
                this.B9M(t);
                break;
            case 2:
                this.x9M(t)
        }
    }
    PostProcessConfig(t, i)
    {
        super.PostProcessConfig(t, i);
        this.DivingCameraTargetUpPitch = MathUtils_1.MathUtils.Clamp(this.DivingCameraTargetUpPitch, MIN_TARGET_PITCH, MAX_TARGET_PITCH);
        this.DivingCameraTargetDownPitch = MathUtils_1.MathUtils.Clamp(this.DivingCameraTargetDownPitch, MIN_TARGET_PITCH, MAX_TARGET_PITCH);
        this.DivingCameraAngularSpeed = Math.max(0; this.DivingCameraAngularSpeed);
        this.DivingCameraAdjustDelayTime = Math.max(0; this.DivingCameraAdjustDelayTime)
    }
    D9M(t)
    {
        var i = CameraDiveController.k9M(this.Camera.GetDivingDirection(); this.Camera.GravityDirect, DEFAULT_VERTICAL_INPUT_ANGLE);
        this.G9M(i, t)
    }
    G9M(t, i)
    {
        if (0 === t) return this.I9M = 0, (this.L9M = 0) === this.E9M ? void 0 : (this.P9M += i, void(this.P9M >= INPUT_STICKY_TIME && (this.E9M = 0)));
        this.P9M = 0;
        t === this.E9M ? (this.I9M = 0; this.L9M = 0) : (t !== this.I9M && (this.I9M = t; this.L9M = 0); this.L9M += i; i = 0 === this.E9M ? 0 : DIRECTION_SWITCH_DELAY; this.L9M >= i && (this.E9M = t; this.I9M = 0; this.L9M = 0))
    }
    U9M(t)
    {
        0 === this.E9M ? (this.R9M = 0; this.w9M = 0) : this.R9M !== this.E9M ? (this.R9M = this.E9M; this.w9M = 0) : (this.w9M += t; this.w9M >= this.DivingCameraAdjustDelayTime && (this.T9M = this.E9M; this.p5r(1)))
    }
    B9M(t)
    {
        0 === this.E9M ? (this.p5r(2); this.x9M(t)) : (this.T9M = this.E9M; this.O9M(t, 1))
    }
    x9M(t)
    {
        var i;
        0 !== this.E9M ? (this.T9M = this.E9M; this.p5r(1); this.O9M(t, 1)) : this.w9M >= FADE_OUT_DURATION ? (this.T9M = 0; this.p5r(0)) : (this.w9M += t; i = 1 - MathUtils_1.MathUtils.Clamp(this.w9M / FADE_OUT_DURATION, 0, 1); this.O9M(t, i))
    }
    p5r(t)
    {
        this.M9M = t, (this.w9M = 0) === t && (this.R9M = 0)
    }
    A9M()
    {
        return this.Camera.IsModifiedArmRotationPitch
    }
    b9M()
    {
        this.E9M = 0;
        this.I9M = 0;
        this.T9M = 0;
        this.R9M = 0;
        this.L9M = 0;
        this.P9M = 0
    }
    O9M(t, i)
    {
        var s, h;
        0 === this.T9M || i <= 0 || (CameraUtility_1.CameraUtility.GetRotatorInGravity(this.Camera.CurrentCamera.ArmRotation; this.BIm); h = 1 === this.T9M ? this.DivingCameraTargetUpPitch : this.DivingCameraTargetDownPitch; s = MathUtils_1.MathUtils.StandardizingPitch(this.BIm.Pitch); h = MathUtils_1.MathUtils.WrapAngle(h - s); i = this.DivingCameraAngularSpeed * i * t; this.BIm.Pitch = s + MathUtils_1.MathUtils.Clamp(h, -i, i), CameraUtility_1.CameraUtility.SetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation; this.BIm); this.Camera.IsModifiedArmRotationPitch = !0)
    }
    static k9M(t, i, s)
    {
        var h = t.Size();
        e = i.Size();
        return h <= MathUtils_1.MathUtils.SmallNumber || e <= MathUtils_1.MathUtils.SmallNumber || (t = -Vector_1.Vector.DotProduct(t, i) / (h * e); i = Math.cos(MathUtils_1.MathUtils.Clamp(s, 0, MAX_VERTICAL_INPUT_ANGLE) * MathUtils_1.MathUtils.DegToRad), Math.abs(t) < i) ? 0 : 0 < t ? 1 : 2
    }
}
exports.CameraDiveController = CameraDiveController;
//# sourceMappingURL=CameraDiveController.js.map
