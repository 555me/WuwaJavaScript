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
        super("JumpAlongRail", t, i), this.MoveConfig = new MotorcycleRailMoveConfigs_1.MotorcycleRailMoveConfig, this.TargetSpline = void 0, this.TargetIsForward = !0, this.GravityDir = Vector_1.Vector.Create(), this.MoveUpdater = void 0, this.MoveGetter = void 0, this._ae = Vector_1.Vector.Create(), this.uae = Vector_1.Vector.Create(), this.PRm = Rotator_1.Rotator.Create(), this.ARm = Rotator_1.Rotator.Create(), this.DRm = Vector_1.Vector.Create(), this.URm = Vector_1.Vector.Create(), this.I1e = Vector_1.Vector.Create(), this.cce = Rotator_1.Rotator.Create(), this.xRm = 0, this.AJf = new MotorcycleRailMoveDefine_1.RailMoveContext, this.dHo = Vector_1.Vector.Create(), this.Tz = Vector_1.Vector.Create(), this.fHo = Vector_1.Vector.Create(), this.pHo = Vector_1.Vector.Create(), this.Ktg = Transform_1.Transform.Create(), this.ayf = !1, this.fqf = 0
    }
    get oTf() {
        return this.MoveConfig.JumpAlongRailConfig.ParabolaMoveConfig
    }
    get ojo() {
        return this.MoveConfig.JumpAlongRailConfig.CommonConfig
    }
    get gqf() {
        return this.MoveConfig.BasicRailMoveConfig
    }
    OnTick(t) {
        this.TickUpdateMove(t), this.Cqf(t), this.Xtg(), this.LRm()
    }
    OnEnter(t) {
        if (!this.TargetSpline) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: Spline is undefined", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        if (this.oTf.Duration <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: Duration有误", ["SplineId", this.RelatedRail?.GetRailSplineId()], ["Duration", this.oTf.Duration]), !1;
        if (!this.MoveGetter?.(this._ae, this.PRm)) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: 拿不到位置旋转", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        if (this.I1e.FromUeVector(this._ae), this.cce.FromUeRotator(this.PRm), this.AJf.SourceLoc.FromUeVector(this._ae), this.AJf.SourceRot.FromUeRotator(this.PRm), this.AJf.RailSpline = this.TargetSpline, !t?.GetVelocity(this.AJf.SourceVel) && !this.MoveGetter(void 0, void 0, this.AJf.SourceVel)) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: 拿不到速度", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        if (this.AJf.SourceVel.IsNearlyZero(1) && this.AJf.SourceVel.Reset(), this.AJf.IsForward = this.TargetIsForward, !MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.CalcRailMoveTargetAdvanceBySpeed(this.AJf, this.oTf.Duration, this.oTf.MinSpeedAlongRail, this.oTf.MaxSpeedAlongRail)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: 计算终点失败", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        t = [MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckVehicleNotReverseMove, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckRailLenLeft];
        if (!MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.ExecCheckList(this.AJf, void 0, t, !0, this.constructor.name)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: 检查不通过", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        this.uae.FromUeVector(this.AJf.RailMoveTarget.TargetLoc), this.ARm.FromUeRotator(this.AJf.RailMoveTarget.TargetRot);
        var i, o, t = this.dHo,
            s = this.Tz,
            e = this.fHo,
            h = this.pHo,
            r = (this.uae.Subtraction(this._ae, t), Vector_1.Vector.DotProduct(t, this.GravityDir)),
            a = (this.GravityDir.Multiply(r, s), t.Subtraction(s, e), e.Division(this.oTf.Duration, this.DRm), this.GravityDir.Multiply(this.oTf.GravityAccelerationAbs, h), s.Addition(h.MultiplyEqual(-.5 * this.oTf.Duration * this.oTf.Duration), this.URm), this.URm.DivisionEqual(this.oTf.Duration), this.OwnerEntity.GetComponent(215));
        for ([i, o] of this.ojo.ModifyVehicleTagsOnEnter) o ? a?.AddTag(i) : a?.RemoveTag(i);
        return !0
    }
    OnExit() {
        var t, i, o = this.OwnerEntity.GetComponent(215);
        for ([t, i] of this.ojo.ModifyVehicleTagsOnExit) i ? o?.AddTag(t) : o?.RemoveTag(t)
    }
    GetVelocity(t) {
        return this.URm.Addition(this.DRm, t), !0
    }
    TickUpdateMove(t) {
        var t = Math.min(this.oTf.Duration - this.xRm, t, this.gqf.MaxDeltaTimeForMoveUpdate),
            i = (this.xRm += t, this.dHo),
            o = this.Tz,
            s = this.fHo,
            o = (this.DRm.Addition(this.URm, o), o.Multiply(t, s), this.GravityDir.Multiply(.5 * this.oTf.GravityAccelerationAbs * t * t, i), s.AdditionEqual(i), this.I1e.AdditionEqual(s), this.dHo);
        this.GravityDir.Multiply(this.oTf.GravityAccelerationAbs * t, o), this.URm.AdditionEqual(o), Rotator_1.Rotator.Lerp(this.PRm, this.ARm, this.xRm / this.oTf.Duration, this.cce)
    }
    Xtg() {
        var t, i;
        this.ojo.EnableBlockingCheck && this.ayf ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] 检测到阻挡，不应用位移更新", ["BlockingTime", this.fqf], ["CurrentLocation", this.I1e]) : (t = this.dHo, i = this.GetVelocity(t), this.MoveUpdater?.(this.I1e, this.cce, i ? t : void 0, this.ojo.EnableBlockingCheck))
    }
    LRm() {
        this.ojo.EnableBlockingCheck && this.ayf && this.fqf > this.ojo.MaxBlockingTimeOut ? (this.IsFinishMove = !0, this.IsFinishMoveOnFailure = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] Finish move on blocking", ["BlockingTime", this.fqf], ["CurrentLocation", this.I1e])) : this.IsFinishMove = this.xRm >= this.oTf.Duration
    }
    Cqf(t) {
        var i, o;
        this.ojo.EnableBlockingCheck && !this.IsFinishMove && (i = this.OwnerEntity.GetComponent(247), o = this.OwnerEntity.GetComponent(249), i && o && o.VehicleMovement) && (i = this.ayf, this.Ktg.Set(this.I1e, this.cce.Quaternion(), Vector_1.Vector.OneVectorProxy), this.ayf = !o.VehicleMovement.IsValidTransform(this.Ktg.ToUeTransform(), void 0), this.ayf ? (o = i ? Math.min(t, this.gqf.MaxDeltaTimeForMoveUpdate) : 0, this.fqf += o, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] Blocked", ["BlockingTime", this.fqf], ["CurrentLocation", this.I1e])) : this.fqf = 0)
    }
}
exports.MotorcycleJumpAlongRailMoveData = MotorcycleJumpAlongRailMoveData;
//# sourceMappingURL=MotorcycleJumpAlongRailMoveData.js.map