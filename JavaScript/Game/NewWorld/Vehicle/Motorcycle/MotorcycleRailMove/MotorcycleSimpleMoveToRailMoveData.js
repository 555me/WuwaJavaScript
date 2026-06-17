"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleSimpleMoveToRailMoveData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Quat_1 = require("../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    MotorcycleRailMoveConfigs_1 = require("./MotorcycleRailMoveConfigs"),
    MotorcycleRailMoveDataBase_1 = require("./MotorcycleRailMoveDataBase"),
    MotorcycleRailMoveDefine_1 = require("./MotorcycleRailMoveDefine"),
    MotorcycleRailMoveUtils_1 = require("./MotorcycleRailMoveUtils");
class MotorcycleSimpleMoveToRailMoveData extends MotorcycleRailMoveDataBase_1.MotorcycleRailMoveDataBase {
    constructor(t, i) {
        super("SimpleMoveToRail", t, i), this.MoveConfig = new MotorcycleRailMoveConfigs_1
            .MotorcycleRailMoveConfig, this.TargetSpline = void 0, this.MoveUpdater = void 0, this.MoveGetter =
            void 0, this._ae = Vector_1.Vector.Create(), this.Due = Vector_1.Vector.Create(), this.Anr =
            Vector_1.Vector.Create(), this.lwm = Quat_1.Quat.Create(), this._wm = Quat_1.Quat.Create(), this
            .Ql = 0, this.Cce = 0, this.I1e = Vector_1.Vector.Create(), this.cce = Rotator_1.Rotator.Create(),
            this.NCg = new MotorcycleRailMoveDefine_1.RailMoveContext, this.dHo = Vector_1.Vector.Create(), this
            .j1g = Rotator_1.Rotator.Create(), this.Yxg = Transform_1.Transform.Create(), this.UEf = !1, this
            .I8f = 0
    }
    get zRf() {
        return this.MoveConfig.DirectlyEnterRailConfig
    }
    get QRf() {
        return this.MoveConfig.DirectlyEnterRailConfig.LinearMoveConfig
    }
    get ojo() {
        return this.MoveConfig.DirectlyEnterRailConfig.CommonConfig
    }
    get T8f() {
        return this.MoveConfig.BasicRailMoveConfig
    }
    OnEnter(i) {
        if (!this.TargetSpline) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39,
            "[MotorcycleSimpleMoveToRailMoveData] OnEnter Failed: Spline is undefined", ["SplineId",
                this.RelatedRail?.GetRailSplineId()
            ]), !1;
        var o = this.j1g;
        if (!this.MoveGetter?.(this._ae, o)) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove",
            39, "[MotorcycleSimpleMoveToRailMoveData] OnEnter Failed: 拿不到位置旋转", ["SplineId", this
                .RelatedRail?.GetRailSplineId()
            ]), !1;
        if (o.Quaternion(this.lwm), this.NCg.SourceLoc.FromUeVector(this._ae), this.lwm.Rotator(this.NCg
                .SourceRot), this.NCg.RailSpline = this.TargetSpline, !i?.GetVelocity(this.NCg.SourceVel) && !
            this.MoveGetter(void 0, void 0, this.NCg.SourceVel)) return Log_1.Log.CheckError() && Log_1.Log
            .Error("MotorRailMove", 39, "[MotorcycleSimpleMoveToRailMoveData] OnEnter Failed: 拿不到速度", [
                "SplineId", this.RelatedRail?.GetRailSplineId()
            ]), !1;
        this.NCg.SourceVel.IsNearlyZero(1) && this.NCg.SourceVel.Reset();
        let t = !0;
        o = [MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckVehicleNotReverseMove,
            MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
            .RailMoveCheckerCheckAngleBetweenVehicleUpAndRailUp, MotorcycleRailMoveUtils_1
            .MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleForwardAndRailTangent,
            MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
            .RailMoveCheckerCheckAngleBetweenVehicleVelocityAndRailTangent, MotorcycleRailMoveUtils_1
            .MotorcycleRailMoveUtils.RailMoveCheckerCheckRailLenLeft, MotorcycleRailMoveUtils_1
            .MotorcycleRailMoveUtils.RailMoveCheckerCheckRelativeLocation
        ];
        if (this.NCg.IsForward = !0, (t = (t = MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                    .CalcRailMoveTargetNotAdvanceBySpeed(this.NCg, this.zRf.LinearMoveConfig.MinSpeed, this.zRf
                        .LinearMoveConfig.MaxSpeed)) && MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                .ExecCheckList(this.NCg, this.zRf.EnterRailCondition, o, !0, this.constructor.name)) || (this
                .NCg.IsForward = !1, t = (t = MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                    .CalcRailMoveTargetNotAdvanceBySpeed(this.NCg, this.zRf.LinearMoveConfig.MinSpeed, this.zRf
                        .LinearMoveConfig.MaxSpeed)) && MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                .ExecCheckList(this.NCg, this.zRf.EnterRailCondition, o, !0, this.constructor.name)), !t)
        return Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39,
                "[MotorcycleSimpleMoveToRailMoveData] OnEnter Failed: 计算终点并检查失败", ["SplineId", this
                    .RelatedRail?.GetRailSplineId()
                ]), !1;
        this.Due.FromUeVector(this.NCg.RailMoveTarget.TargetLoc), this.NCg.RailMoveTarget.TargetRot.Quaternion(
            this._wm);
        {
            i = this.dHo, o = (this.Due.Subtraction(this._ae, i), i.Size());
            i.Normalize();
            let t = this.NCg.SourceVel.DotProduct(i);
            (MathUtils_1.MathUtils.IsNearlyZero(t) || t < 0) && (t = this.T8f.DefaultMoveSpeed), t = MathUtils_1
                .MathUtils.Clamp(t, this.QRf.MinSpeed, this.QRf.MaxSpeed), i.Multiply(t, this.Anr), this.Ql =
                o / t
        }
        var e, s, h = this.OwnerEntity.GetComponent(221);
        for ([e, s] of this.zRf.CommonConfig.ModifyVehicleTagsOnEnter) s ? h?.AddTag(e) : h?.RemoveTag(e);
        return !0
    }
    OnExit() {
        var t, i, o = this.OwnerEntity.GetComponent(221);
        for ([t, i] of this.zRf.CommonConfig.ModifyVehicleTagsOnExit) i ? o?.AddTag(t) : o?.RemoveTag(t)
    }
    OnTick(t) {
        this.TickUpdateMove(t), this.b8f(t), this.Jxg(), this.FRm()
    }
    GetVelocity(t) {
        return t.DeepCopy(this.Anr), !0
    }
    TickUpdateMove(t) {
        t = Math.min(this.Ql - this.Cce, t, this.T8f.MaxDeltaTimeForMoveUpdate);
        this.Cce += t, this.Anr.Multiply(this.Cce, this.I1e), this.I1e.AdditionEqual(this._ae), Quat_1.Quat
            .Slerp(this.lwm, this._wm, this.Cce / this.Ql, MathUtils_1.MathUtils.CommonTempQuat), MathUtils_1
            .MathUtils.CommonTempQuat.Rotator(this.cce)
    }
    Jxg() {
        var t, i;
        this.ojo.EnableBlockingCheck && this.UEf ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove",
            39, "[MotorcycleSimpleMoveToRailMoveData] 检测到阻挡，不应用位移更新", ["BlockingTime", this.I8f], [
                "CurrentLocation", this.I1e
            ]) : (t = this.dHo, i = this.GetVelocity(t), this.MoveUpdater?.(this.I1e, this.cce, i ? t :
            void 0, this.ojo.EnableBlockingCheck))
    }
    FRm() {
        this.ojo.EnableBlockingCheck && this.UEf && this.I8f > this.ojo.MaxBlockingTimeOut ? (this
            .IsFinishMove = !0, this.IsFinishMoveOnFailure = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                "MotorRailMove", 39, "[MotorcycleSimpleMoveToRailMoveData] Finish move on blocking", [
                    "BlockingTime", this.I8f
                ])) : this.IsFinishMove = this.Cce >= this.Ql
    }
    b8f(t) {
        var i, o;
        this.ojo.EnableBlockingCheck && !this.IsFinishMove && (i = this.OwnerEntity.GetComponent(251), o = this
            .OwnerEntity.GetComponent(253), i && o && o.VehicleMovement) && (i = this.UEf, this.Yxg.Set(this
                .I1e, this.cce.Quaternion(), Vector_1.Vector.OneVectorProxy), this.UEf = !o.VehicleMovement
            .IsValidTransform(this.Yxg.ToUeTransform(), void 0), this.UEf ? (o = i ? Math.min(t, this.T8f
                    .MaxDeltaTimeForMoveUpdate) : 0, this.I8f += o, Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("MotorRailMove", 39, "[MotorcycleSimpleMoveToRailMoveData] Blocked", ["BlockingTime",
                    this.I8f
                ])) : this.I8f = 0)
    }
}
exports.MotorcycleSimpleMoveToRailMoveData = MotorcycleSimpleMoveToRailMoveData;
//# sourceMappingURL=MotorcycleSimpleMoveToRailMoveData.js.map
