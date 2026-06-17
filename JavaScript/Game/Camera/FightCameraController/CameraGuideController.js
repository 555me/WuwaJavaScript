"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CameraGuideController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    GlobalData_1 = require("../../GlobalData"),
    CameraUtility_1 = require("../CameraUtility"),
    CameraControllerBase_1 = require("./CameraControllerBase"),
    IS_DEBUG = !1,
    DEFAULT_VALUE = -1,
    cameraGuideTag = 2123690177;
class CameraGuideController extends CameraControllerBase_1.CameraControllerBase {
    constructor() {
        super(...arguments), this.CheckAdjustYawAngleMin = 0, this.CheckAdjustYawAngleMax = 0, this
            .CameraArmLengthRateHorizontal = 0, this.CameraArmLengthRateVertical = 0, this
            .CameraArmLengthAdditionMax = 0, this.CameraArmOffsetHorizontalLengthRate = 0, this
            .CameraArmOffsetHorizontalLengthMax = 0, this.CameraArmOffsetVerticalLengthRate = 0, this
            .CameraArmOffsetVerticalLengthMax = 0, this.DefaultPitchInRangeMin = 0, this
            .DefaultPitchInRangeMax = 0, this.DefaultPitchOutRangeMin = 0, this.DefaultPitchOutRangeMax = 0,
            this.CameraPitchMin = 0, this.CameraPitchMax = 0, this.CameraPitchOffset = 0, this.NearerRange = 0,
            this.j1e = -0, this.c_e = -0, this.W1e = -0, this.m_e = !1, this.CurrentCameraArmLengthAddition = 0,
            this.d_e = 0, this.C_e = 0, this.CurrentCameraSpecificArmLength = 0, this
            .IsCameraSpecificArmLengthEnabled = !1, this.StartCameraSpecificArmLength = 0, this
            .DesiredCameraSpecificArmLength = 0, this.CurrentCameraArmOffset = Vector_1.Vector.Create(), this
            .B1e = Vector_1.Vector.Create(), this.g_e = Vector_1.Vector.Create(), this.GN1 = Vector_1.Vector
            .Create(), this.f_e = 0, this.ole = 0, this.rle = 0, this.sle = 0, this.ale = 0, this.H6 = 0, this
            .p_e = 0, this.FN1 = !1, this.QEm = !1, this.v_e = Vector_1.Vector.Create(), this.Ldc = Vector_1
            .Vector.Create(), this.M_e = DEFAULT_VALUE, this.E_e = 0, this.S_e = !1, this.Lz = Vector_1.Vector
            .Create(), this.Ctc = !0, this.V6m = void 0, this.j6m = !0, this.Cgg = !1
    }
    get IsBlending() {
        return 0 !== this.f_e
    }
    get ForceUsingCameraGuideParameters() {
        return this.Cgg
    }
    Name() {
        return "GuideController"
    }
    OnInit() {
        this.SetConfigMap(1, "CheckAdjustYawAngleMin"), this.SetConfigMap(2, "CheckAdjustYawAngleMax"), this
            .SetConfigMap(3, "CameraArmLengthRateHorizontal"), this.SetConfigMap(4,
                "CameraArmLengthRateVertical"), this.SetConfigMap(5, "CameraArmLengthAdditionMax"), this
            .SetConfigMap(6, "CameraArmOffsetHorizontalLengthRate"), this.SetConfigMap(7,
                "CameraArmOffsetHorizontalLengthMax"), this.SetConfigMap(8,
            "CameraArmOffsetVerticalLengthRate"), this.SetConfigMap(9, "CameraArmOffsetVerticalLengthMax"), this
            .SetConfigMap(10, "DefaultPitchInRangeMin"), this.SetConfigMap(11, "DefaultPitchInRangeMax"), this
            .SetConfigMap(12, "DefaultPitchOutRangeMin"), this.SetConfigMap(13, "DefaultPitchOutRangeMax"), this
            .SetConfigMap(17, "NearerRange"), this.SetConfigMap(14, "CameraPitchMin"), this.SetConfigMap(15,
                "CameraPitchMax"), this.SetConfigMap(16, "CameraPitchOffset"), this.RegisterPairConfigKey(1, 2),
            this.RegisterPairConfigKey(10, 11), this.RegisterPairConfigKey(12, 13), this.RegisterPairConfigKey(
                14, 15)
    }
    ExitCameraGuide() {
        this.Ctc && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57,
            "[CameraLookAt] OnExitGuide ExitCameraGuide"), this.y_e()
    }
    ExitCameraGuideAtOnce() {
        this.Ctc && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 45,
            "[CameraLookAt] OnExitGuide ExitCameraGuideAtOnce"), this.nWc()
    }
    SetConfigs(t, i) {
        super.SetConfigs(t, i), this.S_e = !0
    }
    ApplyCameraGuide(t, i, s, h, a, e, r, o = !1, _ = !1, l = 0, n = !1, m, C = !1) {
        this.Ctc && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraLookAt] ApplyCameraGuide", [
            "lookAt", t
        ], ["fadeInTime", i], ["stayTime", s], ["fadeOutTime", h], ["lockCameraInput", a], [
            "endPosition", e
        ], ["fov", r], ["ignoreAdjustYaw", o], ["staticCamera", _], ["disableArmOffset", n], [
            "forceUsingCameraGuideParameters", C
        ]), this.IsActivate && this.S_e ? (this.v_e.FromUeVector(t), CameraUtility_1.CameraUtility
            .GetVectorInGravity(t, this.Ldc), this.j1e = i, this.c_e = s, this.W1e = h, this.m_e = a, this
            .FN1 = _, this.Cgg = C, this.I_e(l), t = this.Camera.PlayerLocation, i = this.Camera
            .CurrentCamera.ArmRotation, s = Vector_1.Vector.Create(), i.Vector(s), (h = Vector_1.Vector
                .Create())
            .DeepCopy(this.v_e), h.SubtractionEqual(e ?? t), CameraUtility_1.CameraUtility
            .GetVectorInGravity(h, h), CameraUtility_1.CameraUtility.GetVectorInGravity(s, s), a = Rotator_1
            .Rotator.Create(), h.Rotation(a), this.ale = a.Yaw, this.sle = this.Camera
            .CameraRotationInGravity.Yaw, this.FN1 || o || (_ = h.CosineAngle2D(s), h.SineAngle2D(s) < 0 ?
                _ > Math.cos(this.CheckAdjustYawAngleMin * MathUtils_1.MathUtils.DegToRad) ? this.ale +=
                this.CheckAdjustYawAngleMin : _ < Math.cos(this.CheckAdjustYawAngleMax * MathUtils_1
                    .MathUtils.DegToRad) ? this.ale += this.CheckAdjustYawAngleMax : this.ale = this.sle :
                _ > Math.cos(this.CheckAdjustYawAngleMin * MathUtils_1.MathUtils.DegToRad) ? this.ale -=
                this.CheckAdjustYawAngleMin : _ < Math.cos(this.CheckAdjustYawAngleMax * MathUtils_1
                    .MathUtils.DegToRad) ? this.ale -= this.CheckAdjustYawAngleMax : this.ale = this.sle),
            180 < this.sle - this.ale ? this.ale += 360 : 180 < this.ale - this.sle && (this.ale -= 360),
            this.FN1 ? (this.ole = this.Camera.CameraRotationInGravity.Pitch, this.rle = a.Pitch) : (C =
                Rotator_1.Rotator.Create(), h.Rotation(C), this.ole = this.Camera.CameraRotationInGravity
                .Pitch, h.Size() > this.NearerRange ? (i = C.Pitch + this.CameraPitchOffset, this.rle =
                    MathUtils_1.MathUtils.Clamp(i, this.CameraPitchMin, this.CameraPitchMax)) : this.rle =
                MathUtils_1.MathUtils.RangeClamp(h.Z, this.DefaultPitchInRangeMin, this
                    .DefaultPitchInRangeMax, this.DefaultPitchOutRangeMin, this.DefaultPitchOutRangeMax)),
            o = h.Size2D(), 0 < l ? (this.C_e = 0, this.DesiredCameraSpecificArmLength = l, this
                .IsCameraSpecificArmLengthEnabled = !0) : (this.C_e = o * this
                .CameraArmLengthRateHorizontal + Math.abs(h.Z) * this.CameraArmLengthRateVertical, this
                .C_e = MathUtils_1.MathUtils.Clamp(this.C_e, 0, this.CameraArmLengthAdditionMax), this
                .DesiredCameraSpecificArmLength = 0, this.IsCameraSpecificArmLengthEnabled = !1), this.GN1
            .DeepCopy(t), this.QEm = n, this.QEm ? this.g_e.Reset() : e ? (this.g_e.DeepCopy(e), this.g_e
                .SubtractionEqual(t)) : ((s = Vector_1.Vector.Create())
                .DeepCopy(this.v_e), s.SubtractionEqual(t), CameraUtility_1.CameraUtility.SetZnInGravity(s,
                    0, s), o * this.CameraArmOffsetHorizontalLengthRate > this
                .CameraArmOffsetHorizontalLengthMax ? (s.Normalize(MathUtils_1.MathUtils.KindaSmallNumber),
                    this.g_e.DeepCopy(s), this.g_e.MultiplyEqual(this.CameraArmOffsetHorizontalLengthMax)) :
                (this.g_e.DeepCopy(s), this.g_e.MultiplyEqual(this.CameraArmOffsetHorizontalLengthRate)),
                _ = (this.Ldc.Z - this.Camera.PlayerLocationInGravity.Z) * this
                .CameraArmOffsetVerticalLengthRate, _ = MathUtils_1.MathUtils.Clamp(_, -this
                    .CameraArmOffsetVerticalLengthMax, this.CameraArmOffsetVerticalLengthMax),
                CameraUtility_1.CameraUtility.SetZnInGravity(this.g_e, _, this.g_e)), this.Camera
            .AddPlayerTag(cameraGuideTag), this.E_e = this.Camera.CurrentCamera.Fov, this.M_e = void 0 !==
            r && 0 < r && r !== this.M_e ? r : DEFAULT_VALUE, m ? (this.V6m && this.V6m(), this.V6m = m,
                this.j6m = !1) : this.j6m = !0, (a = GlobalData_1.GlobalData.BpEventManager)
            ?.IsValid() && a.当触发相机注视时.Broadcast()) : this.Ctc && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "Camera", 57, "[CameraLookAt] ApplyCameraGuide Fail", ["this.IsActivate", this.IsActivate],
            ["this.Initialized", this.S_e]), this.ShowBlockSetInfo("CameraLookAt"))
    }
    T_e(t) {
        var i = MathUtils_1.MathUtils.LerpSin(this.sle, this.ale, t),
            s = MathUtils_1.MathUtils.LerpSin(this.ole, this.rle, t);
        CameraUtility_1.CameraUtility.SetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation, Rotator_1
                .Rotator.Create(s, i, 0)), this.Camera.IsModifiedArmRotationPitch = !0, this.Camera
            .IsModifiedArmRotationYaw = !0, this.M_e && DEFAULT_VALUE !== this.M_e && (s = MathUtils_1.MathUtils
                .LerpSin(this.E_e, this.M_e, t), this.Camera.DesiredCamera.Fov = s)
    }
    L_e(t) {
        var i, s;
        this.IsCameraSpecificArmLengthEnabled ? this.CurrentCameraSpecificArmLength = MathUtils_1.MathUtils
            .LerpSin(this.StartCameraSpecificArmLength, this.DesiredCameraSpecificArmLength, t) : this
            .CurrentCameraArmLengthAddition = MathUtils_1.MathUtils.LerpSin(this.d_e, this.C_e, t), Vector_1
            .Vector.LerpSin(this.B1e, this.g_e, t, this.CurrentCameraArmOffset), this.FN1 && !this.QEm && (this
                .Lz.DeepCopy(this.Camera.PlayerLocation), this.Lz.SubtractionEqual(this.GN1), this
                .CurrentCameraArmOffset.SubtractionEqual(this.Lz)), IS_DEBUG && (t = Vector_1.Vector.Create(this
                    .Camera.PlayerLocation), (i = Vector_1.Vector.Create())
                .AdditionEqual(t)
                .AdditionEqual(this.CurrentCameraArmOffset), (s = Vector_1.Vector.Create())
                .AdditionEqual(t)
                .AdditionEqual(this.g_e), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World,
                    this.Camera.PlayerLocation.ToUeVector(), i.ToUeVector(), new UE.LinearColor(0, 1, 0, 1), 0,
                    5), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, i.ToUeVector(), s
                    .ToUeVector(), new UE.LinearColor(1, 1, 0, 1), 0, 5), 0 !== this.f_e) && UE
            .KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, this.v_e.ToUeVector(), s
                .ToUeVector(), new UE.LinearColor(1, 0, 0, 1), 0, 5)
    }
    D_e(t) {
        1 <= t && (this.CurrentCameraArmLengthAddition = this.d_e, this.CurrentCameraSpecificArmLength = this
                .StartCameraSpecificArmLength, this.B1e.DeepCopy(this.CurrentCameraArmOffset)), this
            .IsCameraSpecificArmLengthEnabled ? this.CurrentCameraSpecificArmLength = MathUtils_1.MathUtils
            .LerpSin(this.StartCameraSpecificArmLength, this.Camera.GetRawArmLength(), t) : this
            .CurrentCameraArmLengthAddition = MathUtils_1.MathUtils.LerpSin(this.d_e, 0, t), this.Lz.DeepCopy(
                this.B1e), this.FN1 && !this.QEm && (this.Lz.AdditionEqual(this.GN1), this.Lz.SubtractionEqual(
                this.Camera.PlayerLocation)), Vector_1.Vector.LerpSin(this.Lz, Vector_1.Vector.ZeroVectorProxy,
                t, this.CurrentCameraArmOffset), this.M_e && DEFAULT_VALUE !== this.M_e && (t = MathUtils_1
                .MathUtils.LerpSin(this.E_e, this.Camera.Fov, t), this.Camera.DesiredCamera.Fov = t)
    }
    UpdateInternal(t) {
        switch (this.H6 += t, !this.m_e && this.Hqc() && this.y_e(), this.f_e) {
            case 1:
                var i = 0 < this.j1e ? this.H6 / this.j1e : 1,
                    i = MathUtils_1.MathUtils.Clamp(i, 0, 1);
                this.T_e(i), this.L_e(i), this.H6 > this.j1e && this.R_e();
                break;
            case 2:
                this.FN1 && !this.QEm && (this.Lz.DeepCopy(this.Camera.PlayerLocation), this.Lz
                        .SubtractionEqual(this.GN1), this.CurrentCameraArmOffset.DeepCopy(this.g_e), this
                        .CurrentCameraArmOffset.SubtractionEqual(this.Lz)), 0 <= this.c_e && this.H6 > this
                    .j1e + this.c_e && (this.V6m && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 45,
                            "[CameraLookAt] EBlendState.Staying结束时先执行Callback"), this.V6m(), this.V6m =
                        void 0), this.j6m) && (this.Ctc && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57,
                        "[CameraLookAt] OnExitGuide EBlendState.Staying"), this.y_e());
                break;
            case 3:
                this.p_e += t;
                i = 0 < this.W1e ? this.p_e / this.W1e : 1, i = MathUtils_1.MathUtils.Clamp(i, 0, 1);
                this.D_e(i), this.p_e > this.W1e && (this.f_e = 0, this.IsCameraSpecificArmLengthEnabled = !1,
                    this.Camera.RemovePlayerTag(cameraGuideTag))
        }
    }
    OnDisable() {
        this.Ctc && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57,
            "[CameraLookAt] OnExitGuide OnDisable"), this.y_e()
    }
    UpdateDeactivateInternal(t) {
        3 === this.f_e && (this.p_e += t, t = 0 < this.W1e ? this.p_e / this.W1e : 1, t = MathUtils_1.MathUtils
            .Clamp(t, 0, 1), this.D_e(t), this.p_e > this.W1e) && (this.f_e = 0, this
            .IsCameraSpecificArmLengthEnabled = !1, this.Camera.RemovePlayerTag(cameraGuideTag))
    }
    I_e(t) {
        this.Ctc && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57,
                "[CameraLookAt] ApplyCameraGuide OnEnterGuide", ["this.StartCameraArmLengthAddition", this
                    .CurrentCameraArmLengthAddition
                ], ["this.StartCameraArmOffset", this.CurrentCameraArmOffset]), this.f_e = 1, this.H6 = 0, (this
                .p_e = 0) < t ? (this.StartCameraSpecificArmLength = this.Camera.GetRawArmLength(), this.d_e =
                0, this.CurrentCameraArmLengthAddition = 0) : (this.d_e = this.CurrentCameraArmLengthAddition,
                this.StartCameraSpecificArmLength = 0), this.B1e.Set(this.CurrentCameraArmOffset.X, this
                .CurrentCameraArmOffset.Y, this.CurrentCameraArmOffset.Z), this.m_e && this.Camera
            .CameraInputController.Lock(this), this.Camera.CameraRotationZone.Lock(this)
    }
    R_e() {
        this.f_e = 2
    }
    y_e() {
        1 !== this.f_e && 2 !== this.f_e || (this.Ctc && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57,
                    "[CameraLookAt] ApplyCameraGuide OnExitGuide", ["this.FadeInTime", this.j1e], [
                        "this.ElapsedTime", this.H6
                    ], ["this.FadeOutElapsedTime", this.p_e], ["this.BlendState", this.f_e]), this.f_e = 3, this
                .p_e = 0, this.d_e = this.CurrentCameraArmLengthAddition, this.StartCameraSpecificArmLength =
                this.CurrentCameraSpecificArmLength, this.B1e.DeepCopy(this.CurrentCameraArmOffset), this.GN1
                .DeepCopy(this.Camera.PlayerLocation), this.Camera.CameraInputController.Unlock(this), this
                .M_e && DEFAULT_VALUE !== this.M_e && (this.E_e = this.Camera.CurrentCamera.Fov)), this.Camera
            .CameraRotationZone.Unlock(this), this.j6m = !0, this.Cgg = !1, this.V6m = void 0, this.Camera
            .RemovePlayerTag(cameraGuideTag)
    }
    nWc() {
        1 !== this.f_e && 2 !== this.f_e || (this.Ctc && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 45,
                    "[CameraLookAt] 立马退出Guide", ["this.FadeInTime", this.j1e], ["this.ElapsedTime", this.H6], [
                        "this.FadeOutElapsedTime", this.p_e
                    ], ["this.BlendState", this.f_e]), this.p_e = 0, this.d_e = this
                .CurrentCameraArmLengthAddition, this.StartCameraSpecificArmLength = this
                .CurrentCameraSpecificArmLength, this.B1e.DeepCopy(this.CurrentCameraArmOffset), this.GN1
                .DeepCopy(this.Camera.PlayerLocation), this.Camera.CameraInputController.Unlock(this), this
                .M_e && DEFAULT_VALUE !== this.M_e && (this.E_e = this.Camera.CurrentCamera.Fov)), this.Camera
            .CameraRotationZone.Unlock(this), this.D_e(1), this.f_e = 0, this
            .IsCameraSpecificArmLengthEnabled = !1, this.Cgg = !1, this.j6m = !0, this.V6m = void 0, this.Camera
            .RemovePlayerTag(cameraGuideTag)
    }
    IsLockCameraInput() {
        return this.m_e
    }
    Hqc() {
        var t;
        return !!this.Camera.CharacterEntityHandle?.Valid && !!(t = this.Camera.CharacterEntityHandle.Entity
                .GetComponent(69))
            ?.Valid && t.HasCameraInput()
    }
    CameraGuideFinishStaying() {
        this.j6m = !0
    }
    IsCameraGuideAvailable() {
        return this.IsActivate && this.S_e
    }
}
exports.CameraGuideController = CameraGuideController;
//# sourceMappingURL=CameraGuideController.js.map
