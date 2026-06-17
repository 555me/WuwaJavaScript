"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleJumpAlongRailMoveData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MotorcycleRailMoveConfigs_1 = require("./MotorcycleRailMoveConfigs"),
    MotorcycleRailMoveDataBase_1 = require("./MotorcycleRailMoveDataBase"),
    MotorcycleRailMoveDefine_1 = require("./MotorcycleRailMoveDefine"),
    MotorcycleRailMoveUtils_1 = require("./MotorcycleRailMoveUtils");
class MotorcycleJumpAlongRailMoveData extends MotorcycleRailMoveDataBase_1.MotorcycleRailMoveDataBase {
    constructor(t, i) {
        super("JumpAlongRail", t, i), this.MoveConfig = new MotorcycleRailMoveConfigs_1
            .MotorcycleRailMoveConfig, this.TargetSpline = void 0, this.TargetIsForward = !0, this.GravityDir =
            Vector_1.Vector.Create(), this.MoveUpdater = void 0, this.MoveGetter = void 0, this._ae = Vector_1
            .Vector.Create(), this.uae = Vector_1.Vector.Create(), this.NRm = Rotator_1.Rotator.Create(), this
            .VRm = Rotator_1.Rotator.Create(), this.jRm = Vector_1.Vector.Create(), this.HRm = Vector_1.Vector
            .Create(), this.I1e = Vector_1.Vector.Create(), this.cce = Rotator_1.Rotator.Create(), this.$Rm = 0,
            this.NCg = new MotorcycleRailMoveDefine_1.RailMoveContext, this.dHo = Vector_1.Vector.Create(), this
            .Tz = Vector_1.Vector.Create(), this.fHo = Vector_1.Vector.Create(), this.pHo = Vector_1.Vector
            .Create(), this.Yxg = Transform_1.Transform.Create(), this.UEf = !1, this.I8f = 0
    }
    get XRf() {
        return this.MoveConfig.JumpAlongRailConfig.ParabolaMoveConfig
    }
    get ojo() {
        return this.MoveConfig.JumpAlongRailConfig.CommonConfig
    }
    get T8f() {
        return this.MoveConfig.BasicRailMoveConfig
    }
    OnTick(t) {
        this.TickUpdateMove(t), this.b8f(t), this.Jxg(), this.FRm()
    }
    OnEnter(t) {
        if (!this.TargetSpline) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39,
            "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: Spline is undefined", ["SplineId", this
                .RelatedRail?.GetRailSplineId()
            ]), !1;
        if (this.XRf.Duration <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39,
            "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: Duration有误", ["SplineId", this
                .RelatedRail?.GetRailSplineId()
            ], ["Duration", this.XRf.Duration]), !1;
        if (!this.MoveGetter?.(this._ae, this.NRm)) return Log_1.Log.CheckError() && Log_1.Log.Error(
            "MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: 拿不到位置旋转", [
                "SplineId", this.RelatedRail?.GetRailSplineId()
            ]), !1;
        if (this.I1e.FromUeVector(this._ae), this.cce.FromUeRotator(this.NRm), this.NCg.SourceLoc.FromUeVector(
                this._ae), this.NCg.SourceRot.FromUeRotator(this.NRm), this.NCg.RailSpline = this.TargetSpline,
            !t?.GetVelocity(this.NCg.SourceVel) && !this.MoveGetter(void 0, void 0, this.NCg.SourceVel))
        return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39,
                "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: 拿不到速度", ["SplineId", this.RelatedRail
                    ?.GetRailSplineId()
                ]), !1;
        if (this.NCg.SourceVel.IsNearlyZero(1) && this.NCg.SourceVel.Reset(), this.NCg.IsForward = this
            .TargetIsForward, !MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
            .CalcRailMoveTargetAdvanceBySpeed(this.NCg, this.XRf.Duration, this.XRf.MinSpeedAlongRail, this.XRf
                .MaxSpeedAlongRail)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39,
            "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: 计算终点失败", ["SplineId", this.RelatedRail
                ?.GetRailSplineId()
            ]), !1;
        t = [MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckVehicleNotReverseMove,
            MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckRailLenLeft
        ];
        if (!MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.ExecCheckList(this.NCg, void 0, t, !0, this
                .constructor.name)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39,
            "[MotorcycleJumpAlongRailMoveData] OnEnter Failed: 检查不通过", ["SplineId", this.RelatedRail
                ?.GetRailSplineId()
            ]), !1;
        this.uae.FromUeVector(this.NCg.RailMoveTarget.TargetLoc), this.VRm.FromUeRotator(this.NCg.RailMoveTarget
            .TargetRot);
        var i, o, t = this.dHo,
            s = this.Tz,
            e = this.fHo,
            h = this.pHo,
            r = (this.uae.Subtraction(this._ae, t), Vector_1.Vector.DotProduct(t, this.GravityDir)),
            a = (this.GravityDir.Multiply(r, s), t.Subtraction(s, e), e.Division(this.XRf.Duration, this.jRm),
                this.GravityDir.Multiply(this.XRf.GravityAccelerationAbs, h), s.Addition(h.MultiplyEqual(-.5 *
                    this.XRf.Duration * this.XRf.Duration), this.HRm), this.HRm.DivisionEqual(this.XRf
                .Duration), this.OwnerEntity.GetComponent(221));
        for ([i, o] of this.ojo.ModifyVehicleTagsOnEnter) o ? a?.AddTag(i) : a?.RemoveTag(i);
        return !0
    }
    OnExit() {
        var t, i, o = this.OwnerEntity.GetComponent(221);
        for ([t, i] of this.ojo.ModifyVehicleTagsOnExit) i ? o?.AddTag(t) : o?.RemoveTag(t)
    }
    GetVelocity(t) {
        return this.HRm.Addition(this.jRm, t), !0
    }
    TickUpdateMove(t) {
        var t = Math.min(this.XRf.Duration - this.$Rm, t, this.T8f.MaxDeltaTimeForMoveUpdate),
            i = (this.$Rm += t, this.dHo),
            o = this.Tz,
            s = this.fHo,
            o = (this.jRm.Addition(this.HRm, o), o.Multiply(t, s), this.GravityDir.Multiply(.5 * this.XRf
                    .GravityAccelerationAbs * t * t, i), s.AdditionEqual(i), this.I1e.AdditionEqual(s), this
                .dHo);
        this.GravityDir.Multiply(this.XRf.GravityAccelerationAbs * t, o), this.HRm.AdditionEqual(o), Rotator_1
            .Rotator.Lerp(this.NRm, this.VRm, this.$Rm / this.XRf.Duration, this.cce)
    }
    Jxg() {
        var t, i;
        this.ojo.EnableBlockingCheck && this.UEf ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove",
            39, "[MotorcycleJumpAlongRailMoveData] 检测到阻挡，不应用位移更新", ["BlockingTime", this.I8f], [
                "CurrentLocation", this.I1e
            ]) : (t = this.dHo, i = this.GetVelocity(t), this.MoveUpdater?.(this.I1e, this.cce, i ? t :
            void 0, this.ojo.EnableBlockingCheck))
    }
    FRm() {
        this.ojo.EnableBlockingCheck && this.UEf && this.I8f > this.ojo.MaxBlockingTimeOut ? (this
            .IsFinishMove = !0, this.IsFinishMoveOnFailure = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                "MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] Finish move on blocking", [
                    "BlockingTime", this.I8f
                ], ["CurrentLocation", this.I1e])) : this.IsFinishMove = this.$Rm >= this.XRf.Duration
    }
    b8f(t) {
        var i, o;
        this.ojo.EnableBlockingCheck && !this.IsFinishMove && (i = this.OwnerEntity.GetComponent(251), o = this
            .OwnerEntity.GetComponent(253), i && o && o.VehicleMovement) && (i = this.UEf, this.Yxg.Set(this
                .I1e, this.cce.Quaternion(), Vector_1.Vector.OneVectorProxy), this.UEf = !o.VehicleMovement
            .IsValidTransform(this.Yxg.ToUeTransform(), void 0), this.UEf ? (o = i ? Math.min(t, this.T8f
                    .MaxDeltaTimeForMoveUpdate) : 0, this.I8f += o, Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("MotorRailMove", 39, "[MotorcycleJumpAlongRailMoveData] Blocked", ["BlockingTime",
                    this.I8f
                ], ["CurrentLocation", this.I1e])) : this.I8f = 0)
    }
}
exports.MotorcycleJumpAlongRailMoveData = MotorcycleJumpAlongRailMoveData;
//# sourceMappingURL=MotorcycleJumpAlongRailMoveData.js.map
