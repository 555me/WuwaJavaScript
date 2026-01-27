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
        super("JumpFromRail", t, i), this.MoveConfig = new MotorcycleRailMoveConfigs_1.MotorcycleRailMoveConfig, this.Spline = void 0, this.SplinePointOptions = [], this.GravityDir = Vector_1.Vector.Create(), this.JumpSideDir = 1, this.MoveUpdater = void 0, this.MoveGetter = void 0, this._ae = Vector_1.Vector.Create(), this.uae = Vector_1.Vector.Create(), this.PRm = Rotator_1.Rotator.Create(), this.ARm = Rotator_1.Rotator.Create(), this.DRm = Vector_1.Vector.Create(), this.URm = Vector_1.Vector.Create(), this.I1e = Vector_1.Vector.Create(), this.cce = Rotator_1.Rotator.Create(), this.xRm = 0, this.dHo = Vector_1.Vector.Create(), this.Tz = Vector_1.Vector.Create(), this.fHo = Vector_1.Vector.Create(), this.pHo = Vector_1.Vector.Create(), this.vHo = Vector_1.Vector.Create(), this.Ktg = Transform_1.Transform.Create(), this.ayf = !1, this.fqf = 0
    }
    get rTf() {
        return this.MoveConfig.JumpOffRailConfig
    }
    get oTf() {
        return this.MoveConfig.JumpOffRailConfig.ParabolaMoveConfig
    }
    get ojo() {
        return this.MoveConfig.JumpOffRailConfig.CommonConfig
    }
    get gqf() {
        return this.MoveConfig.BasicRailMoveConfig
    }
    OnTick(t) {
        this.TickUpdateMove(t), this.Cqf(t), this.Xtg(), this.LRm()
    }
    OnEnter(i) {
        if (!this.Spline) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] OnEnter Failed: Spline is undefined", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        if (this.oTf.Duration <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] OnEnter Failed: Duration有误", ["SplineId", this.RelatedRail?.GetRailSplineId()], ["Duration", this.oTf.Duration]), !1;
        if (!this.MoveGetter?.(this._ae, this.PRm)) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] OnEnter Failed: 拿不到位置旋转", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        this.I1e.FromUeVector(this._ae), this.cce.FromUeRotator(this.PRm);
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
            0 === this.JumpSideDir ? t = -1 : 2 === this.JumpSideDir && (t = 1), h.Set(0, this.rTf.SideOffsetAbs * t, 0), this.PRm.Quaternion().RotateVector(h, h), this._ae.Addition(h, this.uae), o.Multiply(this.oTf.Duration, h), this.uae.Addition(h, this.uae), this.PRm.Quaternion().GetForwardVector(e), this.GravityDir.UnaryNegation(r), MathUtils_1.MathUtils.LookRotationForwardFirst(e, r, this.ARm)
        }
        var t, a, i = this.dHo,
            s = this.Tz,
            o = this.fHo,
            h = this.pHo,
            e = (this.uae.Subtraction(this._ae, i), Vector_1.Vector.DotProduct(i, this.GravityDir)),
            l = (this.GravityDir.Multiply(e, s), i.Subtraction(s, o), o.Division(this.oTf.Duration, this.DRm), this.GravityDir.Multiply(this.oTf.GravityAccelerationAbs, h), s.Addition(h.MultiplyEqual(-.5 * this.oTf.Duration * this.oTf.Duration), this.URm), this.URm.DivisionEqual(this.oTf.Duration), this.OwnerEntity.GetComponent(215));
        for ([t, a] of this.ojo.ModifyVehicleTagsOnEnter) a ? l?.AddTag(t) : l?.RemoveTag(t);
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
        this.ojo.EnableBlockingCheck && this.ayf ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] 检测到阻挡，不应用位移更新", ["BlockingTime", this.fqf], ["CurrentLocation", this.I1e]) : (t = this.dHo, i = this.GetVelocity(t), this.MoveUpdater?.(this.I1e, this.cce, i ? t : void 0, this.ojo.EnableBlockingCheck))
    }
    LRm() {
        this.ojo.EnableBlockingCheck && this.ayf && this.fqf > this.ojo.MaxBlockingTimeOut ? (this.IsFinishMove = !0, this.IsFinishMoveOnFailure = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] Finish move on blocking", ["BlockingTime", this.fqf], ["CurrentLocation", this.I1e])) : this.IsFinishMove = this.xRm >= this.oTf.Duration
    }
    Cqf(t) {
        var i, o;
        this.ojo.EnableBlockingCheck && !this.IsFinishMove && (i = this.OwnerEntity.GetComponent(247), o = this.OwnerEntity.GetComponent(249), i && o && o.VehicleMovement) && (i = this.ayf, this.Ktg.Set(this.I1e, this.cce.Quaternion(), Vector_1.Vector.OneVectorProxy), this.ayf = !o.VehicleMovement.IsValidTransform(this.Ktg.ToUeTransform(), void 0), this.ayf ? (o = i ? Math.min(t, this.gqf.MaxDeltaTimeForMoveUpdate) : 0, this.fqf += o, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleJumpFromRailMoveData] Blocked", ["BlockingTime", this.fqf], ["CurrentLocation", this.I1e])) : this.fqf = 0)
    }
}
exports.MotorcycleJumpFromRailMoveData = MotorcycleJumpFromRailMoveData;
//# sourceMappingURL=MotorcycleJumpFromRailMoveData.js.map