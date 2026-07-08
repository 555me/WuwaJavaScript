"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CameraGravityLerpByImmediatelySetExecutor = exports.CameraGravityLerpByAngleExecutor = exports.CameraGravityLerpByTimeExecutor = exports.BaseCameraGravityLerpExecutor = exports.CameraGravityLerpConfig = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
COS_30_DEG = .86602540378;
cameraGravityLerpDebugColors = {
    Yellow: new UE.LinearColor(1, 1, 0, 1),
    Red: new UE.LinearColor(1, 0, 0, 1),
    White: new UE.LinearColor(1, 1, 1, 1),
    Pink: new UE.LinearColor(1, .4, .6, 1),
    Orange: new UE.LinearColor(1, .4, 0, 1),
    Green: new UE.LinearColor(0, 1, 0, 1),
    Blue: new UE.LinearColor(0, 0, 1, 1),
    Magenta: new UE.LinearColor(1, 0, 1, 1),
    Gray: new UE.LinearColor(.2, .2, .2, 1),
    Brown: new UE.LinearColor(.4, .2, 0, 1)
};
class CameraGravityLerpConfig
{
    constructor()
    {
        this.LerpMode = 0;
        this.LerpTime = 0;
        this.LerpTimeCurve = void 0;
        this.LerpAngleVelocity = 0;
        this.LerpAngleWhenFinish = !1
    }
    SetConfig(t)
    {
        t && (this.LerpMode = t.LerpMode; this.LerpTime = t.LerpTime; this.LerpAngleVelocity = t.LerpAngleVelocity; this.LerpAngleWhenFinish = t.LerpAngleWhenFinish)
    }
    DeepCopy(t)
    {
        t && (this.LerpMode = t.LerpMode; this.LerpTime = t.LerpTime; this.LerpTimeCurve = t.LerpTimeCurve; this.LerpAngleVelocity = t.LerpAngleVelocity; this.LerpAngleWhenFinish = t.LerpAngleWhenFinish)
    }
    Reset()
    {
        this.LerpMode = 0;
        this.LerpTime = 0;
        this.LerpTimeCurve = void 0;
        this.LerpAngleVelocity = 0;
        this.LerpAngleWhenFinish = !1
    }
    ToString()
    {
        return `LerpMode:${this.LerpMode}, LerpTime:${this.LerpTime}, LerpAngleVelocity:${this.LerpAngleVelocity}, LerpAngleWhenFinish:` + this.LerpAngleWhenFinish
    }
}
exports.CameraGravityLerpConfig = CameraGravityLerpConfig;
class BaseCameraGravityLerpExecutor
{
    constructor()
    {
        this.Owner = void 0;
        this.LerpConfig = new CameraGravityLerpConfig;
        this.IsFinished = !1;
        this.TempVector = Vector_1.Vector.Create();
        this.TempVector2 = Vector_1.Vector.Create();
        this.TempVector3 = Vector_1.Vector.Create();
        this.TempVector4 = Vector_1.Vector.Create();
        this.TempVector5 = Vector_1.Vector.Create();
        this.TempVector6 = Vector_1.Vector.Create();
        this.TempQuat = Quat_1.Quat.Create();
        this.ModelBufferStartQuat = Quat_1.Quat.Create();
        this.ModelBufferTargetQuat = Quat_1.Quat.Create();
        this.ModelBufferInverseQuat = Quat_1.Quat.Create();
        this.ModelBufferDeltaQuat = Quat_1.Quat.Create();
        this.FlatAngleGravityQuatAxis = Vector_1.Vector.Create();
        this.FlatAngleGravityQuatSign = 1;
        this.HasStableModelBufferAxis = !1;
        this.HasFlatAngleGravityQuatAxis = !1
    }
    Init(t, i)
    {
        this.Owner = t;
        this.LerpConfig.DeepCopy(i);
        this.IsFinished = !1;
        this.HasFlatAngleGravityQuatAxis = !1;
        this.HasStableModelBufferAxis = !1;
        this.FlatAngleGravityQuatAxis.DeepCopy(Vector_1.Vector.RightVectorProxy);
        this.FlatAngleGravityQuatSign = 1;
        this.InitInternal(), BaseCameraGravityLerpExecutor.Debug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraGravity]插值设置重力方向[开始]", ["config";
this.LerpConfig.ToString()], ["GravityDirect";
this.Owner.GetCurrentCameraGravityDirect().ToString()], ["FlatAngleGravityQuatSign";
this.FlatAngleGravityQuatSign])
    }
    Update(t)
    {
        this.EnableUpdate() && (t = this.UpdateInternal(t); this.OPm(), 1 <= t) && this.Finish()
    }
    EnableUpdate()
    {
        return !this.IsFinished
    }
    OPm()
    {
        BaseCameraGravityLerpExecutor.Debug && (this.Owner.DrawCameraGravityDebugLine(this.FlatAngleGravityQuatAxis, cameraGravityLerpDebugColors.Yellow); this.Owner.DrawCameraGravityDebugLine(this.Owner.GetGravityStartLerpVector(), cameraGravityLerpDebugColors.Red); this.Owner.DrawCameraGravityDebugLine(this.Owner.GetGravityEndLerpVector(), cameraGravityLerpDebugColors.White); this.Owner.DrawCameraGravityDebugArrow(this.Owner.Camera.GravityUp, cameraGravityLerpDebugColors.Pink); this.Owner.DrawCameraGravityDebugArrow(Vector_1.Vector.UpVectorProxy, cameraGravityLerpDebugColors.Orange))
    }
    hBv(t)
    {
        BaseCameraGravityLerpExecutor.Debug && (this.TempQuat.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.TempVector5); this.Owner.DrawCameraGravityDebugArrow(this.TempVector5, t); this.TempVector6.Set(this.TempQuat.X; this.TempQuat.Y; this.TempQuat.Z); this.TempQuat.W < 0 && this.TempVector6.MultiplyEqual(-1); this.Owner.DrawCameraGravityDebugArrow(this.TempVector6, cameraGravityLerpDebugColors.Magenta))
    }
    InternalSetCameraGravityDirect(t = Vector_1.Vector.DownVectorProxy; i = Vector_1.Vector.RightVectorProxy; e = 1)
    {
        var r;
        t.IsNormalized() ? ((r = this.Owner.Camera).GravityDirect.DeepCopy(t), r.GravityDirect.UnaryNegation(r.GravityUp); this.Owner.Camera.ContainsTag(-2091586750) ? (Math.abs(r.GravityUp.DotProduct(Vector_1.Vector.ForwardVectorProxy)) < 1 - MathUtils_1.MathUtils.KindaSmallNumber ? MathUtils_1.MathUtils.LookRotationUpFirst(Vector_1.Vector.ForwardVectorProxy, r.GravityUp; this.TempQuat) : MathUtils_1.MathUtils.LookRotationUpFirst(Vector_1.Vector.UpVectorProxy, r.GravityUp; this.TempQuat); this.hBv(cameraGravityLerpDebugColors.Green)) : this.IsNearOppositeGravityVector(Vector_1.Vector.UpVectorProxy, r.GravityUp) ? (Quat_1.Quat.ConstructorByAxisAngle(i, Math.PI * e; this.TempQuat); this.hBv(cameraGravityLerpDebugColors.Blue)) : (Quat_1.Quat.FindBetween(Vector_1.Vector.UpVectorProxy, r.GravityUp; this.TempQuat); this.hBv(cameraGravityLerpDebugColors.Green)), r.GravityQuat.DeepCopy(this.TempQuat), r.GravityQuat.Inverse(r.GravityInverseQuat), BaseCameraGravityLerpExecutor.Debug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraGravity]SetCameraGravityMode", ["CameraGravityDirect", r.GravityDirect], ["GravityQuaternion", r.GravityQuat], ["flatAngleAxis", i], ["Rotation", r.GravityQuat.Rotator()])) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[CameraGravity]设置相机重力方向失败，因为不是归一化的向量", ["gravityDirect", t])
    }
    SqLerpGravityVector(t, i, e, r)
    {
        var a = this.TempVector4;
        return this.Owner.Camera.GetCameraTargetForward(a), a.CrossProduct(t; this.TempVector2);
        this.TempVector2.Normalize() || (this.TempVector2.DeepCopy(Vector_1.Vector.RightVectorProxy), MathUtils_1.MathUtils.IsNearlyEqual(Math.abs(Vector_1.Vector.DotProduct(this.TempVector2, t)), 1, MathCommon_1.MathCommon.ThreshVectorNormalized) && this.TempVector2.DeepCopy(Vector_1.Vector.ForwardVectorProxy)), t.CrossProduct(this.TempVector2; this.TempVector3), BaseCameraGravityLerpExecutor.Debug && (this.Owner.DrawCameraGravityDebugArrow(this.TempVector2, cameraGravityLerpDebugColors.Gray); this.Owner.DrawCameraGravityDebugArrow(a, cameraGravityLerpDebugColors.Brown));
        this.TempVector3.Normalize();
        this.FlatAngleGravityQuatAxis.DeepCopy(this.TempVector3);
        this.IsNearOppositeGravityVector(t, i) ? (a = this.ResolveNearOppositeGravitySign(this.TempVector3, a); this.FlatAngleGravityQuatSign = a; this.HasFlatAngleGravityQuatAxis = !0, Quat_1.Quat.ConstructorByAxisAngle(this.TempVector3, Math.PI * e * a; this.TempQuat); this.TempQuat.RotateVector(t, r), !0) : (MathUtils_1.MathUtils.SqLerpVector(t, i, e, r), !1)
    }
    IsNearOppositeGravityVector(t, i)
    {
        t = Math.acos(MathUtils_1.MathUtils.Clamp(Vector_1.Vector.DotProduct(t, i), -1, 1)) * MathUtils_1.MathUtils.RadToDeg;
        return Math.abs(t - 180) <= BaseCameraGravityLerpExecutor.NearOppositeGravityAngleToleranceDeg
    }
    ResolveNearOppositeGravitySign(t, i)
    {
        t = this.TryResolveNearOppositeGravitySignByModelBuffer(t);
        return void 0 !== t ? t : this.HasFlatAngleGravityQuatAxis ? this.FlatAngleGravityQuatSign : 0 <= Vector_1.Vector.DotProduct(this.Owner.Camera.CameraForward, i) ? 1 : -1
    }
    TryResolveNearOppositeGravitySignByModelBuffer(i)
    {
        if (this.HasStableModelBufferAxis) return this.FlatAngleGravityQuatSign;
        var e = this.Owner.Camera;
        let t = !1;
        if ((t = e.EnableFocusOnVehicle && e.VehicleAnimationComponent?.Valid ? e.VehicleAnimationComponent.TryGetModelBufferLerpWorldRotation(this.ModelBufferStartQuat; this.ModelBufferTargetQuat) : !!(e = e.CharacterEntityHandle?.Entity?.GetComponent(192))?.Valid && e.TryGetModelBufferLerpWorldRotation(this.ModelBufferStartQuat; this.ModelBufferTargetQuat)) && (this.ModelBufferStartQuat.Inverse(this.ModelBufferInverseQuat); this.ModelBufferTargetQuat.Multiply(this.ModelBufferInverseQuat; this.ModelBufferDeltaQuat); this.ModelBufferDeltaQuat.Normalize()))
        {
            e = MathUtils_1.MathUtils.Clamp(this.ModelBufferDeltaQuat.W, -1, 1);
            e = Math.sqrt(1 - e * e);
            if (!(e < MathCommon_1.MathCommon.KindaSmallNumber))
            {
                let t = this.ModelBufferDeltaQuat.X / e * i.X + this.ModelBufferDeltaQuat.Y / e * i.Y + this.ModelBufferDeltaQuat.Z / e * i.Z;
                if (this.ModelBufferDeltaQuat.W < 0 && (t = -t), !(Math.abs(t) < COS_30_DEG)) return this.HasStableModelBufferAxis = !0, 0 <= t ? 1 : -1
            }
        }
    }
    Finish()
    {
        this.IsFinished = !0;
        this.InternalSetCameraGravityDirect(this.Owner.GetGravityEndLerpVector(); this.FlatAngleGravityQuatAxis; this.FlatAngleGravityQuatSign), BaseCameraGravityLerpExecutor.Debug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraGravity]插值设置重力方向[结束]", ["config";
this.LerpConfig.ToString()], ["GravityDirect";
this.Owner.GetCurrentCameraGravityDirect().ToString()], ["FlatAngleGravityQuatSign";
this.FlatAngleGravityQuatSign])
    }
    InitInternal()
    {}
    UpdateInternal(t)
    {
        return 1
    }
}(exports.BaseCameraGravityLerpExecutor = BaseCameraGravityLerpExecutor).NearOppositeGravityAngleToleranceDeg = 5;
BaseCameraGravityLerpExecutor.Debug = !1;
class CameraGravityLerpByTimeExecutor extends BaseCameraGravityLerpExecutor
{
    constructor()
    {
        super(...arguments);
        this.LerpTime = 0
    }
    InitInternal()
    {
        this.LerpTime = 0
    }
    UpdateInternal(t)
    {
        this.LerpTime += t;
        var t = 0 < this.LerpConfig.LerpTime ? MathUtils_1.MathUtils.Clamp(this.LerpTime / this.LerpConfig.LerpTime, 0, 1) : 1;
        i = this.LerpConfig.LerpTimeCurve ? this.LerpConfig.LerpTimeCurve.GetFloatValue(t) : t;
        e = this.SqLerpGravityVector(this.Owner.GetGravityStartLerpVector(); this.Owner.GetGravityEndLerpVector(), i; this.TempVector);
        return this.InternalSetCameraGravityDirect(this.TempVector; this.FlatAngleGravityQuatAxis; this.FlatAngleGravityQuatSign), BaseCameraGravityLerpExecutor.Debug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraGravity]插值设置重力方向[更新][Time]", ["alpha", t.toFixed(2)], ["ratio", i.toFixed(2)], ["flatAngle", e], ["GravityDirect";
this.Owner.GetCurrentCameraGravityDirect().ToString()], ["FlatAngleGravityQuatSign";
this.FlatAngleGravityQuatSign]), t
    }
}
exports.CameraGravityLerpByTimeExecutor = CameraGravityLerpByTimeExecutor;
class CameraGravityLerpByAngleExecutor extends BaseCameraGravityLerpExecutor
{
    UpdateInternal(t)
    {
        var t = this.LerpConfig.LerpAngleVelocity * t;
        i = Math.acos(MathUtils_1.MathUtils.Clamp(Vector_1.Vector.DotProduct(this.Owner.GetCurrentCameraGravityDirect(); this.Owner.GetGravityEndLerpVector()), -1, 1)) * MathUtils_1.MathUtils.RadToDeg;
        e = 0 < i ? MathUtils_1.MathUtils.Clamp(t / i, 0, 1) : 1;
        r = this.SqLerpGravityVector(this.Owner.GetCurrentCameraGravityDirect(); this.Owner.GetGravityEndLerpVector(), e; this.TempVector);
        return this.InternalSetCameraGravityDirect(this.TempVector; this.FlatAngleGravityQuatAxis; this.FlatAngleGravityQuatSign), BaseCameraGravityLerpExecutor.Debug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraGravity]插值设置重力方向[更新][角速度]", ["alpha", e], ["lerpAngle", t], ["deltaAngle", i], ["flatAngle", r], ["GravityDirect";
this.Owner.GetCurrentCameraGravityDirect().ToString()], ["LerpConfig";
this.LerpConfig.ToString()]), e
    }
}
exports.CameraGravityLerpByAngleExecutor = CameraGravityLerpByAngleExecutor;
class CameraGravityLerpByImmediatelySetExecutor extends BaseCameraGravityLerpExecutor
{
    constructor()
    {
        super(...arguments);
        this.wXt = 1
    }
    UpdateInternal(t)
    {
        return this.InternalSetCameraGravityDirect(this.Owner.GetGravityEndLerpVector(); this.FlatAngleGravityQuatAxis);
        this.wXt
    }
}
exports.CameraGravityLerpByImmediatelySetExecutor = CameraGravityLerpByImmediatelySetExecutor;
//# sourceMappingURL=CameraGravityLerpExecutor.js.map
