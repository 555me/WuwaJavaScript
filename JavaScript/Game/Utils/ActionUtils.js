"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActionUtils = exports.CatapultToTargetResult = void 0;
const Quat_1 = require("../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    GravityUtils_1 = require("./GravityUtils");
class CatapultToTargetResult {
    constructor() {
        this.Time1 = 0, this.StartPoint = Vector_1.Vector.Create(), this.MiddlePoint = Vector_1.Vector.Create(),
            this.EndPoint = Vector_1.Vector.Create(), this.GravityMagnitude = 0, this.EndRotator = Rotator_1.Rotator
            .Create(), this.GravityDirect = Vector_1.Vector.Create()
    }
}
exports.CatapultToTargetResult = CatapultToTargetResult;
class ActionUtils {
    static CalcCatapultToTargetConfigByGravity(t, i, s, o, l, c, U, a) {
        i.Subtraction(t, ActionUtils.Lz), ActionUtils.Lz.Normalize(), c.UnaryNegation(ActionUtils.Tz), Math.abs(
                ActionUtils.Lz.DotProduct(ActionUtils.Tz)) < 1 - MathUtils_1.MathUtils.KindaSmallNumber ||
            ActionUtils.Lz.DeepCopy(U), MathUtils_1.MathUtils.LookRotationUpFirst(ActionUtils.Lz, ActionUtils.Tz,
                ActionUtils.az), ActionUtils.az.Rotator(a.EndRotator), ActionUtils.az.RotateVector(s, ActionUtils
                .Lz), a.EndPoint.Set(i.X + ActionUtils.Lz.X, i.Y + ActionUtils.Lz.Y, i.Z + ActionUtils.Lz.Z);
        U = GravityUtils_1.GravityUtils.GetZnInGravity(c, t), s = GravityUtils_1.GravityUtils.GetZnInGravity(c, a
            .EndPoint), i = Math.max(U, s) + o, o = Math.sqrt(2 * Math.max(0, i - U) / l), U = Math.sqrt(2 *
            Math.max(0, i - s) / l);
        a.MiddlePoint.DeepCopy(a.EndPoint), a.MiddlePoint.SubtractionEqual(t), GravityUtils_1.GravityUtils
            .ConvertToPlanarVectorForDirect(c, a.MiddlePoint), a.MiddlePoint.MultiplyEqual(o / (o + U)), a
            .MiddlePoint.AdditionEqual(t), GravityUtils_1.GravityUtils.SetZnInGravity(c, a.MiddlePoint, i), a
            .Time1 = o, a.StartPoint.DeepCopy(t), a.GravityMagnitude = l, a.GravityDirect.DeepCopy(c)
    }
    static CalcCatapultToTargetConfigByTime(t, i, s, o, l, c, U) {
        i.Subtraction(t, ActionUtils.Lz), ActionUtils.Lz.Normalize(), l.UnaryNegation(ActionUtils.Tz), Math.abs(
                ActionUtils.Lz.DotProduct(ActionUtils.Tz)) < 1 - MathUtils_1.MathUtils.KindaSmallNumber ||
            ActionUtils.Lz.DeepCopy(c), MathUtils_1.MathUtils.LookRotationUpFirst(ActionUtils.Lz, ActionUtils.Tz,
                ActionUtils.az), ActionUtils.az.Rotator(U.EndRotator), ActionUtils.az.RotateVector(s, ActionUtils
                .Lz), U.EndPoint.Set(i.X + ActionUtils.Lz.X, i.Y + ActionUtils.Lz.Y, i.Z + ActionUtils.Lz.Z), U
            .MiddlePoint.DeepCopy(U.EndPoint), U.Time1 = o, U.StartPoint.DeepCopy(t), U.GravityMagnitude = 0, U
            .GravityDirect.DeepCopy(l)
    }
}(exports.ActionUtils = ActionUtils)
.Lz = Vector_1.Vector.Create(), ActionUtils.Tz = Vector_1.Vector.Create(), ActionUtils.az = Quat_1.Quat.Create();
//# sourceMappingURL=ActionUtils.js.map
