"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BigJumpUnit = exports.DEFAULT_GRAVITY = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    CurveUtils_1 = require("../../../../../../Core/Utils/Curve/CurveUtils"),
    Quat_1 = require("../../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    GravityUtils_1 = require("../../../../../Utils/GravityUtils");
exports.DEFAULT_GRAVITY = 1960;
class BigJumpUnit {
    constructor() {
        this.qJo = -0, this.GJo = -0, this.dYi = Vector_1.Vector.Create(), this.NJo = Vector_1.Vector.Create(), this
            .fDe = Vector_1.Vector.Create(), this.kJo = void 0, this.FJo = -0, this.Tdc = Vector_1.Vector.Create(0,
                0, -1), this.VJo = Vector_1.Vector.Create(), this.HJo = Vector_1.Vector.Create(), this.Z_p = !1,
            this.eup = !1, this.lwm = Quat_1.Quat.Create(), this.tup = Quat_1.Quat.Create(), this.vgn = Rotator_1
            .Rotator.Create(), this.iup = void 0
    }
    GetEndRotator() {
        return this.vgn
    }
    SetStartPoint(i) {
        this.dYi.DeepCopy(i)
    }
    SetAll(i, t, s, h, U = "", u = exports.DEFAULT_GRAVITY, e = void 0, r, n = "", m = void 0) {
        this.qJo = i, this.dYi.DeepCopy(t), this.NJo.DeepCopy(s), this.fDe.DeepCopy(h), this.kJo = U ?
            ResourceSystem_1.ResourceSystem.Load(U, UE.CurveFloat) : void 0, m && this.lwm.DeepCopy(m), this.Z_p = !
            0, e ? (this.vgn.DeepCopy(e), this.eup = !0, this.vgn.Quaternion(this.tup), this.Z_p || this.lwm
                .DeepCopy(this.tup)) : this.eup = !1, this.iup = n ? ResourceSystem_1.ResourceSystem.Load(n, UE
                .CurveFloat) : void 0, this.FJo = u, this.Tdc.DeepCopy(r ?? Vector_1.Vector.DownVectorProxy)
    }
    Init() {
        var i, t;
        this.fDe.Subtraction(this.NJo, BigJumpUnit.Lz), 0 < this.FJo && GravityUtils_1.GravityUtils.GetZnInGravity(
            this.Tdc, BigJumpUnit.Lz) < -MathUtils_1.MathUtils.SmallNumber ? (this.fDe.Subtraction(this.dYi,
                BigJumpUnit.Lz), this.eup || (this.Tdc.UnaryNegation(BigJumpUnit.Tz), MathUtils_1.MathUtils
                .LookRotationUpFirst(BigJumpUnit.Lz, BigJumpUnit.Tz, this.tup), this.tup.Rotator(this.vgn)),
            this.NJo.Subtraction(this.dYi, BigJumpUnit.Tz), GravityUtils_1.GravityUtils
            .ConvertToPlanarVectorForDirect(this.Tdc, BigJumpUnit.Lz), GravityUtils_1.GravityUtils
            .ConvertToPlanarVectorForDirect(this.Tdc, BigJumpUnit.Tz), BigJumpUnit.Lz.Normalize(), BigJumpUnit
            .Lz.MultiplyEqual(BigJumpUnit.Tz.DotProduct(BigJumpUnit.Lz)), BigJumpUnit.Lz.AdditionEqual(this
            .dYi), i = GravityUtils_1.GravityUtils.GetZnInGravityForDirect(this.Tdc, this.NJo), this.NJo
            .DeepCopy(BigJumpUnit.Lz), GravityUtils_1.GravityUtils.SetZnInGravity(this.Tdc, this.NJo, i), t =
            GravityUtils_1.GravityUtils.GetZnInGravityForDirect(this.Tdc, this.fDe), this.GJo = Math.sqrt(2 * (
                i - t) / this.FJo), this.fDe.Subtraction(this.NJo, BigJumpUnit.Lz), GravityUtils_1.GravityUtils
            .ConvertToPlanarVectorForDirect(this.Tdc, BigJumpUnit.Lz), BigJumpUnit.Lz.Division(this.GJo, this
                .HJo), this.NJo.Subtraction(this.dYi, BigJumpUnit.Lz), GravityUtils_1.GravityUtils
            .ConvertToPlanarVectorForDirect(this.Tdc, BigJumpUnit.Lz), BigJumpUnit.Lz.DivisionEqual(this.qJo),
            BigJumpUnit.Lz.MultiplyEqual(2), BigJumpUnit.Lz.Subtraction(this.HJo, this.VJo)) : (this.NJo
            .Subtraction(this.dYi, BigJumpUnit.Lz), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForDirect(
                this.Tdc, BigJumpUnit.Lz), BigJumpUnit.Lz.DivisionEqual(this.qJo), this.VJo.DeepCopy(BigJumpUnit
                .Lz), this.HJo.DeepCopy(this.VJo), this.GJo = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Test", 6, "Catapult No P2")), this.Z_p || this.lwm.DeepCopy(this.tup)
    }
    SetByTime(i, t, s, h, U, u) {
        this.qJo = i, this.GJo = t, this.dYi.DeepCopy(s), this.NJo.DeepCopy(h), this.fDe.DeepCopy(U), this.Tdc
            .DeepCopy(u ?? Vector_1.Vector.DownVectorProxy)
    }
    SetCurveAndRotator(i, t = "", s = void 0, h = void 0) {
        this.kJo = i ? ResourceSystem_1.ResourceSystem.Load(i, UE.CurveFloat) : void 0, this.iup = t ?
            ResourceSystem_1.ResourceSystem.Load(t, UE.CurveFloat) : void 0, h ? (this.lwm.DeepCopy(h), this.Z_p = !
                0) : this.Z_p = !1, s ? (this.vgn.DeepCopy(s), this.eup = !0, this.vgn.Quaternion(this.tup), this
                .Z_p || this.lwm.DeepCopy(this.tup)) : this.eup = !1
    }
    InitByTime() {
        var i, t;
        this.qJo <= MathUtils_1.MathUtils.SmallNumber ? (this.qJo = 0, this.NJo.DeepCopy(this.dYi), this.GJo >
                MathUtils_1.MathUtils.SmallNumber ? (t = GravityUtils_1.GravityUtils.GetZnInGravityForDirect(this
                        .Tdc, this.NJo), i = GravityUtils_1.GravityUtils.GetZnInGravityForDirect(this.Tdc, this
                    .fDe), this.FJo = 2 * (t - i) / (this.GJo * this.GJo), this.fDe.Subtraction(this.NJo,
                        BigJumpUnit.Lz), this.eup || (this.Tdc.UnaryNegation(BigJumpUnit.Tz), MathUtils_1.MathUtils
                        .LookRotationUpFirst(BigJumpUnit.Lz, BigJumpUnit.Tz, this.tup), this.tup.Rotator(this.vgn)),
                    this.fDe.Subtraction(this.NJo, BigJumpUnit.Lz), GravityUtils_1.GravityUtils
                    .ConvertToPlanarVectorForDirect(this.Tdc, BigJumpUnit.Lz), BigJumpUnit.Lz.Division(this.GJo,
                        this.HJo)) : (this.FJo = 0, this.GJo = 0, this.HJo.Reset()), this.VJo.DeepCopy(this.HJo)) :
            (this.fDe.Subtraction(this.NJo, BigJumpUnit.Lz), this.GJo > MathUtils_1.MathUtils.SmallNumber &&
                GravityUtils_1.GravityUtils.GetZnInGravity(this.Tdc, BigJumpUnit.Lz) < -MathUtils_1.MathUtils
                .SmallNumber ? (t = GravityUtils_1.GravityUtils.GetZnInGravityForDirect(this.Tdc, this.NJo), i =
                    GravityUtils_1.GravityUtils.GetZnInGravityForDirect(this.Tdc, this.fDe), this.FJo = 2 * (t -
                    i) / (this.GJo * this.GJo), this.fDe.Subtraction(this.dYi, BigJumpUnit.Lz), this.eup || (this
                        .Tdc.UnaryNegation(BigJumpUnit.Tz), MathUtils_1.MathUtils.LookRotationUpFirst(BigJumpUnit
                            .Lz, BigJumpUnit.Tz, this.tup), this.tup.Rotator(this.vgn)), this.NJo.Subtraction(this
                        .dYi, BigJumpUnit.Tz), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForDirect(this.Tdc,
                        BigJumpUnit.Lz), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForDirect(this.Tdc,
                        BigJumpUnit.Tz), BigJumpUnit.Lz.Normalize(), BigJumpUnit.Lz.MultiplyEqual(BigJumpUnit.Tz
                        .DotProduct(BigJumpUnit.Lz)), BigJumpUnit.Lz.AdditionEqual(this.dYi), t = GravityUtils_1
                    .GravityUtils.GetZnInGravityForDirect(this.Tdc, this.NJo), this.NJo.DeepCopy(BigJumpUnit.Lz),
                    GravityUtils_1.GravityUtils.SetZnInGravity(this.Tdc, this.NJo, t), this.fDe.Subtraction(this
                        .NJo, BigJumpUnit.Lz), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForDirect(this.Tdc,
                        BigJumpUnit.Lz), BigJumpUnit.Lz.Division(this.GJo, this.HJo), this.NJo.Subtraction(this.dYi,
                        BigJumpUnit.Lz), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForDirect(this.Tdc,
                        BigJumpUnit.Lz), BigJumpUnit.Lz.DivisionEqual(this.qJo), BigJumpUnit.Lz.MultiplyEqual(2),
                    BigJumpUnit.Lz.Subtraction(this.HJo, this.VJo)) : (this.FJo = 0, this.NJo.Subtraction(this.dYi,
                        BigJumpUnit.Lz), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForDirect(this.Tdc,
                        BigJumpUnit.Lz), BigJumpUnit.Lz.DivisionEqual(this.qJo), this.VJo.DeepCopy(BigJumpUnit.Lz),
                    this.HJo.DeepCopy(this.VJo), this.GJo = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6,
                        "Catapult No P2"))), this.Z_p || this.lwm.DeepCopy(this.tup)
    }
    ToString() {
        return `TimeLength: ${this.qJo} + ${this.GJo}, Points: ${this.dYi.ToString()}, ${this.NJo.ToString()}, ${this.fDe.ToString()}
  Gravity2: ${this.FJo}, Speeds: ${this.VJo.ToString()}, ` + this.HJo.ToString()
    }
    get RisingTime() {
        return this.qJo
    }
    get TimeLength() {
        return this.qJo + this.GJo
    }
    GetLocation(i, t) {
        var s, h, U;
        i < this.qJo ? (Vector_1.Vector.Lerp(this.VJo, this.HJo, i / this.qJo, t), t.AdditionEqual(this.VJo), t
            .MultiplyEqual(i / 2), t.AdditionEqual(this.dYi), s = this.kJo ? this.kJo.GetFloatValue(i / this
                .qJo) : CurveUtils_1.CurveUtils.DefaultPara.GetCurrentValue(i / this.qJo), U = GravityUtils_1
            .GravityUtils.GetZnInGravityForDirect(this.Tdc, this.dYi), h = GravityUtils_1.GravityUtils
            .GetZnInGravityForDirect(this.Tdc, this.NJo), GravityUtils_1.GravityUtils.SetZnInGravity(this.Tdc,
                t, MathUtils_1.MathUtils.Lerp(U, h, s))) : (U = i - this.qJo, this.HJo.Multiply(U, t),
            GravityUtils_1.GravityUtils.SetZnInGravity(this.Tdc, t, -this.FJo * U * U / 2), t.AdditionEqual(this
                .NJo))
    }
    GetOffset(i, t, s) {
        this.GetLocation(i, BigJumpUnit.Lz), this.GetLocation(i + t, s), s.SubtractionEqual(BigJumpUnit.Lz)
    }
    GetSpeed(i, t) {
        i < this.qJo ? (Vector_1.Vector.Lerp(this.VJo, this.HJo, i / this.qJo, t), t.AdditionEqual(this.VJo), t
            .MultiplyEqual(.5)) : (t.DeepCopy(this.HJo), i = i - this.qJo, GravityUtils_1.GravityUtils
            .SetZnInGravity(this.Tdc, t, -this.FJo * i))
    }
    GetQuat(i, t) {
        let s = i / this.TimeLength;
        this.iup && (s = this.iup.GetFloatValue(s)), Quat_1.Quat.Slerp(this.lwm, this.tup, s, t)
    }
    GetQuatOffset(i, t, s) {
        this.eup ? (this.GetQuat(i, BigJumpUnit.az), BigJumpUnit.az.Inverse(BigJumpUnit.KJ), this.GetQuat(i + t,
            BigJumpUnit.az), BigJumpUnit.az.Multiply(BigJumpUnit.KJ, s)) : s.DeepCopy(Quat_1.Quat.Identity)
    }
}(exports.BigJumpUnit = BigJumpUnit)
.Lz = Vector_1.Vector.Create(), BigJumpUnit.Tz = Vector_1.Vector.Create(), BigJumpUnit.az = Quat_1.Quat.Create(),
    BigJumpUnit.KJ = Quat_1.Quat.Create();
//# sourceMappingURL=BigJumpUnit.js.map
