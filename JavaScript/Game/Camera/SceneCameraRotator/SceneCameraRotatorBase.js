"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneCameraRotatorBase = void 0;
const Quat_1 = require("../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
class SceneCameraRotatorBase
{
    constructor()
    {
        this.SubCamera = void 0;
        this.FightCameraLogicComp = void 0;
        this.DeltaTime = 0;
        this.IsNormalGravity = !0;
        this.GravityUp = Vector_1.Vector.Create(0, 0, 1);
        this.StartRotator = Rotator_1.Rotator.Create();
        this.StartQuat = Quat_1.Quat.Create();
        this.WorkingRotator = Rotator_1.Rotator.Create();
        this.WorkingQuat = Quat_1.Quat.Create();
        this.ScratchRotator = Rotator_1.Rotator.Create();
        this.ScratchQuat1 = Quat_1.Quat.Create();
        this.ScratchQuat2 = Quat_1.Quat.Create();
        this.ScratchVector1 = Vector_1.Vector.Create();
        this.ScratchVector2 = Vector_1.Vector.Create();
        this.ScratchVector3 = Vector_1.Vector.Create()
    }
    OnActivate()
    {}
    OnDeactivate()
    {}
    OnTick(t, i, s)
    {
        this.PrepareFrame(t, i, s);
        this.ComputeExpectRotation();
        this.ApplyRotationLimit();
        this.ApplyRotationToCameraActor()
    }
    PrepareFrame(t, i, s)
    {
        this.SubCamera = t;
        this.FightCameraLogicComp = i;
        this.DeltaTime = s, t && i && (this.IsNormalGravity = i.IsInNormalGravityMode(); this.StartRotator.DeepCopy(t.StartRotation); this.StartRotator.Quaternion(this.StartQuat); this.GravityUp.DeepCopy(this.IsNormalGravity ? Vector_1.Vector.UpVectorProxy : i.GravityUp))
    }
    ClearCameraGravityRoll()
    {
        this.WorkingQuat.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.ScratchVector1), MathUtils_1.MathUtils.LookRotationForwardFirst(this.ScratchVector1; this.GravityUp; this.WorkingQuat)
    }
    ClampAngleByStartRotator(t, i, s, h)
    {
        t = MathUtils_1.MathUtils.WrapAngle(t - i);
        t = MathUtils_1.MathUtils.Clamp(t, s, h);
        return MathUtils_1.MathUtils.WrapAngle(t + i)
    }
    ApplyRotatorInputLimits(t, i)
    {
        this.WorkingRotator.Pitch = this.ClampAngleByStartRotator(this.WorkingRotator.Pitch, i.Pitch, t.PitchLimitMin, t.PitchLimitMax);
        this.WorkingRotator.Yaw = this.ClampAngleByStartRotator(this.WorkingRotator.Yaw, i.Yaw, t.YawLimitMin, t.YawLimitMax)
    }
    FixCameraPitchInSpecialGravity(t, i)
    {
        this.StartQuat.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.ScratchVector1);
        var s = Math.asin(MathUtils_1.MathUtils.Clamp(this.ScratchVector1.DotProduct(this.GravityUp), -1, 1)) * MathUtils_1.MathUtils.RadToDeg;
        h = (this.WorkingQuat.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.ScratchVector2), Math.asin(MathUtils_1.MathUtils.Clamp(this.ScratchVector2.DotProduct(this.GravityUp), -1, 1)) * MathUtils_1.MathUtils.RadToDeg);
        h = MathUtils_1.MathUtils.WrapAngle(h - s);
        s = MathUtils_1.MathUtils.Clamp(h, t, i);
        Math.abs(s - h) > MathUtils_1.MathUtils.KindaSmallNumber && (this.ScratchRotator.Set(s - h, 0, 0); this.ScratchRotator.Quaternion(this.ScratchQuat1); this.WorkingQuat.Multiply(this.ScratchQuat1; this.ScratchQuat2); this.WorkingQuat.DeepCopy(this.ScratchQuat2))
    }
    FixCameraYawInSpecialGravity(t, i)
    {
        this.StartQuat.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.ScratchVector1);
        var s = this.ScratchVector1.DotProduct(this.GravityUp);
        s = (this.GravityUp.Multiply(s; this.ScratchVector3); this.ScratchVector1.SubtractionEqual(this.ScratchVector3); this.ScratchVector1.Normalize(); this.WorkingQuat.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.ScratchVector2); this.ScratchVector2.DotProduct(this.GravityUp));
        s = (this.GravityUp.Multiply(s; this.ScratchVector3); this.ScratchVector2.SubtractionEqual(this.ScratchVector3); this.ScratchVector2.Normalize(), MathUtils_1.MathUtils.GetAngleByVectorDot(this.ScratchVector1; this.ScratchVector2));
        h = (this.ScratchVector1.CrossProduct(this.ScratchVector2; this.ScratchVector3), 0 <= this.ScratchVector3.DotProduct(this.GravityUp) ? 1 : -1);
        s = s * h;
        h = MathUtils_1.MathUtils.Clamp(s, t, i);
        Math.abs(h - s) > MathUtils_1.MathUtils.KindaSmallNumber && (t = h - s, Quat_1.Quat.ConstructorByAxisAngle(this.GravityUp, t * MathUtils_1.MathUtils.DegToRad; this.ScratchQuat1); this.ScratchQuat1.Multiply(this.WorkingQuat; this.ScratchQuat2); this.WorkingQuat.DeepCopy(this.ScratchQuat2))
    }
    WriteCameraRotation()
    {
        var t = this.SubCamera?.Camera;
        t?.IsValid() && t.K2_SetActorRotation(this.WorkingRotator.ToUeRotator(), !1)
    }
}
exports.SceneCameraRotatorBase = SceneCameraRotatorBase;
//# sourceMappingURL=SceneCameraRotatorBase.js.map
