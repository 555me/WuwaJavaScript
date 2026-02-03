"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleJumpFromRailMoveData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    MotorcycleRailMoveConfigs_1 = require("./MotorcycleRailMoveConfigs"),
    MotorcycleRailMoveDataBase_1 = require("./MotorcycleRailMoveDataBase");
class MotorcycleJumpFromRailMoveData extends MotorcycleRailMoveDataBase_1.MotorcycleRailMoveDataBase {
    constructor(t, i) {
        super("JumpFromRail", t, i), this.MoveConfig = new MotorcycleRailMoveConfigs_1.MotorcycleRailMoveConfig, this.Spline = void 0, this.SplinePointOptions = [], this.GravityDir = Vector_1.Vector.Create(), this.JumpSideDir = 1, this.MoveUpdater = void 0, this.MoveGetter = void 0, this._ae = Vector_1.Vector.Create(), this.uae = Vector_1.Vector.Create(), this.NRm = Rotator_1.Rotator.Create(), this.VRm = Rotator_1.Rotator.Create(), this.jRm = Vector_1.Vector.Create(), this.HRm = Vector_1.Vector.Create(), this.I1e = Vector_1.Vector.Create(), this.cce = Rotator_1.Rotator.Create(), this.$Rm = 0, this.dHo = Vector_1.Vector.Create(), this.Tz = Vector_1.Vector.Create(), this.fHo = Vector_1.Vector.Create(), this.pHo = Vector_1.Vector.Create(), this.vHo = Vector_1.Vector.Create(), this.sBg = Transform_1.Transform.Create(), this.vEf = !1, this.EVf = 0
    }
    get QRf() {
        return this.MoveConfig.JumpOffRailConfig
    }
    get KRf() {
        return this.MoveConfig.JumpOffRailConfig.ParabolaMoveConfig
    }
    get ojo() {
        return this.MoveConfig.JumpOffRailConfig.CommonConfig
    }
    get IVf() {
        return this.MoveConfig.BasicRailMoveConfig
    }
    OnTick(t) {
        this.TickUpdateMove(t), this.TVf(t), this.aBg(), this.FRm()
    }
    OnEnter(i) {
        if (!this.Spline) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] OnEnter Failed: Spline is undefined", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        if (this.KRf.Duration <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] OnEnter Failed: Duration有误", ["SplineId", this.RelatedRail?.GetRailSplineId()], ["Duration", this.KRf.Duration]), !1;
        if (!this.MoveGetter?.(this._ae, this.NRm)) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] OnEnter Failed: 拿不到位置旋转", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        this.I1e.FromUeVector(this._ae), this.cce.FromUeRotator(this.NRm);
        {
            var o = this.dHo,
                s = this.Tz,
                h = this.fHo,
                e = this.pHo,
                r = this.vHo;
            if (!i?.GetVelocity(o) && !this.MoveGetter?.(void 0, void 0, o)) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] OnEnter Failed: 拿不到速度", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
            if (o.IsNearlyZero(1) && o.Reset(), this.cce.Quaternion().GetForwardVector(s), s.IsNearlyZero()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] OnEnter Failed: 朝向出错", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
            if (!o.IsNearlyZero() && MathUtils_1.MathUtils.DotProduct(o, s) < 0) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] OnEnter Failed: 朝向和运动方向相反", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
            let t = 0;
            0 === this.JumpSideDir ? t = -1 : 2 === this.JumpSideDir && (t = 1), h.Set(0, this.QRf.SideOffsetAbs * t, 0), this.NRm.Quaternion().RotateVector(h, h), this._ae.Addition(h, this.uae), o.Multiply(this.KRf.Duration, h), this.uae.Addition(h, this.uae), this.NRm.Quaternion().GetForwardVector(e), this.GravityDir.UnaryNegation(r), MathUtils_1.MathUtils.LookRotationForwardFirst(e, r, this.VRm)
        }
        var t, a, i = this.dHo,
            s = this.Tz,
            o = this.fHo,
            h = this.pHo,
            e = (this.uae.Subtraction(this._ae, i), Vector_1.Vector.DotProduct(i, this.GravityDir)),
            l = (this.GravityDir.Multiply(e, s), i.Subtraction(s, o), o.Division(this.KRf.Duration, this.jRm), this.GravityDir.Multiply(this.KRf.GravityAccelerationAbs, h), s.Addition(h.MultiplyEqual(-.5 * this.KRf.Duration * this.KRf.Duration), this.HRm), this.HRm.DivisionEqual(this.KRf.Duration), this.OwnerEntity.GetComponent(217));
        for ([t, a] of this.ojo.ModifyVehicleTagsOnEnter) a ? l?.AddTag(t) : l?.RemoveTag(t);
        return !0
    }
    OnExit() {
        var t, i, o = this.OwnerEntity.GetComponent(217);
        for ([t, i] of this.ojo.ModifyVehicleTagsOnExit) i ? o?.AddTag(t) : o?.RemoveTag(t)
    }
    GetVelocity(t) {
        return this.HRm.Addition(this.jRm, t), !0
    }
    TickUpdateMove(t) {
        var t = Math.min(this.KRf.Duration - this.$Rm, t, this.IVf.MaxDeltaTimeForMoveUpdate),
            i = (this.$Rm += t, this.dHo),
            o = this.Tz,
            s = this.fHo,
            o = (this.jRm.Addition(this.HRm, o), o.Multiply(t, s), this.GravityDir.Multiply(.5 * this.KRf.GravityAccelerationAbs * t * t, i), s.AdditionEqual(i), this.I1e.AdditionEqual(s), this.dHo);
        this.GravityDir.Multiply(this.KRf.GravityAccelerationAbs * t, o), this.HRm.AdditionEqual(o), Rotator_1.Rotator.Lerp(this.NRm, this.VRm, this.$Rm / this.KRf.Duration, this.cce)
    }
    aBg() {
        var t, i;
        this.ojo.EnableBlockingCheck && this.vEf ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] 检测到阻挡，不应用位移更新", ["BlockingTime", this.EVf], ["CurrentLocation", this.I1e]) : (t = this.dHo, i = this.GetVelocity(t), this.MoveUpdater?.(this.I1e, this.cce, i ? t : void 0, this.ojo.EnableBlockingCheck))
    }
    FRm() {
        this.ojo.EnableBlockingCheck && this.vEf && this.EVf > this.ojo.MaxBlockingTimeOut ? (this.IsFinishMove = !0, this.IsFinishMoveOnFailure = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] Finish move on blocking", ["BlockingTime", this.EVf], ["CurrentLocation", this.I1e])) : this.IsFinishMove = this.$Rm >= this.KRf.Duration
    }
    TVf(t) {
        var i, o;
        this.ojo.EnableBlockingCheck && !this.IsFinishMove && (i = this.OwnerEntity.GetComponent(247), o = this.OwnerEntity.GetComponent(249), i && o && o.VehicleMovement) && (i = this.vEf, this.sBg.Set(this.I1e, this.cce.Quaternion(), Vector_1.Vector.OneVectorProxy), this.vEf = !o.VehicleMovement.IsValidTransform(this.sBg.ToUeTransform(), void 0), this.vEf ? (o = i ? Math.min(t, this.IVf.MaxDeltaTimeForMoveUpdate) : 0, this.EVf += o, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] Blocked", ["BlockingTime", this.EVf], ["CurrentLocation", this.I1e])) : this.EVf = 0)
    }
}
exports.MotorcycleJumpFromRailMoveData = MotorcycleJumpFromRailMoveData;
//# sourceMappingURL=MotorcycleJumpFromRailMoveData.js.map