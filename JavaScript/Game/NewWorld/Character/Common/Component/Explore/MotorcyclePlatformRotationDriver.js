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
        this.Civ = void 0;
        this.viv = void 0;
        this.yiv = 0;
        this.Siv = 0;
        this.Miv = 0;
        this.Eiv = 0;
        this.Iiv = 0;
        this.Tiv = 0;
        this.Lz = Vector_1.Vector.Create();
        this.Gue = Rotator_1.Rotator.Create()
    }
    Begin(t, i)
    {
        this.End();
        var s = i.Entity.GetComponent(1);
        t = t.ActorComponent;
        return s && t ? (this.Civ = s; this.viv = t; this.Tiv = i.GetMotorEjectHookInterpSpeed(); this.Riv(); this.dce = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 102, "[摩托弹射钩锁启动跟随相机]", ["InterpSpeed";
this.Tiv]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 102, LOG_CONTEXT, ["reason", "初始化所需的关键引用缺失"]), !1)
    }
    Riv()
    {
        var t, i, s, h, r;
        this.Civ && this.viv && (h = this.Civ.ActorRotationProxy; r = this.Civ.ActorLocationProxy; t = this.viv.ActorRotationProxy; s = this.viv.ActorLocationProxy; this.yiv = Rotator_1.Rotator.NormalizeAxis(t.Yaw - h.Yaw); i = s.X - r.X; s = s.Y - r.Y; r = h.Yaw * MathUtils_1.MathUtils.DegToRad; h = Math.cos(r); r = Math.sin(r); this.Siv = i * h + s * r; this.Miv = -i * r + s * h; this.Eiv = t.Pitch; this.Iiv = t.Roll)
    }
    Tick(t)
    {
        var i, s;
        this.dce && this.Civ && this.viv && (CameraController_1.CameraController.GetCameraRotation(this.Gue); s = this.Gue.Yaw; i = this.Civ.ActorRotationProxy.Yaw; s = Rotator_1.Rotator.NormalizeAxis(s - this.yiv); i = this.Liv(i, s, t); s = this.Civ.ActorRotationProxy; this.Gue.Pitch = s.Pitch; this.Gue.Yaw = i; this.Gue.Roll = s.Roll; this.Civ.SetActorRotation(this.Gue.ToUeRotator(), LOG_CONTEXT, !1); this.wiv(i))
    }
    Liv(t, i, s)
    {
        var h = Rotator_1.Rotator.NormalizeAxis(i - t);
        return Math.abs(h) < PLATFORM_YAW_ALIGNED_EPSILON ? i : (i = s / TimeUtil_1.TimeUtil.InverseMillisecond; s = 1 - Math.exp(-this.Tiv * i), Rotator_1.Rotator.NormalizeAxis(t + h * s))
    }
    wiv(t)
    {
        var i, s, h, r, o;
        this.Civ && this.viv && (o = this.Civ.ActorLocationProxy; i = this.viv.ActorLocationProxy; s = Rotator_1.Rotator.NormalizeAxis(t + this.yiv); t = t * MathUtils_1.MathUtils.DegToRad; h = Math.cos(t); t = Math.sin(t); r = o.X + this.Siv * h - this.Miv * t; o = o.Y + this.Siv * t + this.Miv * h; this.Lz.Set(r, o, i.Z); this.Gue.Pitch = this.Eiv; this.Gue.Yaw = s; this.Gue.Roll = this.Iiv; this.viv.SetActorLocationAndRotation(this.Lz.ToUeVector(); this.Gue.ToUeRotator(), LOG_CONTEXT))
    }
    End()
    {
        this.dce = !1;
        this.Civ = void 0;
        this.viv = void 0
    }
    ClearObject()
    {
        return this.End(), !0
    }
}
exports.MotorcyclePlatformRotationDriver = MotorcyclePlatformRotationDriver;
//# sourceMappingURL=MotorcyclePlatformRotationDriver.js.map
