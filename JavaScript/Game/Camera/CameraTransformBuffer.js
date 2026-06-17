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
    PLAYER_SOCKET_BUFFER_TIME = .5,
    lerpTimeTagList = [1878618325];
class MotorCycleTransformBuffer {
    constructor() {
        this.Camera = void 0, this.RGf = !1, this.LGf = 0, this.eXf = 0, this.PGf = Vector_1.Vector.Create(), this
            .tXf = Vector_1.Vector.Create(), this.iXf = FNameUtil_1.FNameUtil.EMPTY, this.rXf = FNameUtil_1
            .FNameUtil.EMPTY, this.oXf = !1, this.cz = Vector_1.Vector.Create(), this.fz = Vector_1.Vector.Create(),
            this.pz = Vector_1.Vector.Create()
    }
    Init(t) {
        this.Camera = t
    }
    IsValid() {
        return !!this.Camera?.BaseVehiclePerformComponent?.Valid && "Motorcycle" === this.Camera
            .BaseVehiclePerformComponent.VehicleType || this.nXf() || this.sXf()
    }
    IsNeedBufferPlayerLocation() {
        return !!this.Camera && this.Camera.LastFrameAttachToVehicle !== this.Camera.AttachToVehicle
    }
    aXf() {
        return !(!this.Camera || !this.Camera.VehicleAnimationComponent?.Valid || this.Camera
            .LastFrameCameraArmLocationSocketName.op_Equality(this.Camera.CameraArmLocationSocketName))
    }
    nXf() {
        return this.RGf || this.IsNeedBufferPlayerLocation()
    }
    sXf() {
        return this.oXf || this.aXf()
    }
    BufferPlayerLocation(t, i) {
        this.nXf() && this.hXf(t, i) || this.sXf() && this.lXf(t, i)
    }
    hXf(t, i) {
        return !!this.Camera && (this.Camera.AttachToVehicle || (this.IsNeedBufferPlayerLocation() && (this.RGf = !
                0, this.LGf = 0, this.PGf.DeepCopy(this.Camera.LastFramePlayerLocation), this.Camera
                .VehicleAnimationComponent?.Valid ? this.Camera.VehicleAnimationComponent.GetCameraPosition(
                    this.pz, VehicleAnimationComponent_1.VehicleAnimationComponent.SeatProp01) : this.pz
                .DeepCopy(this.Camera.PlayerLocation), this.Camera.GetPlayerLocation(this.fz), this.pz
                .Subtraction(this.fz, this.tXf), this.eXf = this.tXf.Size(), this.tXf.Normalize()), this
            .LGf += t, t = 0 < (t = this.Q1g()) ? MathUtils_1.MathUtils.Clamp(this.LGf / t, 0, 1) : 1, this
            .RGf = t < 1, this.cz.DeepCopy(this.tXf), this.cz.MultiplyEqual(this.eXf * (1 - t)), i
            .AdditionEqual(this.cz)), !0)
    }
    lXf(t, i) {
        if (!this.Camera || !this.Camera.VehicleAnimationComponent?.Valid) return !1;
        var s = this.aXf();
        if (!this.aXf() && !this.oXf) return !1;
        s && (this.oXf = !0, this.LGf = 0, this.iXf = this.Camera.LastFrameCameraArmLocationSocketName, this.rXf =
                this.Camera.CameraArmLocationSocketName), this.Camera.VehicleAnimationComponent.GetCameraPosition(
                this.cz, this.iXf), this.Camera.VehicleAnimationComponent.GetCameraPosition(this.fz, this.rXf), this
            .LGf += t;
        s = this.xSp(), t = 0 < s ? MathUtils_1.MathUtils.Clamp(this.LGf / s, 0, 1) : 1;
        return this.oXf = t < 1, Vector_1.Vector.Lerp(this.cz, this.fz, t, i), !0
    }
    StopBufferPlayerLocation() {
        this.RGf = !1
    }
    Q1g() {
        return this.Camera.ContainsAnyTag(lerpTimeTagList) && this.Camera.Fading ? this.Camera.FadeDuration :
            MOTORCYCLE_BUFFER_OUT_TIME
    }
    xSp() {
        return this.Camera.ContainsAnyTag(lerpTimeTagList) && this.Camera.Fading ? this.Camera.FadeDuration :
            PLAYER_SOCKET_BUFFER_TIME
    }
}
exports.MotorCycleTransformBuffer = MotorCycleTransformBuffer;
class CameraTransformBuffer {
    constructor() {
        this.Hh = void 0, this._Xf = new Map
    }
    Init(t) {
        this.Hh = t;
        var i = new MotorCycleTransformBuffer;
        i.Init(t), this._Xf.set(1, i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57,
            "[CameraTransformBuffer] Init")
    }
    BufferPlayerLocation(t, i) {
        if (this.Hh)
            for (var [, s] of this._Xf)
                if (s.IsValid()) return void s.BufferPlayerLocation(t, i)
    }
    StopBufferPlayerLocation() {
        for (var [, t] of this._Xf) t.StopBufferPlayerLocation()
    }
    Clear() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraTransformBuffer] Clear"), this.Hh = void 0
    }
}
exports.CameraTransformBuffer = CameraTransformBuffer;
//# sourceMappingURL=CameraTransformBuffer.js.map
