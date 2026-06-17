"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcyclePlatformRotationDriver = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    CameraController_1 = require("../../../../../Camera/CameraController"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    LOG_CONTEXT = "MotorcyclePlatformRotationDriver",
    PLATFORM_YAW_ALIGNED_EPSILON = .01;
class MotorcyclePlatformRotationDriver {
    constructor() {
        this.dce = !1, this.eZ0 = void 0, this.tZ0 = void 0, this.iZ0 = 0, this.rZ0 = 0, this.oZ0 = 0, this.nZ0 = 0,
            this.sZ0 = 0, this.aZ0 = 0, this.Lz = Vector_1.Vector.Create(), this.Gue = Rotator_1.Rotator.Create()
    }
    Begin(t, i) {
        this.End();
        var s = i.Entity.GetComponent(1),
            t = t.ActorComponent;
        return s && t ? (this.eZ0 = s, this.tZ0 = t, this.aZ0 = i.GetMotorEjectHookInterpSpeed(), this.hZ0(), this
            .dce = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 100, "[摩托弹射钩锁启动跟随相机]", ["InterpSpeed",
                this.aZ0
            ]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 100, LOG_CONTEXT, ["reason",
            "初始化所需的关键引用缺失"
        ]), !1)
    }
    hZ0() {
        var t, i, s, h, o;
        this.eZ0 && this.tZ0 && (h = this.eZ0.ActorRotationProxy, o = this.eZ0.ActorLocationProxy, t = this.tZ0
            .ActorRotationProxy, s = this.tZ0.ActorLocationProxy, this.iZ0 = Rotator_1.Rotator.NormalizeAxis(t
                .Yaw - h.Yaw), i = s.X - o.X, s = s.Y - o.Y, o = h.Yaw * MathUtils_1.MathUtils.DegToRad, h =
            Math.cos(o), o = Math.sin(o), this.rZ0 = i * h + s * o, this.oZ0 = -i * o + s * h, this.nZ0 = t
            .Pitch, this.sZ0 = t.Roll)
    }
    Tick(t) {
        var i, s;
        this.dce && this.eZ0 && this.tZ0 && (CameraController_1.CameraController.GetCameraRotation(this.Gue), s =
            this.Gue.Yaw, i = this.eZ0.ActorRotationProxy.Yaw, s = Rotator_1.Rotator.NormalizeAxis(s - this
            .iZ0), i = this.lZ0(i, s, t), s = this.eZ0.ActorRotationProxy, this.Gue.Pitch = s.Pitch, this.Gue
            .Yaw = i, this.Gue.Roll = s.Roll, this.eZ0.SetActorRotation(this.Gue.ToUeRotator(), LOG_CONTEXT, !
            1), this._Z0(i))
    }
    lZ0(t, i, s) {
        var h = Rotator_1.Rotator.NormalizeAxis(i - t);
        return Math.abs(h) < PLATFORM_YAW_ALIGNED_EPSILON ? i : (i = s / TimeUtil_1.TimeUtil.InverseMillisecond, s =
            1 - Math.exp(-this.aZ0 * i), Rotator_1.Rotator.NormalizeAxis(t + h * s))
    }
    _Z0(t) {
        var i, s, h, o, r;
        this.eZ0 && this.tZ0 && (r = this.eZ0.ActorLocationProxy, i = this.tZ0.ActorLocationProxy, s = Rotator_1
            .Rotator.NormalizeAxis(t + this.iZ0), t = t * MathUtils_1.MathUtils.DegToRad, h = Math.cos(t), t =
            Math.sin(t), o = r.X + this.rZ0 * h - this.oZ0 * t, r = r.Y + this.rZ0 * t + this.oZ0 * h, this.Lz
            .Set(o, r, i.Z), this.Gue.Pitch = this.nZ0, this.Gue.Yaw = s, this.Gue.Roll = this.sZ0, this.tZ0
            .SetActorLocationAndRotation(this.Lz.ToUeVector(), this.Gue.ToUeRotator(), LOG_CONTEXT))
    }
    End() {
        this.dce = !1, this.eZ0 = void 0, this.tZ0 = void 0
    }
}
exports.MotorcyclePlatformRotationDriver = MotorcyclePlatformRotationDriver;
//# sourceMappingURL=MotorcyclePlatformRotationDriver.js.map
