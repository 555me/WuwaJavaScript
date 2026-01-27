"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleSimpleMoveToRailMoveData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Quat_1 = require("../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    MotorcycleRailMoveConfigs_1 = require("./MotorcycleRailMoveConfigs"),
    MotorcycleRailMoveDataBase_1 = require("./MotorcycleRailMoveDataBase"),
    MotorcycleRailMoveDefine_1 = require("./MotorcycleRailMoveDefine"),
    MotorcycleRailMoveUtils_1 = require("./MotorcycleRailMoveUtils");
class MotorcycleSimpleMoveToRailMoveData extends MotorcycleRailMoveDataBase_1.MotorcycleRailMoveDataBase {
    constructor(t, i) {
        super("SimpleMoveToRail", t, i), this.MoveConfig = new MotorcycleRailMoveConfigs_1.MotorcycleRailMoveConfig, this.TargetSpline = void 0, this.MoveUpdater = void 0, this.MoveGetter = void 0, this._ae = Vector_1.Vector.Create(), this.Due = Vector_1.Vector.Create(), this.Anr = Vector_1.Vector.Create(), this.JRm = Quat_1.Quat.Create(), this.ZRm = Quat_1.Quat.Create(), this.Ql = 0, this.Cce = 0, this.I1e = Vector_1.Vector.Create(), this.cce = Rotator_1.Rotator.Create(), this.AJf = new MotorcycleRailMoveDefine_1.RailMoveContext, this.dHo = Vector_1.Vector.Create(), this.KKf = Rotator_1.Rotator.Create(), this.Ktg = Transform_1.Transform.Create(), this.ayf = !1, this.fqf = 0
    }
    get sTf() {
        return this.MoveConfig.DirectlyEnterRailConfig
    }
    get iTf() {
        return this.MoveConfig.DirectlyEnterRailConfig.LinearMoveConfig
    }
    get ojo() {
        return this.MoveConfig.DirectlyEnterRailConfig.CommonConfig
    }
    get gqf() {
        return this.MoveConfig.BasicRailMoveConfig
    }
    OnEnter(i) {
        if (!this.TargetSpline) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleSimpleMoveToRailMoveData] OnEnter Failed: Spline is undefined", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        var o = this.KKf;
        if (!this.MoveGetter?.(this._ae, o)) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleSimpleMoveToRailMoveData] OnEnter Failed: 拿不到位置旋转", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        if (o.Quaternion(this.JRm), this.AJf.SourceLoc.FromUeVector(this._ae), this.JRm.Rotator(this.AJf.SourceRot), this.AJf.RailSpline = this.TargetSpline, !i?.GetVelocity(this.AJf.SourceVel) && !this.MoveGetter(void 0, void 0, this.AJf.SourceVel)) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleSimpleMoveToRailMoveData] OnEnter Failed: 拿不到速度", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        this.AJf.SourceVel.IsNearlyZero(1) && this.AJf.SourceVel.Reset();
        let t = !0;
        o = [MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckVehicleNotReverseMove, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleUpAndRailUp, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleForwardAndRailTangent, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleVelocityAndRailTangent, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckRailLenLeft, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckRelativeLocation];
        if (this.AJf.IsForward = !0, (t = (t = MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.CalcRailMoveTargetNotAdvanceBySpeed(this.AJf, this.sTf.LinearMoveConfig.MinSpeed, this.sTf.LinearMoveConfig.MaxSpeed)) && MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.ExecCheckList(this.AJf, this.sTf.EnterRailCondition, o, !0, this.constructor.name)) || (this.AJf.IsForward = !1, t = (t = MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.CalcRailMoveTargetNotAdvanceBySpeed(this.AJf, this.sTf.LinearMoveConfig.MinSpeed, this.sTf.LinearMoveConfig.MaxSpeed)) && MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.ExecCheckList(this.AJf, this.sTf.EnterRailCondition, o, !0, this.constructor.name)), !t) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleSimpleMoveToRailMoveData] OnEnter Failed: 计算终点并检查失败", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        this.Due.FromUeVector(this.AJf.RailMoveTarget.TargetLoc), this.AJf.RailMoveTarget.TargetRot.Quaternion(this.ZRm);
        {
            i = this.dHo, o = (this.Due.Subtraction(this._ae, i), i.Size());
            i.Normalize();
            let t = this.AJf.SourceVel.DotProduct(i);
            (MathUtils_1.MathUtils.IsNearlyZero(t) || t < 0) && (t = this.gqf.DefaultMoveSpeed), t = MathUtils_1.MathUtils.Clamp(t, this.iTf.MinSpeed, this.iTf.MaxSpeed), i.Multiply(t, this.Anr), this.Ql = o / t
        }
        var e, s, h = this.OwnerEntity.GetComponent(215);
        for ([e, s] of this.sTf.CommonConfig.ModifyVehicleTagsOnEnter) s ? h?.AddTag(e) : h?.RemoveTag(e);
        return !0
    }
    OnExit() {
        var t, i, o = this.OwnerEntity.GetComponent(215);
        for ([t, i] of this.sTf.CommonConfig.ModifyVehicleTagsOnExit) i ? o?.AddTag(t) : o?.RemoveTag(t)
    }
    OnTick(t) {
        this.TickUpdateMove(t), this.Cqf(t), this.Xtg(), this.LRm()
    }
    GetVelocity(t) {
        return t.DeepCopy(this.Anr), !0
    }
    TickUpdateMove(t) {
        t = Math.min(this.Ql - this.Cce, t, this.gqf.MaxDeltaTimeForMoveUpdate);
        this.Cce += t, this.Anr.Multiply(this.Cce, this.I1e), this.I1e.AdditionEqual(this._ae), Quat_1.Quat.Slerp(this.JRm, this.ZRm, this.Cce / this.Ql, MathUtils_1.MathUtils.CommonTempQuat), MathUtils_1.MathUtils.CommonTempQuat.Rotator(this.cce)
    }
    Xtg() {
        var t, i;
        this.ojo.EnableBlockingCheck && this.ayf ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleSimpleMoveToRailMoveData] 检测到阻挡，不应用位移更新", ["BlockingTime", this.fqf], ["CurrentLocation", this.I1e]) : (t = this.dHo, i = this.GetVelocity(t), this.MoveUpdater?.(this.I1e, this.cce, i ? t : void 0, this.ojo.EnableBlockingCheck))
    }
    LRm() {
        this.ojo.EnableBlockingCheck && this.ayf && this.fqf > this.ojo.MaxBlockingTimeOut ? (this.IsFinishMove = !0, this.IsFinishMoveOnFailure = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleSimpleMoveToRailMoveData] Finish move on blocking", ["BlockingTime", this.fqf])) : this.IsFinishMove = this.Cce >= this.Ql
    }
    Cqf(t) {
        var i, o;
        this.ojo.EnableBlockingCheck && !this.IsFinishMove && (i = this.OwnerEntity.GetComponent(247), o = this.OwnerEntity.GetComponent(249), i && o && o.VehicleMovement) && (i = this.ayf, this.Ktg.Set(this.I1e, this.cce.Quaternion(), Vector_1.Vector.OneVectorProxy), this.ayf = !o.VehicleMovement.IsValidTransform(this.Ktg.ToUeTransform(), void 0), this.ayf ? (o = i ? Math.min(t, this.gqf.MaxDeltaTimeForMoveUpdate) : 0, this.fqf += o, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleSimpleMoveToRailMoveData] Blocked", ["BlockingTime", this.fqf])) : this.fqf = 0)
    }
}
exports.MotorcycleSimpleMoveToRailMoveData = MotorcycleSimpleMoveToRailMoveData;
//# sourceMappingURL=MotorcycleSimpleMoveToRailMoveData.js.map