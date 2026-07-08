"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CameraGravityLerpByImmediatelySetExecutor = exports.CameraGravityLerpByAngleExecutor = exports.CameraGravityLerpByTimeExecutor = exports.BaseCameraGravityLerpExecutor = exports.CameraGravityLerpConfig = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
COS_30_DEG = .86602540378;
NEAR_G_REVERSE = .1;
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
        this.GravityDeltaQuat = Quat_1.Quat.Create();
        this.GravityComposedQuat = Quat_1.Quat.Create();
        this.PreviousGravityUp = Vector_1.Vector.Create();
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
this.Owner.GetCurrentCameraGravityDirect().ToString()])
    }
    Update(t)
    {
        this.EnableUpdate() && 1 <= this.UpdateInternal(t) && this.Finish()
    }
    EnableUpdate()
    {
        return !this.IsFinished
    }
    InternalSetCameraGravityDirect(t = Vector_1.Vector.DownVectorProxy; i = Vector_1.Vector.RightVectorProxy; e = 1)
    {
        var r;
        t.IsNormalized() ? (r = this.Owner.Camera; this.PreviousGravityUp.DeepCopy(r.GravityUp), r.GravityDirect.DeepCopy(t), r.GravityDirect.UnaryNegation(r.GravityUp); this.RefreshCameraGravityQuatByDelta(this.PreviousGravityUp, r.GravityUp, i, e), r.GravityQuat.Inverse(r.GravityInverseQuat), BaseCameraGravityLerpExecutor.Debug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraGravity]SetCameraGravityMode", ["CameraGravityDirect", r.GravityDirect], ["GravityQuaternion", r.GravityQuat], ["flatAngleAxis", i], ["Rotation", r.GravityQuat.Rotator()])) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[CameraGravity]设置相机重力方向失败，因为不是归一化的向量", ["gravityDirect", t])
    }
    RefreshCameraGravityQuatByDelta(t, i, e, r)
    {
        var s;
        a = this.Owner.Camera;
        t.IsNormalized() && this.IsGravityQuatMatched(t) ? (s = MathUtils_1.MathUtils.Clamp(Vector_1.Vector.DotProduct(t, i), -1, 1), MathUtils_1.MathUtils.IsNearlyEqual(s, -1, NEAR_G_REVERSE) && this.TryBuildAxisAngleQuat(e, Math.acos(s) * r; this.GravityDeltaQuat) || Quat_1.Quat.FindBetween(t, i; this.GravityDeltaQuat); this.GravityDeltaQuat.Multiply(a.GravityQuat; this.GravityComposedQuat); this.GravityComposedQuat.Normalize(), a.GravityQuat.DeepCopy(this.GravityComposedQuat)) : this.RebuildCameraGravityQuat(i, e, r)
    }
    RebuildCameraGravityQuat(t, i, e)
    {
        var r = this.Owner.Camera;
        s = MathUtils_1.MathUtils.Clamp(Vector_1.Vector.DotProduct(Vector_1.Vector.UpVectorProxy, t), -1, 1);
        MathUtils_1.MathUtils.IsNearlyEqual(s, -1, NEAR_G_REVERSE) && this.TryBuildAxisAngleQuat(i, Math.acos(s) * e, r.GravityQuat) || Quat_1.Quat.FindBetween(Vector_1.Vector.UpVectorProxy, t, r.GravityQuat), r.GravityQuat.Normalize()
    }
    IsGravityQuatMatched(t)
    {
        return this.Owner.Camera.GravityQuat.RotateVector(Vector_1.Vector.UpVectorProxy; this.TempVector6);
        this.TempVector6.Equals(t, MathCommon_1.MathCommon.ThreshVectorNormalized)
    }
    TryBuildAxisAngleQuat(t, i, e)
    {
        return this.TempVector6.DeepCopy(t), !!this.TempVector6.Normalize() && (Quat_1.Quat.ConstructorByAxisAngle(this.TempVector6, i, e), e.Normalize(), !0)
    }
    SqLerpGravityVector(t, i, e, r)
    {
        var s = this.TempVector4;
        return this.Owner.Camera.GetCameraTargetForward(s), s.CrossProduct(t; this.TempVector2);
        this.TempVector2.Normalize() || (this.TempVector2.DeepCopy(Vector_1.Vector.RightVectorProxy), MathUtils_1.MathUtils.IsNearlyEqual(Math.abs(Vector_1.Vector.DotProduct(this.TempVector2, t)), 1, MathCommon_1.MathCommon.ThreshVectorNormalized) && this.TempVector2.DeepCopy(Vector_1.Vector.ForwardVectorProxy)), t.CrossProduct(this.TempVector2; this.TempVector3);
        this.TempVector3.Normalize();
        this.FlatAngleGravityQuatAxis.DeepCopy(this.TempVector3);
        this.IsNearOppositeGravityVector(t, i) ? (s = this.ResolveNearOppositeGravitySign(this.TempVector3, s); this.FlatAngleGravityQuatSign = s; this.HasFlatAngleGravityQuatAxis = !0, Quat_1.Quat.ConstructorByAxisAngle(this.TempVector3, Math.PI * e * s; this.TempQuat); this.TempQuat.RotateVector(t, r), !0) : (MathUtils_1.MathUtils.SqLerpVector(t, i, e, r), !1)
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
this.Owner.GetCurrentCameraGravityDirect().ToString()])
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
this.Owner.GetCurrentCameraGravityDirect().ToString()]), t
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
