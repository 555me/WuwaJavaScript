"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleAccelerateAlongRailMoveData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    MotorcycleRailMoveConfigs_1 = require("./MotorcycleRailMoveConfigs"),
    MotorcycleRailMoveDataBase_1 = require("./MotorcycleRailMoveDataBase");
class MotorcycleAccelerateAlongRailMoveData extends MotorcycleRailMoveDataBase_1.MotorcycleRailMoveDataBase {
    constructor(t, i) {
        super("AccelerateAlongRail", t, i), this.MoveConfig = new MotorcycleRailMoveConfigs_1.MotorcycleRailMoveConfig, this.Spline = void 0, this.SplinePointOptions = [], this.MoveUpdater = void 0, this.MoveGetter = void 0, this.lLo = 0, this.Txa = 0, this.qsn = 0, this.ORm = 0, this.GRm = !0, this.I1e = Vector_1.Vector.Create(), this.cce = Rotator_1.Rotator.Create(), this.dHo = Vector_1.Vector.Create(), this.Tz = Vector_1.Vector.Create(), this.fHo = Vector_1.Vector.Create(), this.pHo = Vector_1.Vector.Create(), this.vHo = Vector_1.Vector.Create(), this.sBg = Transform_1.Transform.Create(), this.vEf = !1, this.EVf = 0, this.fag = -1
    }
    get WRf() {
        return this.MoveConfig.AccelerateAlongRailConfig.LinearMoveConfig
    }
    get ojo() {
        return this.MoveConfig.AccelerateAlongRailConfig.CommonConfig
    }
    get IVf() {
        return this.MoveConfig.BasicRailMoveConfig
    }
    OnTick(t) {
        this.TickUpdateMove(t), this.TVf(t), this.aBg(), this.FRm()
    }
    OnEnter(t) {
        if (!this.Spline) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleAccelerateAlongRailMoveData] OnEnter Failed: Spline is undefined", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        if (!this.MoveGetter?.(this.I1e, this.cce)) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleAccelerateAlongRailMoveData] OnEnter Failed: 拿不到位置旋转", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        var i = this.Spline.FindInputKeyClosestToWorldLocation(this.I1e),
            i = (this.ORm = MathUtils_1.MathUtils.Clamp(this.Spline.GetDistanceAlongSplineAtSplineInputKey(i), 0, this.Spline.GetSplineLength()), this.Spline.GetLocationAtSplineInputKey(i, 1, this.I1e), this.dHo),
            s = this.Tz,
            h = this.fHo,
            e = this.pHo,
            o = this.vHo;
        if (!t?.GetVelocity(i) && !this.MoveGetter(void 0, void 0, i)) return Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleAccelerateAlongRailMoveData] OnEnter Failed: 拿不到速度", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        if (i.IsNearlyZero(1) && i.Reset(), this.cce.Quaternion().GetForwardVector(s), s.IsNearlyZero()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleAccelerateAlongRailMoveData] OnEnter Failed: 朝向出错", ["SplineId", this.RelatedRail?.GetRailSplineId()]), !1;
        t = MathUtils_1.MathUtils.DotProduct(i, s), !i.IsNearlyZero() && t < 0 && (s.Multiply(t, h), i.SubtractionEqual(h), i.IsNearlyZero(1)) && i.Reset(), this.Spline.GetDirectionAtDistanceAlongSpline(this.ORm, 1, e), t = Vector_1.Vector.DotProduct(e, s);
        if (MathUtils_1.MathUtils.IsNearlyZero(t)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleAccelerateAlongRailMoveData] OnEnter Failed: 朝向和样条方向点乘为0", ["SplineId", this.RelatedRail?.GetRailSplineId()], ["SplineDir", e], ["CurrentRotForward", s]), !1;
        this.GRm = 0 < t, this.GRm || e.UnaryNegation(e);
        var r, a, h = Vector_1.Vector.DotProduct(e, i),
            l = (this.lLo = MathUtils_1.MathUtils.Clamp(Math.abs(h), this.WRf.MinSpeed, this.WRf.MaxSpeed), this.Spline.GetQuaternionAtDistanceAlongSpline(this.ORm, 1, MathUtils_1.MathUtils.CommonTempQuat), MathUtils_1.MathUtils.CommonTempQuat.GetUpVector(o), MathUtils_1.MathUtils.LookRotationForwardFirst(e, o, this.cce), this.OwnerEntity.GetComponent(217));
        for ([r, a] of this.ojo.ModifyVehicleTagsOnEnter) a ? l?.AddTag(r) : l?.RemoveTag(r);
        return !0
    }
    OnExit() {
        var t, i, s = this.OwnerEntity.GetComponent(217);
        for ([t, i] of this.ojo.ModifyVehicleTagsOnExit) i ? s?.AddTag(t) : s?.RemoveTag(t); - 1 !== this.fag && this.gag(this.fag)
    }
    GetVelocity(t) {
        return this.Spline ? (t.Reset(), this.Spline.GetDirectionAtDistanceAlongSpline(this.ORm, 1, t), t.MultiplyEqual(MathUtils_1.MathUtils.Clamp(Math.abs(this.lLo), this.WRf.MinSpeed, this.WRf.MaxSpeed)), this.GRm || t.MultiplyEqual(-1), !0) : super.GetVelocity(t)
    }
    TickUpdateMove(e) {
        if (this.Spline) {
            var o = this.GetCurrentSegmentPointOption(),
                o = (this.Txa = Math.abs(o?.MaxSpeed ?? this.IVf.DefaultMoveSpeed), this.qsn = Math.abs(o?.AbsAcceleration ?? 0), MathUtils_1.MathUtils.IsNearlyZero(this.lLo) && MathUtils_1.MathUtils.IsNearlyZero(this.qsn) && (this.lLo = this.IVf.DefaultMoveSpeed), Math.min(e, this.IVf.MaxDeltaTimeForMoveUpdate)),
                e = MathUtils_1.MathUtils.Clamp(Math.abs(this.lLo), this.WRf.MinSpeed, this.WRf.MaxSpeed),
                r = MathUtils_1.MathUtils.Clamp(Math.abs(this.Txa), this.WRf.MinSpeed, this.WRf.MaxSpeed),
                a = Math.abs(this.qsn) * (0 < r - e ? 1 : -1),
                l = Math.abs(r - e),
                n = this.GRm ? Math.abs(this.Spline.GetSplineLength() - this.ORm) : Math.abs(0 - this.ORm);
            let t = a * o,
                i = o,
                s = (0 != a && Math.abs(t) > l && (t = l, i = t / a), e * i + .5 * a * i * i);
            s > n && (s = n, i = 0 == a ? (t = 0, s / e) : (t = Math.sqrt(2 * a * s + e * e) - e) / a);
            l = o - i;
            let h = (e + t) * l;
            s + h > n && (h = n - s, t), this.GRm ? (this.lLo = MathUtils_1.MathUtils.Clamp(e + t, 0, r), this.ORm = MathUtils_1.MathUtils.Clamp(this.ORm + (s + h), 0, this.Spline.GetSplineLength())) : (this.lLo = MathUtils_1.MathUtils.Clamp(e + t, 0, r), this.ORm = MathUtils_1.MathUtils.Clamp(this.ORm - (s + h), 0, this.Spline.GetSplineLength())), this.Spline.GetLocationAtDistanceAlongSpline(this.ORm, 1, this.I1e);
            a = this.dHo, o = this.Tz;
            this.Spline.GetDirectionAtDistanceAlongSpline(this.ORm, 1, a), this.GRm || a.UnaryNegation(a), this.Spline.GetQuaternionAtDistanceAlongSpline(this.ORm, 1, MathUtils_1.MathUtils.CommonTempQuat), MathUtils_1.MathUtils.CommonTempQuat.GetUpVector(o), MathUtils_1.MathUtils.LookRotationForwardFirst(a, o, this.cce), this.Cag()
        }
    }
    aBg() {
        var t, i;
        this.ojo.EnableBlockingCheck && this.vEf ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleAccelerateAlongRailMoveData] 检测到阻挡，不应用位移更新", ["BlockingTime", this.EVf], ["CurrentLocation", this.I1e]) : (t = this.dHo, i = this.GetVelocity(t), this.MoveUpdater?.(this.I1e, this.cce, i ? t : void 0, this.ojo.EnableBlockingCheck))
    }
    FRm() {
        this.ojo.EnableBlockingCheck && this.vEf && this.EVf > this.ojo.MaxBlockingTimeOut ? (this.IsFinishMove = !0, this.IsFinishMoveOnFailure = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleAccelerateAlongRailMoveData] Finish move on blocking", ["BlockingTime", this.EVf], ["CurrentLocation", this.I1e])) : this.Spline && (this.GRm ? this.IsFinishMove = this.ORm >= this.Spline.GetSplineLength() : this.IsFinishMove = this.ORm <= 0)
    }
    TVf(t) {
        var i, s;
        this.ojo.EnableBlockingCheck && !this.IsFinishMove && (i = this.OwnerEntity.GetComponent(247), s = this.OwnerEntity.GetComponent(249), i && s && s.VehicleMovement) && (i = this.vEf, this.sBg.Set(this.I1e, this.cce.Quaternion(), Vector_1.Vector.OneVectorProxy), this.vEf = !s.VehicleMovement.IsValidTransform(this.sBg.ToUeTransform(), void 0), this.vEf ? (s = i ? Math.min(t, this.IVf.MaxDeltaTimeForMoveUpdate) : 0, this.EVf += s, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleAccelerateAlongRailMoveData] Blocked", ["BlockingTime", this.EVf], ["CurrentLocation", this.I1e])) : this.EVf = 0)
    }
    Cag() {
        var t = this.IsFinishMove ? this.GetCurrentSegmentPointIndex() : -1;
        if (void 0 !== t && this.fag !== t)
            if (-1 === t) this.gag(this.fag), this.fag = t;
            else if (-1 === this.fag) this.fag = t, this.pag(this.fag);
        else if (this.GRm)
            for (; this.fag < t;) this.gag(this.fag), this.fag++, this.pag(this.fag);
        else
            for (; this.fag > t;) this.gag(this.fag), this.fag--, this.pag(this.fag)
    }
    pag(t) {
        -1 !== t && (t = this.SplinePointOptions[t]) && t.SubCameraTag && this.OwnerEntity.GetComponent(217)?.AddTag(t.SubCameraTag)
    }
    gag(t) {
        -1 !== t && (t = this.SplinePointOptions[t]) && t.SubCameraTag && this.OwnerEntity.GetComponent(217)?.RemoveTag(t.SubCameraTag)
    }
    GetCurrentSegmentPointOption() {
        var t;
        if (this.Spline) return t = this.Spline.GetInputKeyAtDistanceAlongSpline(this.ORm), t = this.Spline.GetNearestPositionIndexAtInputKey(t), this.SplinePointOptions[t]
    }
    GetCurrentSegmentPointIndex() {
        var t;
        if (this.Spline) return t = this.Spline.GetInputKeyAtDistanceAlongSpline(this.ORm), this.Spline.GetNearestPositionIndexAtInputKey(t)
    }
    GetIsMoveAlongSplineForward() {
        return this.GRm
    }
}
exports.MotorcycleAccelerateAlongRailMoveData = MotorcycleAccelerateAlongRailMoveData;
//# sourceMappingURL=MotorcycleAccelerateAlongRailMoveData.js.map