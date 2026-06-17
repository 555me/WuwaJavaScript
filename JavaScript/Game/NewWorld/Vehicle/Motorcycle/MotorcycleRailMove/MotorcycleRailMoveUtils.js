"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleRailMoveUtils = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    MathCommon_1 = require("../../../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    MotorcycleRailMoveDefine_1 = require("./MotorcycleRailMoveDefine");
class MotorcycleRailMoveUtils {
    static ExecCheckList(e, o, r = [], i = !1, a) {
        for (let t = 0; t < r.length; t++)
            if (!(0, r[t])(e, o)) return i && Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorRailMove", 39,
                "[MotorcycleRailMoveUtils] ExecCheckList not pass", ["Source", a], ["CheckerIndex", t]), !1;
        return i && Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorRailMove", 39,
            "[MotorcycleRailMoveUtils] ExecCheckList pass", ["Source", a]), !0
    }
    static CalcRailMoveTargetNotAdvanceBySpeed(t, e, o) {
        var r = t.RailSpline;
        if (!r) return !1;
        var i = t.IsForward,
            a = t.RailMoveTarget,
            l = t.SourceLoc,
            t = t.SourceVel,
            l = (a.TargetSpline = r, a.IsForward = i, a.TargetSplineInputKey = r.FindInputKeyClosestToWorldLocation(
                    l), a.TargetSplineDist = r.GetDistanceAlongSplineAtSplineInputKey(a.TargetSplineInputKey), r
                .GetDirectionAtSplineInputKey(a.TargetSplineInputKey, 1, a.TargetSplineDir), r
                .GetRotationAtSplineInputKey(a.TargetSplineInputKey, 1, a.TargetSplineRot), r
                .GetLocationAtSplineInputKey(a.TargetSplineInputKey, 1, a.TargetLoc), this.dHo),
            r = this.Tz;
        i ? r.DeepCopy(a.TargetSplineDir) : a.TargetSplineDir.UnaryNegation(r);
        i = 0 < (i = t.DotProduct(r)) ? i : 0;
        return i = MathUtils_1.MathUtils.Clamp(i, e, o), a.TargetSplineDir.Multiply(i, a.TargetVel), !r.IsZero() &&
            (MathUtils_1.MathUtils.LookRotationForwardFirst(r, a.TargetSplineRot.Quaternion()
                .GetUpVector(l), a.TargetRot), !0)
    }
    static CalcRailMoveTargetAdvanceBySpeed(t, e, o, r) {
        var i = t.RailSpline;
        if (!i) return !1;
        var a = t.IsForward,
            l = t.RailMoveTarget,
            M = t.SourceLoc,
            t = t.SourceVel,
            s = (l.TargetSpline = i, l.IsForward = a, i.GetSplineLength()),
            c = i.FindInputKeyClosestToWorldLocation(M),
            _ = MathUtils_1.MathUtils.Clamp(i.GetDistanceAlongSplineAtSplineInputKey(c), 0, s),
            h = this.dHo,
            v = this.Tz,
            U = this.fHo,
            n = this.pHo,
            R = this.vHo,
            c = (i.GetDirectionAtSplineInputKey(c, 1, h), i.GetLocationAtSplineInputKey(c, 1, v), a ? n.DeepCopy(
                h) : h.UnaryNegation(n), Vector_1.Vector.PointPlaneDist(M, v, n)),
            h = 0 < (h = t.DotProduct(n)) ? h : 0;
        h = MathUtils_1.MathUtils.Clamp(h, o, r);
        let u = 0;
        return u = 0 === h ? 0 : c < 0 ? h * Math.max(0, e - -c / h) : h * e, l.TargetSplineDist = a ? MathUtils_1
            .MathUtils.Clamp(_ + u, 0, s) : MathUtils_1.MathUtils.Clamp(_ - u, 0, s), l.TargetSplineInputKey = i
            .GetInputKeyAtDistanceAlongSpline(l.TargetSplineDist), i.GetRotationAtSplineInputKey(l
                .TargetSplineInputKey, 1, l.TargetSplineRot), i.GetDirectionAtSplineInputKey(l.TargetSplineInputKey,
                1, l.TargetSplineDir), i.GetLocationAtSplineInputKey(l.TargetSplineInputKey, 1, l.TargetLoc), a ? R
            .DeepCopy(l.TargetSplineDir) : l.TargetSplineDir.UnaryNegation(R), !R.IsZero() && (MathUtils_1.MathUtils
                .LookRotationForwardFirst(R, l.TargetSplineRot.Quaternion()
                    .GetUpVector(U), l.TargetRot), R.Multiply(h, l.TargetVel), !0)
    }
    static GetDistanceFromTargetToRail(t, e) {
        return e(MathUtils_1.MathUtils.CommonTempVector) ? (e = t.D_FindInputKeyClosestToWorldLocation(MathUtils_1
                .MathUtils.CommonTempVector.ToUeVector()), t = t.D_GetLocationAtSplineInputKey(e, 1),
            MathUtils_1.MathUtils.VectorDistance(t, MathUtils_1.MathUtils.CommonTempVector)) : -1
    }
    static GetRailRelativeSideOfTarget(t, e) {
        var o = this.dHo,
            r = this.Tz,
            i = this.j1g;
        if (e(o, i)) return e = t.D_FindInputKeyClosestToWorldLocation(o.ToUeVector()), r.FromUeVector(t
                .D_GetLocationAtSplineInputKey(e, 1)), r.SubtractionEqual(o), i.Quaternion(MathUtils_1.MathUtils
                .CommonTempQuat)
            .UnRotateVector(r, r), MathUtils_1.MathUtils.IsNearlyZero(r.Y) ? 1 : r.Y < 0 ? 0 : 2
    }
    static UpdateRailMoveConfig(t, e, o) {
        var r = MotorcycleRailMoveDefine_1.DEFAULT_MOTOR_RAIL_MOVE_CONFIG_NAME,
            r = (t !== r && this.UpdateRailMoveConfig(r, e, o), o(t));
        r ? e.UpdateFromUeData(r) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39,
            "[MotorcycleRailMoveUtils] UpdateRailMoveConfig失败，找不到对应行的数据", ["targetRowName", t])
    }
}
exports.MotorcycleRailMoveUtils = MotorcycleRailMoveUtils, (_a = MotorcycleRailMoveUtils)
    .dHo = Vector_1.Vector.Create(), MotorcycleRailMoveUtils.Tz = Vector_1.Vector.Create(), MotorcycleRailMoveUtils
    .fHo = Vector_1.Vector.Create(), MotorcycleRailMoveUtils.pHo = Vector_1.Vector.Create(), MotorcycleRailMoveUtils
    .vHo = Vector_1.Vector.Create(), MotorcycleRailMoveUtils.j1g = Rotator_1.Rotator.Create(), MotorcycleRailMoveUtils
    .RailMoveCheckerCheckRelativeLocation = (t, e) => {
        if (!e) return !1;
        var o = t.RailMoveTarget,
            t = t.SourceLoc,
            r = o.IsForward;
        if (!o.TargetSpline) return !1;
        if (r && MathUtils_1.MathUtils.IsNearlyZero(o.TargetSplineDist) || !r && MathUtils_1.MathUtils.IsNearlyZero(o
                .TargetSpline.GetSplineLength() - o.TargetSplineDist)) return !0;
        r = _a.dHo;
        t.Subtraction(o.TargetLoc, r), o.TargetRot.Quaternion()
            .UnRotateVector(r, r);
        let i = 0;
        return MathUtils_1.MathUtils.IsNearlyZero(r.Z) ? i = MathUtils_1.MathUtils.IsNearlyZero(r.Y) ? 0 : 90 : (i =
                Math.atan(Math.abs(r.Y) / r.Z) * MathCommon_1.MathCommon.RadToDeg) < 0 && (i += 180), i <= e
            .MaxAngleBetweenTargetUpAndDirPlaneProjectionOfTargetToCurrent
    }, MotorcycleRailMoveUtils.RailMoveCheckerCheckVehicleNotReverseMove = t => {
        var e = _a.dHo;
        return t.SourceRot.Quaternion()
            .GetForwardVector(e), !(t.SourceVel.DotProduct(e) < 0)
    }, MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleUpAndRailUp = (t, e) => {
        var o, r;
        return !(!e || (o = _a.dHo, r = _a.dHo, t.RailMoveTarget.TargetSplineRot.Quaternion()
            .GetUpVector(r), t.SourceRot.Quaternion()
            .GetUpVector(o), MathUtils_1.MathUtils.GetAngleByVectorDot(r, o) > e.MaxAngleBetweenUpAndRailUp))
    }, MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleForwardAndRailTangent = (t, e) => {
        if (!e) return !1;
        var o = _a.dHo,
            r = _a.Tz;
        if (t.RailMoveTarget.IsForward ? r.DeepCopy(t.RailMoveTarget.TargetSplineDir) : t.RailMoveTarget.TargetSplineDir
            .UnaryNegation(r), r.IsZero()) return !1;
        t.SourceRot.Quaternion()
            .GetForwardVector(o);
        t = MathUtils_1.MathUtils.GetAngleByVectorDot(r, o);
        return !(Math.abs(t) > e.MaxAngleBetweenForwardAndRailTangent)
    }, MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleVelocityAndRailTangent = (t, e) => {
        if (!e) return !1;
        var o = _a.dHo;
        if (t.RailMoveTarget.IsForward ? o.DeepCopy(t.RailMoveTarget.TargetSplineDir) : t.RailMoveTarget.TargetSplineDir
            .UnaryNegation(o), o.IsZero()) return !1;
        if (!t.SourceVel.IsNearlyZero()) {
            o = MathUtils_1.MathUtils.GetAngleByVectorDot(o, t.SourceVel);
            if (Math.abs(o) > e.MaxAngleBetweenVelocityAndRailTangent) return !1
        }
        return !0
    }, MotorcycleRailMoveUtils.RailMoveCheckerCheckRailLenLeft = (t, e) => {
        var t = t.RailMoveTarget,
            o = t.IsForward;
        return !!t.TargetSpline && (o ? t.TargetSpline.GetSplineLength() - t.TargetSplineDist > (e
            ?.MinRailLenLeftAfterEnterRail ?? 0) : t.TargetSplineDist > (e?.MinRailLenLeftAfterEnterRail ?? 0))
    };
//# sourceMappingURL=MotorcycleRailMoveUtils.js.map
