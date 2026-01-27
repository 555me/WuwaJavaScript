"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CameraTransformBuffer = exports.MotorCycleTransformBuffer = void 0;
const Log_1 = require("../../Core/Common/Log"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    VehicleAnimationComponent_1 = require("../NewWorld/Vehicle/Common/VehicleAnimationComponent"),
    MOTORCYCLE_BUFFER_OUT_TIME = 1,
    lerpTimeTagList = [1878618325];
class MotorCycleTransformBuffer {
    constructor() {
        this.Camera = void 0, this.QUf = !1, this.KUf = 0, this.uVf = 0, this.YUf = Vector_1.Vector.Create(), this.cVf = Vector_1.Vector.Create(), this.dVf = FNameUtil_1.FNameUtil.EMPTY, this.mVf = FNameUtil_1.FNameUtil.EMPTY, this.fVf = !1, this.cz = Vector_1.Vector.Create(), this.fz = Vector_1.Vector.Create(), this.pz = Vector_1.Vector.Create()
    }
    Init(t) {
        this.Camera = t
    }
    IsValid() {
        return !!this.Camera?.BaseVehiclePerformComponent?.Valid && "Motorcycle" === this.Camera.BaseVehiclePerformComponent.VehicleType || this.gVf() || this.CVf()
    }
    IsNeedBufferPlayerLocation() {
        return !!this.Camera && this.Camera.LastFrameAttachToVehicle !== this.Camera.AttachToVehicle
    }
    pVf() {
        return !(!this.Camera || !this.Camera.VehicleAnimationComponent?.Valid) && this.Camera.LastFrameCameraArmLocationSocketName !== this.Camera.CameraArmLocationSocketName
    }
    gVf() {
        return this.QUf || this.IsNeedBufferPlayerLocation()
    }
    CVf() {
        return this.fVf || this.pVf()
    }
    BufferPlayerLocation(t, i) {
        this.gVf() && this.vVf(t, i) || this.CVf() && this.yVf(t, i)
    }
    vVf(t, i) {
        return !!this.Camera && (this.Camera.AttachToVehicle || (this.IsNeedBufferPlayerLocation() && (this.QUf = !0, this.KUf = 0, this.YUf.DeepCopy(this.Camera.LastFramePlayerLocation), this.Camera.VehicleAnimationComponent?.Valid ? this.Camera.VehicleAnimationComponent.GetCameraPosition(this.pz, VehicleAnimationComponent_1.VehicleAnimationComponent.SeatProp01) : this.pz.DeepCopy(this.Camera.PlayerLocation), this.Camera.GetPlayerLocation(this.fz), this.pz.Subtraction(this.fz, this.cVf), this.uVf = this.cVf.Size(), this.cVf.Normalize()), this.KUf += t, t = 0 < (t = this.zKf()) ? MathUtils_1.MathUtils.Clamp(this.KUf / t, 0, 1) : 1, this.QUf = t < 1, this.cz.DeepCopy(this.cVf), this.cz.MultiplyEqual(this.uVf * (1 - t)), i.AdditionEqual(this.cz)), !0)
    }
    yVf(t, i) {
        if (!this.Camera || !this.Camera.VehicleAnimationComponent?.Valid) return !1;
        var s = this.pVf();
        if (!this.pVf() && !this.fVf) return !1;
        s && (this.fVf = !0, this.KUf = 0, this.dVf = this.Camera.LastFrameCameraArmLocationSocketName, this.mVf = this.Camera.CameraArmLocationSocketName), this.Camera.VehicleAnimationComponent.GetCameraPosition(this.cz, this.dVf), this.Camera.VehicleAnimationComponent.GetCameraPosition(this.fz, this.mVf), this.KUf += t;
        s = MathUtils_1.MathUtils.Clamp(this.KUf / Math.max(.5), 0, 1);
        return this.fVf = s < 1, Vector_1.Vector.Lerp(this.cz, this.fz, s, i), !0
    }
    StopBufferPlayerLocation() {
        this.QUf = !1
    }
    zKf() {
        return this.Camera.ContainsAnyTag(lerpTimeTagList) && this.Camera.Fading ? this.Camera.FadeDuration : MOTORCYCLE_BUFFER_OUT_TIME
    }
}
exports.MotorCycleTransformBuffer = MotorCycleTransformBuffer;
class CameraTransformBuffer {
    constructor() {
        this.Hh = void 0, this.SVf = new Map
    }
    Init(t) {
        this.Hh = t;
        var i = new MotorCycleTransformBuffer;
        i.Init(t), this.SVf.set(1, i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraTransformBuffer] Init")
    }
    BufferPlayerLocation(t, i) {
        if (this.Hh)
            for (var [, s] of this.SVf)
                if (s.IsValid()) return void s.BufferPlayerLocation(t, i)
    }
    StopBufferPlayerLocation() {
        for (var [, t] of this.SVf) t.StopBufferPlayerLocation()
    }
    Clear() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraTransformBuffer] Clear"), this.Hh = void 0
    }
}
exports.CameraTransformBuffer = CameraTransformBuffer;
//# sourceMappingURL=CameraTransformBuffer.js.map