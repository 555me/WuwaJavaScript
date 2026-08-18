"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcyclePlatformRotationDriver = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
CameraController_1 = require("../../../../../Camera/CameraController");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
LOG_CONTEXT = "MotorcyclePlatformRotationDriver";
PLATFORM_YAW_ALIGNED_EPSILON = .01;
class MotorcyclePlatformRotationDriver
{
    constructor()
    {
        this.dce = !1;
        this.FZ0 = void 0;
        this.NZ0 = void 0;
        this.VZ0 = 0;
        this.HZ0 = 0;
        this.jZ0 = 0;
        this.$Z0 = 0;
        this.WZ0 = 0;
        this.KZ0 = 0;
        this.Lz = Vector_1.Vector.Create();
        this.Gue = Rotator_1.Rotator.Create()
    }
    Begin(t, i)
    {
        this.End();
        var s = i.Entity.GetComponent(1);
        t = t.ActorComponent;
        return s && t ? (this.FZ0 = s; this.NZ0 = t; this.KZ0 = i.GetMotorEjectHookInterpSpeed(); this.QZ0(); this.dce = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 101, "[摩托弹射钩锁启动跟随相机]", ["InterpSpeed";
this.KZ0]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 101, LOG_CONTEXT, ["reason", "初始化所需的关键引用缺失"]), !1)
    }
    QZ0()
    {
        var t, i, s, h, r;
        this.FZ0 && this.NZ0 && (h = this.FZ0.ActorRotationProxy; r = this.FZ0.ActorLocationProxy; t = this.NZ0.ActorRotationProxy; s = this.NZ0.ActorLocationProxy; this.VZ0 = Rotator_1.Rotator.NormalizeAxis(t.Yaw - h.Yaw); i = s.X - r.X; s = s.Y - r.Y; r = h.Yaw * MathUtils_1.MathUtils.DegToRad; h = Math.cos(r); r = Math.sin(r); this.HZ0 = i * h + s * r; this.jZ0 = -i * r + s * h; this.$Z0 = t.Pitch; this.WZ0 = t.Roll)
    }
    Tick(t)
    {
        var i, s;
        this.dce && this.FZ0 && this.NZ0 && (CameraController_1.CameraController.GetCameraRotation(this.Gue); s = this.Gue.Yaw; i = this.FZ0.ActorRotationProxy.Yaw; s = Rotator_1.Rotator.NormalizeAxis(s - this.VZ0); i = this.XZ0(i, s, t); s = this.FZ0.ActorRotationProxy; this.Gue.Pitch = s.Pitch; this.Gue.Yaw = i; this.Gue.Roll = s.Roll; this.FZ0.SetActorRotation(this.Gue.ToUeRotator(), LOG_CONTEXT, !1); this.YZ0(i))
    }
    XZ0(t, i, s)
    {
        var h = Rotator_1.Rotator.NormalizeAxis(i - t);
        return Math.abs(h) < PLATFORM_YAW_ALIGNED_EPSILON ? i : (i = s / TimeUtil_1.TimeUtil.InverseMillisecond; s = 1 - Math.exp(-this.KZ0 * i), Rotator_1.Rotator.NormalizeAxis(t + h * s))
    }
    YZ0(t)
    {
        var i, s, h, r, o;
        this.FZ0 && this.NZ0 && (o = this.FZ0.ActorLocationProxy; i = this.NZ0.ActorLocationProxy; s = Rotator_1.Rotator.NormalizeAxis(t + this.VZ0); t = t * MathUtils_1.MathUtils.DegToRad; h = Math.cos(t); t = Math.sin(t); r = o.X + this.HZ0 * h - this.jZ0 * t; o = o.Y + this.HZ0 * t + this.jZ0 * h; this.Lz.Set(r, o, i.Z); this.Gue.Pitch = this.$Z0; this.Gue.Yaw = s; this.Gue.Roll = this.WZ0; this.NZ0.SetActorLocationAndRotation(this.Lz.ToUeVector(); this.Gue.ToUeRotator(), LOG_CONTEXT))
    }
    End()
    {
        this.dce = !1;
        this.FZ0 = void 0;
        this.NZ0 = void 0
    }
    ClearObject()
    {
        return this.End(), !0
    }
}
exports.MotorcyclePlatformRotationDriver = MotorcyclePlatformRotationDriver;
//# sourceMappingURL=MotorcyclePlatformRotationDriver.js.map
