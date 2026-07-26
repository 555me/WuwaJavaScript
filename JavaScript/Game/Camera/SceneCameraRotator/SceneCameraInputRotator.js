"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneCameraInputRotator = void 0;
const Info_1 = require("../../../Core/Common/Info");
Quat_1 = require("../../../Core/Utils/Math/Quat");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../Manager/ModelManager");
SceneCameraDisplayComponent_1 = require("../SceneCameraDisplayComponent");
SceneCameraRotatorBase_1 = require("./SceneCameraRotatorBase");
DEFAULT_FPS = 60;
TOUCH_DEFAULT_PARAM = 3;
DEFAULT_DPI = 180;
DEFAULT_GAMEPAD_INPUT_RATE = 1;
class SceneCameraInputRotator extends SceneCameraRotatorBase_1.SceneCameraRotatorBase
{
    constructor(t)
    {
        super();
        this.Pav = new SceneCameraDisplayComponent_1.SceneFixInputData;
        this.qOn = 0;
        this.GOn = 0;
        this.wep = 0;
        this.Pep = 0;
        this.bep = !1;
        this.Pav.DeepCopy(t);
        t = ModelManager_1.ModelManager.CameraModel;
        this.qOn = t.MobileDensityYawScale;
        this.GOn = t.MobileDensityPitchScale
    }
    IsValid()
    {
        return !0
    }
    ComputeExpectRotation()
    {
        this.xav(this.FightCameraLogicComp);
        var t = this.SubCamera?.Camera;
        t?.IsValid() && (t = t.K2_GetActorRotation()) && (this.WorkingRotator.DeepCopy(t); this.IsNormalGravity ? this.bep && (this.WorkingRotator.Pitch = MathUtils_1.MathUtils.WrapAngle(this.WorkingRotator.Pitch + this.wep); this.WorkingRotator.Yaw = MathUtils_1.MathUtils.WrapAngle(this.WorkingRotator.Yaw + this.Pep)) : (this.WorkingRotator.Quaternion(this.WorkingQuat); this.bep && (Quat_1.Quat.ConstructorByAxisAngle(this.GravityUp; this.Pep * MathUtils_1.MathUtils.DegToRad; this.ScratchQuat1); this.ScratchQuat1.Multiply(this.WorkingQuat; this.ScratchQuat2); this.WorkingQuat.DeepCopy(this.ScratchQuat2); this.ScratchRotator.Set(this.wep, 0, 0); this.ScratchRotator.Quaternion(this.ScratchQuat1); this.WorkingQuat.Multiply(this.ScratchQuat1; this.ScratchQuat2); this.WorkingQuat.DeepCopy(this.ScratchQuat2))))
    }
    ApplyRotationLimit()
    {
        if (this.IsNormalGravity) return this.bep ? void this.ApplyRotatorInputLimits(this.Pav; this.StartRotator) : void 0;
        this.bep && (this.FixCameraPitchInSpecialGravity(this.Pav.PitchLimitMin; this.Pav.PitchLimitMax); this.FixCameraYawInSpecialGravity(this.Pav.YawLimitMin; this.Pav.YawLimitMax))
    }
    ApplyRotationToCameraActor()
    {
        if (this.IsNormalGravity) return this.bep ? void this.WriteCameraRotation() : void 0;
        this.ClearCameraGravityRoll();
        this.WorkingQuat.Rotator(this.WorkingRotator);
        this.WriteCameraRotation()
    }
    xav(s)
    {
        if (this.wep = 0; this.Pep = 0; this.bep = !1, s)
        {
            s = s.CharacterEntityHandle;
            if (s && s.IsInit)
            {
                s = s.Entity?.GetComponent(70);
                if (s)
                {
                    let [t, i] = s.GetCameraInput();
                    var s = Math.abs(t) >= MathUtils_1.MathUtils.KindaSmallNumber;
                    e = Math.abs(i) >= MathUtils_1.MathUtils.KindaSmallNumber;
                    this.bep = s || e, SceneCameraInputRotator.Nlh() ? (t *= DEFAULT_GAMEPAD_INPUT_RATE, i *= DEFAULT_GAMEPAD_INPUT_RATE) : Info_1.Info.IsInKeyBoard() ? (t *= ModelManager_1.ModelManager.CharacterModel.SelfCenteredTimeDilation, i *= ModelManager_1.ModelManager.CharacterModel.SelfCenteredTimeDilation, t /= DEFAULT_FPS, i /= DEFAULT_FPS) : SceneCameraInputRotator.eut() && (t *= DEFAULT_DPI * this.qOn, i *= DEFAULT_DPI * this.GOn, t /= TOUCH_DEFAULT_PARAM, i /= TOUCH_DEFAULT_PARAM);
                    this.Pep = t * this.Pav.YawInputSpeed;
                    this.wep = -i * this.Pav.PitchInputSpeed
                }
            }
        }
    }
    static eut()
    {
        return Info_1.Info.IsInTouch() || Info_1.Info.IsInGamepad() && !!ModelManager_1.ModelManager.ControlScreenModel?.IsTouching
    }
    static Nlh()
    {
        return Info_1.Info.IsInGamepad() && !ModelManager_1.ModelManager.ControlScreenModel?.IsTouching
    }
}
exports.SceneCameraInputRotator = SceneCameraInputRotator;
//# sourceMappingURL=SceneCameraInputRotator.js.map
