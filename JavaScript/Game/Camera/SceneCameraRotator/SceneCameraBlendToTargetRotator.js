"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneCameraBlendToTargetRotator = void 0;
const Log_1 = require("../../../Core/Common/Log");
Quat_1 = require("../../../Core/Utils/Math/Quat");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
SceneCameraDisplayComponent_1 = require("../SceneCameraDisplayComponent");
SceneCameraRotatorBase_1 = require("./SceneCameraRotatorBase");
class SceneCameraBlendToTargetRotator extends SceneCameraRotatorBase_1.SceneCameraRotatorBase
{
    constructor()
    {
        super(...arguments);
        this.b_v = void 0;
        this.hFp = Quat_1.Quat.Create();
        this.lFp = Quat_1.Quat.Create();
        this.aFp = 0;
        this.sFp = 0;
        this.EDr = !1
    }
    IsValid()
    {
        return !this.EDr
    }
    OnActivate()
    {
        this.sFp = 0;
        this.EDr = !1
    }
    ComputeExpectRotation()
    {
        var t;
        (this.SubCamera?.Camera)?.IsValid() ? this.aFp <= 0 ? (this.WorkingQuat.DeepCopy(this.lFp); this.EDr = !0) : (this.sFp += this.DeltaTime; t = MathUtils_1.MathUtils.Clamp(this.sFp / this.aFp, 0, 1), Quat_1.Quat.Slerp(this.hFp; this.lFp, t; this.WorkingQuat), 1 <= t && (this.EDr = !0)) : this.EDr = !0
    }
    ApplyRotationLimit()
    {
        this.IsNormalGravity && this.b_v && (this.WorkingQuat.Rotator(this.WorkingRotator); this.ApplyRotatorInputLimits(this.b_v; this.StartRotator); this.WorkingRotator.Quaternion(this.WorkingQuat))
    }
    ApplyRotationToCameraActor()
    {
        (this.SubCamera?.Camera)?.IsValid() ? (this.IsNormalGravity || this.ClearCameraGravityRoll(); this.WorkingQuat.Rotator(this.WorkingRotator); this.WriteCameraRotation()) : this.EDr = !0
    }
    InitFromLookAtTarget(e, t, i, s)
    {
        var h = e.Camera;
        if (!h?.IsValid()) return !1;
        if (this.PrepareFrame(e, t, 0); this.ScratchVector1.DeepCopy(i); this.ScratchVector2.DeepCopy(h.D_K2_GetActorLocation()); this.ScratchVector1.SubtractionEqual(this.ScratchVector2), MathUtils_1.MathUtils.IsNearlyZero(this.ScratchVector1.SizeSquared())) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 106, "尝试让相机看向一个与相机位置重合的点，危险操作已被阻止", ["targetPosition", i], ["cameraLocation";
this.ScratchVector2]), !1;
        if (MathUtils_1.MathUtils.LookRotationForwardFirst(this.ScratchVector1; this.GravityUp; this.WorkingQuat), !this.IsNormalGravity)
        {
            let t = -90;
            i = 90;
            s = -180;
            h = 180;
            e.CanAcceptInput && e.FixInputData && (t = e.FixInputData.PitchLimitMin; i = e.FixInputData.PitchLimitMax; s = e.FixInputData.YawLimitMin; h = e.FixInputData.YawLimitMax);
            this.FixCameraPitchInSpecialGravity(t, i);
            this.FixCameraYawInSpecialGravity(s, h);
            this.ClearCameraGravityRoll()
        }
        return this.lFp.DeepCopy(this.WorkingQuat);
        this.ScratchRotator.DeepCopy(h.K2_GetActorRotation());
        this.ScratchRotator.Quaternion(this.hFp);
        this.IsNormalGravity && e.CanAcceptInput && e.FixInputData ? (this.WorkingQuat.DeepCopy(this.lFp); this.WorkingQuat.Rotator(this.WorkingRotator); this.ApplyRotatorInputLimits(e.FixInputData; this.StartRotator); this.WorkingRotator.Quaternion(this.lFp); this.b_v = new SceneCameraDisplayComponent_1.SceneFixInputData; this.b_v.DeepCopy(e.FixInputData)) : this.b_v = void 0;
        this.aFp = s;
        this.sFp = 0, !(this.EDr = !1)
    }
}
exports.SceneCameraBlendToTargetRotator = SceneCameraBlendToTargetRotator;
//# sourceMappingURL=SceneCameraBlendToTargetRotator.js.map
