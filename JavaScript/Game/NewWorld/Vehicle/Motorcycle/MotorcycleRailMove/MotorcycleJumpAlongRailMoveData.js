"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleJumpAlongRailMoveData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    MotorcycleRailMoveConfigs_1 = require("./MotorcycleRailMoveConfigs"),
    MotorcycleRailMoveDataBase_1 = require("./MotorcycleRailMoveDataBase"),
    MotorcycleRailMoveDefine_1 = require("./MotorcycleRailMoveDefine"),
    MotorcycleRailMoveUtils_1 = require("./MotorcycleRailMoveUtils");
class MotorcycleJumpAlongRailMoveData extends MotorcycleRailMoveDataBase_1.MotorcycleRailMoveDataBase {
    constructor(t, i) {
        super("JumpAlongRail", t, i), this.MoveConfig = new MotorcycleRailMoveConfigs_1.MotorcycleRailMoveConfig, this.TargetSpline = void 0, this.TargetIsForward = !0, this.GravityDir = Vector_1.Vector.Create(), this.MoveUpdater = void 0, this.MoveGetter = void 0, this._ae = Vector_1.Vector.Create(), this.uae = Vector_1.Vector.Create(), this.NRm = Rotator_1.Rotator.Create(), this.VRm = Rotator_1.Rotator.Create(), this.jRm = Vector_1.Vector.Create(), this.HRm = Vector_1.Vector.Create(), this.I1e = Vector_1.Vector.Create(), this.cce = Rotator_1.Rotator.Create(), this.$Rm = 0, this.FCg = new MotorcycleRailMoveDefine_1.RailMoveContext, this.dHo = Vector_1.Vector.Create(), this.Tz = Vector_1.Vector.Create(), this.fHo = Vector_1.Vector.Create(), this.pHo = Vector_1.Vector.Create(), this.sBg = Transform_1.Transform.Create(), this.vEf = !1, this.EVf = 0
    }
    get KRf() {
        return this.MoveConfig.JumpAlongRailConfig.ParabolaMoveConfig
    }
    get ojo() {
        return this.MoveConfig.JumpAlongRailConfig.CommonConfig
    }
    get IVf() {
        return this.MoveConfig.BasicRailMoveConfig
    }
    OnTick(t) {
        this.TickUpdateMove(t), this.TVf(t), this.aBg(), this.FRm()
    }
    OnEnter(t) {
        if (!this.TargetSpline) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: Spline is undefined", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        if (this.KRf.Duration <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: Duration有误", ["SplineId", this.RelatedRail?.GetRailSplineId()], ["Duration", this.KRf.Duration]), !1;
        if (!this.MoveGetter?.(this._ae, this.NRm)) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: 拿不到位置旋转", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        if (this.I1e.FromUeVector(this._ae), this.cce.FromUeRotator(this.NRm), this.FCg.SourceLoc.FromUeVector(this._ae), this.FCg.SourceRot.FromUeRotator(this.NRm), this.FCg.RailSpline = this.TargetSpline, !t?.GetVelocity(this.FCg.SourceVel) && !this.MoveGetter(void 0, void 0, this.FCg.SourceVel)) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: 拿不到速度", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        if (this.FCg.SourceVel.IsNearlyZero(1) && this.FCg.SourceVel.Reset(), this.FCg.IsForward = this.TargetIsForward, !MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.CalcRailMoveTargetAdvanceBySpeed(this.FCg, this.KRf.Duration, this.KRf.MinSpeedAlongRail, this.KRf.MaxSpeedAlongRail)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: 计算终点失败", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        t = [MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckVehicleNotReverseMove, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckRailLenLeft];
        if (!MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.ExecCheckList(this.FCg, void 0, t, !0, this.constructor.name)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: 检查不通过", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        this.uae.FromUeVector(this.FCg.RailMoveTarget.TargetLoc), this.VRm.FromUeRotator(this.FCg.RailMoveTarget.TargetRot);
        var i, o, t = this.dHo,
            s = this.Tz,
            e = this.fHo,
            h = this.pHo,
            r = (this.uae.Subtraction(this._ae, t), Vector_1.Vector.DotProduct(t, this.GravityDir)),
            a = (this.GravityDir.Multiply(r, s), t.Subtraction(s, e), e.Division(this.KRf.Duration, this.jRm), this.GravityDir.Multiply(this.KRf.GravityAccelerationAbs, h), s.Addition(h.MultiplyEqual(-.5 * this.KRf.Duration * this.KRf.Duration), this.HRm), this.HRm.DivisionEqual(this.KRf.Duration), this.OwnerEntity.GetComponent(217));
        for ([i, o] of this.ojo.ModifyVehicleTagsOnEnter) o ? a?.AddTag(i) : a?.RemoveTag(i);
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
        this.ojo.EnableBlockingCheck && this.vEf ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] 检测到阻挡，不应用位移更新", ["BlockingTime", this.EVf], ["CurrentLocation", this.I1e]) : (t = this.dHo, i = this.GetVelocity(t), this.MoveUpdater?.(this.I1e, this.cce, i ? t : void 0, this.ojo.EnableBlockingCheck))
    }
    FRm() {
        this.ojo.EnableBlockingCheck && this.vEf && this.EVf > this.ojo.MaxBlockingTimeOut ? (this.IsFinishMove = !0, this.IsFinishMoveOnFailure = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] Finish move on blocking", ["BlockingTime", this.EVf], ["CurrentLocation", this.I1e])) : this.IsFinishMove = this.$Rm >= this.KRf.Duration
    }
    TVf(t) {
        var i, o;
        this.ojo.EnableBlockingCheck && !this.IsFinishMove && (i = this.OwnerEntity.GetComponent(247), o = this.OwnerEntity.GetComponent(249), i && o && o.VehicleMovement) && (i = this.vEf, this.sBg.Set(this.I1e, this.cce.Quaternion(), Vector_1.Vector.OneVectorProxy), this.vEf = !o.VehicleMovement.IsValidTransform(this.sBg.ToUeTransform(), void 0), this.vEf ? (o = i ? Math.min(t, this.IVf.MaxDeltaTimeForMoveUpdate) : 0, this.EVf += o, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] Blocked", ["BlockingTime", this.EVf], ["CurrentLocation", this.I1e])) : this.EVf = 0)
    }
}
exports.MotorcycleJumpAlongRailMoveData = MotorcycleJumpAlongRailMoveData;
//# sourceMappingURL=MotorcycleJumpAlongRailMoveData.js.map