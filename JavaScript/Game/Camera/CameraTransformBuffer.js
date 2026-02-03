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
        this.Camera = void 0, this.DGf = !1, this.UGf = 0, this.ZKf = 0, this.BGf = Vector_1.Vector.Create(), this.eXf = Vector_1.Vector.Create(), this.tXf = FNameUtil_1.FNameUtil.EMPTY, this.iXf = FNameUtil_1.FNameUtil.EMPTY, this.rXf = !1, this.cz = Vector_1.Vector.Create(), this.fz = Vector_1.Vector.Create(), this.pz = Vector_1.Vector.Create()
    }
    Init(t) {
        this.Camera = t
    }
    IsValid() {
        return !!this.Camera?.BaseVehiclePerformComponent?.Valid && "Motorcycle" === this.Camera.BaseVehiclePerformComponent.VehicleType || this.oXf() || this.nXf()
    }
    IsNeedBufferPlayerLocation() {
        return !!this.Camera && this.Camera.LastFrameAttachToVehicle !== this.Camera.AttachToVehicle
    }
    sXf() {
        return !(!this.Camera || !this.Camera.VehicleAnimationComponent?.Valid) && this.Camera.LastFrameCameraArmLocationSocketName !== this.Camera.CameraArmLocationSocketName
    }
    oXf() {
        return this.DGf || this.IsNeedBufferPlayerLocation()
    }
    nXf() {
        return this.rXf || this.sXf()
    }
    BufferPlayerLocation(t, i) {
        this.oXf() && this.aXf(t, i) || this.nXf() && this.hXf(t, i)
    }
    aXf(t, i) {
        return !!this.Camera && (this.Camera.AttachToVehicle || (this.IsNeedBufferPlayerLocation() && (this.DGf = !0, this.UGf = 0, this.BGf.DeepCopy(this.Camera.LastFramePlayerLocation), this.Camera.VehicleAnimationComponent?.Valid ? this.Camera.VehicleAnimationComponent.GetCameraPosition(this.pz, VehicleAnimationComponent_1.VehicleAnimationComponent.SeatProp01) : this.pz.DeepCopy(this.Camera.PlayerLocation), this.Camera.GetPlayerLocation(this.fz), this.pz.Subtraction(this.fz, this.eXf), this.ZKf = this.eXf.Size(), this.eXf.Normalize()), this.UGf += t, t = 0 < (t = this.W1g()) ? MathUtils_1.MathUtils.Clamp(this.UGf / t, 0, 1) : 1, this.DGf = t < 1, this.cz.DeepCopy(this.eXf), this.cz.MultiplyEqual(this.ZKf * (1 - t)), i.AdditionEqual(this.cz)), !0)
    }
    hXf(t, i) {
        if (!this.Camera || !this.Camera.VehicleAnimationComponent?.Valid) return !1;
        var s = this.sXf();
        if (!this.sXf() && !this.rXf) return !1;
        s && (this.rXf = !0, this.UGf = 0, this.tXf = this.Camera.LastFrameCameraArmLocationSocketName, this.iXf = this.Camera.CameraArmLocationSocketName), this.Camera.VehicleAnimationComponent.GetCameraPosition(this.cz, this.tXf), this.Camera.VehicleAnimationComponent.GetCameraPosition(this.fz, this.iXf), this.UGf += t;
        s = MathUtils_1.MathUtils.Clamp(this.UGf / Math.max(.5), 0, 1);
        return this.rXf = s < 1, Vector_1.Vector.Lerp(this.cz, this.fz, s, i), !0
    }
    StopBufferPlayerLocation() {
        this.DGf = !1
    }
    W1g() {
        return this.Camera.ContainsAnyTag(lerpTimeTagList) && this.Camera.Fading ? this.Camera.FadeDuration : MOTORCYCLE_BUFFER_OUT_TIME
    }
}
exports.MotorCycleTransformBuffer = MotorCycleTransformBuffer;
class CameraTransformBuffer {
    constructor() {
        this.Hh = void 0, this.lXf = new Map
    }
    Init(t) {
        this.Hh = t;
        var i = new MotorCycleTransformBuffer;
        i.Init(t), this.lXf.set(1, i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraTransformBuffer] Init")
    }
    BufferPlayerLocation(t, i) {
        if (this.Hh)
            for (var [, s] of this.lXf)
                if (s.IsValid()) return void s.BufferPlayerLocation(t, i)
    }
    StopBufferPlayerLocation() {
        for (var [, t] of this.lXf) t.StopBufferPlayerLocation()
    }
    Clear() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraTransformBuffer] Clear"), this.Hh = void 0
    }
}
exports.CameraTransformBuffer = CameraTransformBuffer;
//# sourceMappingURL=CameraTransformBuffer.js.map