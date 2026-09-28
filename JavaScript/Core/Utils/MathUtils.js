"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MathUtils = exports.FastUeFloatRange = exports.INT_BIT = exports.intBit = exports.PI_DEG_DOUBLE = exports.PI_DEG = void 0;
const UE = require("ue");
Long = require("../../Core/Define/Net/long");
Stack_1 = require("../Container/Stack");
MathCommon_1 = require("./Math/MathCommon");
Quat_1 = require("./Math/Quat");
Rotator_1 = require("./Math/Rotator");
Transform_1 = require("./Math/Transform");
Vector_1 = require("./Math/Vector");
Vector2D_1 = require("./Math/Vector2D");
MAX_INVALID_NUMBER = (exports.PI_DEG = 180; exports.PI_DEG_DOUBLE = 2 * exports.PI_DEG; exports.intBit = 32n; exports.INT_BIT = 32, 999999999);
class FastUeFloatRange
{
    constructor(t)
    {
        this.LowerBoundValue = 0;
        this.UpperBoundValue = 0;
        this.LowerBoundValue = t.LowerBound.Value;
        this.UpperBoundValue = t.UpperBound.Value;
        this.LowerBoundType = t.LowerBound.Type;
        this.UpperBoundType = t.UpperBound.Type
    }
}
exports.FastUeFloatRange = FastUeFloatRange;
class MathUtils
{
    static IsNearlyEqual(t, i; a = this.SmallNumber)
    {
        return Math.abs(t - i) <= a
    }
    static IsNearlyZero(t; i = this.SmallNumber)
    {
        return Math.abs(t) <= i
    }
    static IsAngleNearEqual(t, i; a = MathCommon_1.MathCommon.KindaSmallNumber)
    {
        return Math.abs(MathUtils.WrapAngle(t - i)) <= a
    }
    static Clamp(t, i, a)
    {
        return MathCommon_1.MathCommon.Clamp(t, i, a)
    }
    static GetRangePct(t, i, a)
    {
        var r = i - t;
        return this.IsNearlyZero(r) ? i <= a ? 1 : 0 : (a - t) / r
    }
    static RangeClamp(t, i, a, r, s)
    {
        i = this.Clamp(this.GetRangePct(i, a, t), 0, 1);
        return this.Lerp(r, s, i)
    }
    static Lerp(t, i, a)
    {
        return t * (1 - a) + i * a
    }
    static InverseLerp(t, i, a)
    {
        return Math.max(0, Math.min(1, (t - i) / (a - i)))
    }
    static LerpCubic(t, i, a, r, s)
    {
        var e = s * s;
        h = e * s;
        return (2 * h - 3 * e + 1) * t + (h - 2 * e + s) * i + (h - e) * r + (-2 * h + 3 * e) * a
    }
    static LerpSin(t, i, a)
    {
        a = Math.sin(a * Math.PI / 2);
        return t * (1 - a) + i * a
    }
    static LerpVectorOld(t, i, a; r = void 0)
    {
        a = this.Clamp(a, 0, 1);
        return r ? (r.X = this.Lerp(t.X, i.X, a); r.Y = this.Lerp(t.Y, i.Y, a); r.Z = this.Lerp(t.Z, i.Z, a), r) : new UE.Vector(this.Lerp(t.X, i.X, a); this.Lerp(t.Y, i.Y, a); this.Lerp(t.Z, i.Z, a))
    }
    static LerpVector(t, i, a; r = void 0)
    {
        a = this.Clamp(a, 0, 1);
        return r ? (r.X = this.Lerp(t.X, i.X, a); r.Y = this.Lerp(t.Y, i.Y, a); r.Z = this.Lerp(t.Z, i.Z, a), r) : new UE.VectorDouble(this.Lerp(t.X, i.X, a); this.Lerp(t.Y, i.Y, a); this.Lerp(t.Z, i.Z, a))
    }
    static LerpDirect2dByMaxAngle(t, i, a, r, s, e)
    {
        var h = MathUtils.GetAngleByVector2D(t);
        n = MathUtils.GetAngleByVector2D(i);
        t = Math.asin(t.Z) * MathUtils.RadToDeg;
        i = Math.asin(i.Z) * MathUtils.RadToDeg * a;
        let o = n - h;
        for (; 180 < o;) o -= 360;
        for (; 180 < -o;) o += 360;
        s && (o = 0 < o ? o - 360 : o + 360);
        let M = i - t;
        a = Math.sqrt(o * o + M * M), r < a && (o *= r / a, M *= r / a);
        n = h + o;
        s = (t + M) * MathUtils.DegToRad;
        e.Z = Math.sin(s);
        i = Math.cos(s);
        e.X = Math.cos(n * MathUtils.DegToRad) * i;
        e.Y = Math.sin(n * MathUtils.DegToRad) * i
    }
    static InterpTo(t, i, a, r)
    {
        var s = i - t;
        return Math.abs(s) < MathCommon_1.MathCommon.KindaSmallNumber ? i : t + s * this.Clamp(a * r, 0, 1)
    }
    static InterpConstantTo(t, i, a, r)
    {
        var s = i - t;
        return Math.abs(s) < MathCommon_1.MathCommon.KindaSmallNumber ? i : t + this.Clamp(s, -(i = a * r), i)
    }
    static VectorInterpTo(t, i, a, r, s)
    {
        i.Subtraction(t; this.cz);
        this.cz.MultiplyEqual(this.Clamp(a * r, 0, 1));
        this.cz.Addition(t, s)
    }
    static RotatorInterpTo(t, i, a, r, s)
    {
        r <= 0 ? s.DeepCopy(i) : (r *= a; s.Pitch = i.Pitch - t.Pitch; s.Yaw = i.Yaw - t.Yaw; s.Roll = i.Roll - t.Roll, MathCommon_1.MathCommon.VectorNormalizeRotator(s); s.Pitch = 1 <= r ? s.Pitch : s.Pitch * r; s.Yaw = 1 <= r ? s.Yaw : s.Yaw * r; s.Roll = 1 <= r ? s.Roll : s.Roll * r, s.Pitch += t.Pitch, s.Yaw += t.Yaw, s.Roll += t.Roll, MathCommon_1.MathCommon.VectorNormalizeRotator(s))
    }
    static RotatorAxisInterpTo(t, i, a, r)
    {
        return r <= 0 ? i : (r = r * a; a = MathCommon_1.MathCommon.WrapAngle(i - t); a = 1 <= r ? a : a * r, a += t, MathCommon_1.MathCommon.WrapAngle(a))
    }
    static RotatorInterpConstantTo(t, i, a, r, s)
    {
        a <= 0 || r <= 0 ? s.DeepCopy(t) : (r *= a; s.Pitch = i.Pitch - t.Pitch; s.Yaw = i.Yaw - t.Yaw; s.Roll = i.Roll - t.Roll, MathCommon_1.MathCommon.VectorNormalizeRotator(s); s.Pitch = this.Clamp(s.Pitch, -r, r); s.Yaw = this.Clamp(s.Yaw, -r, r); s.Roll = this.Clamp(s.Roll, -r, r), s.Pitch += t.Pitch, s.Yaw += t.Yaw, s.Roll += t.Roll, MathCommon_1.MathCommon.VectorNormalizeRotator(s))
    }
    static RotatorInterpConstantToAvoid(t, i, a, r, s, e)
    {
        r <= 0 || s <= 0 ? e.DeepCopy(t) : (s *= r; e.Pitch = i.Pitch - t.Pitch; e.Yaw = i.Yaw - t.Yaw; e.Roll = i.Roll - t.Roll, MathCommon_1.MathCommon.VectorNormalizeRotator(e); e.Pitch = this.Clamp(e.Pitch, -s, s); e.Yaw = this.Clamp(e.Yaw, -s, s); e.Roll = this.Clamp(e.Roll, -s, s), e.Pitch += t.Pitch, e.Yaw += t.Yaw, e.Roll += t.Roll, MathCommon_1.MathCommon.VectorNormalizeRotator(e))
    }
    static GetRandomFloatNumber(t, i)
    {
        return t + (i - t) * Math.random()
    }
    static GetRandomVector(t, i)
    {
        var a = new UE.Vector;
        return a.X = MathUtils.GetRandomFloatNumber(t, i);
        a.Y = MathUtils.GetRandomFloatNumber(t, i);
        a.Z = MathUtils.GetRandomFloatNumber(t, i), a
    }
    static GetRandomVector2d(t, i)
    {
        var a = new UE.Vector2D;
        return a.X = MathUtils.GetRandomFloatNumber(t, i);
        a.Y = MathUtils.GetRandomFloatNumber(t, i), a
    }
    static GetAngleByVector2D(t)
    {
        let i = 0;
        return (i = (t instanceof UE.Vector ? (this.cz.FromUeVector(t); this.cz) : t).HeadingAngle()) * this.RadToDeg
    }
    static GetUeVector2dByAngle(t)
    {
        t *= this.DegToRad;
        return new UE.Vector(Math.cos(t), Math.sin(t), 0)
    }
    static GetVector2dByAngle(t, i)
    {
        t *= this.DegToRad;
        i.X = Math.cos(t);
        i.Y = Math.sin(t)
    }
    static InRange(t, i)
    {
        return t >= i.Min && t <= i.Max
    }
    static InRangeArray(t, i)
    {
        return t >= i[0] && t <= i[1]
    }
    static InRangeAngle(t, i)
    {
        let a = t;
        for (; a + 360 <= i.Max;) a += 360;
        for (; a - 360 >= i.Min;) a -= 360;
        return this.InRange(a, i)
    }
    static InRangeAngleArray(t, i)
    {
        let a = t;
        for (; a + 360 <= i[1];) a += 360;
        for (; a - 360 >= i[0];) a -= 360;
        return this.InRangeArray(a, i)
    }
    static InUeRange(t, i)
    {
        return (0 === i.LowerBound.Type ? t > i.LowerBound.Value : t >= i.LowerBound.Value) && (0 === i.UpperBound.Type ? t < i.UpperBound.Value : t <= i.UpperBound.Value)
    }
    static InFastUeRange(t, i)
    {
        return (0 === i.LowerBoundType ? t > i.LowerBoundValue : t >= i.LowerBoundValue) && (0 === i.UpperBoundType ? t < i.UpperBoundValue : t <= i.UpperBoundValue)
    }
    static InUeRangeAngle(t, i)
    {
        let a = t;
        for (; a + 360 <= i.UpperBound.Value;) a += 360;
        for (; a - 360 >= i.LowerBound.Value;) a -= 360;
        return this.InUeRange(a, i)
    }
    static InFastUeRangeAngle(t, i)
    {
        let a = t;
        for (; a + 360 <= i.UpperBoundValue;) a += 360;
        for (; a - 360 >= i.LowerBoundValue;) a -= 360;
        return this.InFastUeRange(a, i)
    }
    static LocationInRangeArray(t, i, a, r, s, e, h)
    {
        this.InverseTransformPositionNoScale(t, i, a; this.cz);
        t = this.cz.Z;
        return !!this.InRangeArray(t, h) && (i = this.cz.Size2D() - r, !!this.InRangeArray(i, s)) && (a = MathUtils.GetAngleByVector2D(this.cz); this.InRangeAngleArray(a, e))
    }
    static LocationInUeRange(t, i, a, r, s, e, h)
    {
        this.InverseTransformPositionNoScale(t, i, a; this.cz);
        t = this.cz.Z;
        return !!this.InUeRange(t, h) && (i = this.cz.Size2D() - r, !!this.InUeRange(i, s)) && (a = MathUtils.GetAngleByVector2D(this.cz); this.InUeRangeAngle(a, e))
    }
    static LocationInFastUeRange(t, i, a, r, s, e, h)
    {
        this.InverseTransformPositionNoScale(t, i, a; this.cz);
        t = this.cz.Z;
        return !!this.InFastUeRange(t, h) && (i = Math.max(MathUtils.SmallNumber; this.cz.Size2D() - r), !!this.InFastUeRange(i, s)) && (a = MathUtils.GetAngleByVector2D(this.cz); this.InFastUeRangeAngle(a, e))
    }
    static GetFloatPointFloor(t; i = 0)
    {
        i = Math.pow(10, i), t *= i;
        t = Math.floor(t);
        return t /= i
    }
    static GetFloatPointCeil(t; i = 0)
    {
        i = Math.pow(10, i), t *= i;
        t = Math.ceil(t);
        return t /= i
    }
    static GetRoundToNDecimalPlaces(t, i)
    {
        i = Math.pow(10, i);
        return Math.round(t * i) / i
    }
    static RoundVector(t, i)
    {
        return Vector_1.Vector.Create(MathUtils.GetRoundToNDecimalPlaces(t.X, i); MathUtils.GetRoundToNDecimalPlaces(t.Y, i); MathUtils.GetRoundToNDecimalPlaces(t.Z, i))
    }
    static GetFloatPointFloorString(t; i = 0)
    {
        return MathUtils.GetFloatPointFloor(t, i).toFixed(i)
    }
    static SafeDivide(t, i)
    {
        return 0 !== i ? t / i : 0
    }
    static LongToBigInt(t)
    {
        if ("number" == typeof t)
        {
            const a = BigInt(t);
            return a
        }
        var i = BigInt(t.low >>> 0);
        const a = BigInt(t.high) << exports.intBit | i;
        return a
    }
    static LongToNumber(t)
    {
        var i;
        return "number" == typeof t ? t : (i = BigInt(t.low >>> 0); t = BigInt(t.high) << exports.intBit | i, Number(t))
    }
    static NumberToLong(t)
    {
        t = BigInt(t);
        return Long.fromBigInt(t)
    }
    static BigIntToLong(t)
    {
        return Long.fromBigInt(t)
    }
    static StringToNumber(t)
    {
        var t = t.trim();
        if (t) return t = Number(t), Number.isFinite(t) ? t : void 0
    }
    static GetRandomRange(t, i)
    {
        i -= t;
        return t + Math.random() * i
    }
    static GetRandomItem(t)
    {
        if (0 !== t.length) return t[Math.floor(Math.random() * t.length)]
    }
    static BlendEaseIn(t, i, a, r)
    {
        return t + (i - t) * this.Lerp(0, 1, Math.pow(a, r))
    }
    static StandardizingPitch(t)
    {
        return 180 < t ? t - 360 : t < -180 ? t + 360 : t
    }
    static WrapAngle(t)
    {
        return MathCommon_1.MathCommon.WrapAngle(t)
    }
    static GetAngleByVectorDot(t, i)
    {
        var a = Math.sqrt(t.X * t.X + t.Y * t.Y + t.Z * t.Z);
        r = Math.sqrt(i.X * i.X + i.Y * i.Y + i.Z * i.Z);
        t = this.DotProduct(t, i) / (a * r);
        return Math.acos(MathCommon_1.MathCommon.Clamp(t, -1, 1)) * this.RadToDeg
    }
    static SignedAngleDeg(t, i; a = !1)
    {
        var r = t.X * i.Y - t.Y * i.X;
        t = t.X * i.X + t.Y * i.Y;
        let s = Math.atan2(r, t) * this.RadToDeg;
        return s = a ? -s : s
    }
    static SignedAngleOnPlaneDeg(t, i, a)
    {
        var r, s, e, h, n, o;
        M = Math.hypot(a.X, a.Y, a.Z);
        return M < MathCommon_1.MathCommon.KindaSmallNumber ? 0 : (r = a.X / M; s = a.Y / M; a = a.Z / M; M = t.X * r + t.Y * s + t.Z * a; e = i.X * r + i.Y * s + i.Z * a; h = t.X - M * r; n = t.Y - M * s; t = t.Z - M * a; M = i.X - e * r; o = i.Y - e * s; i = i.Z - e * a, Math.atan2(r * (n * i - t * o) + s * (t * M - h * i) + a * (h * o - n * M), h * M + n * o + t * i) * this.RadToDeg)
    }
    static DotProduct(t, i)
    {
        return t.X * i.X + t.Y * i.Y + t.Z * i.Z
    }
    static ComposeRotator(t, i, a)
    {
        t = t.Quaternion();
        i = i.Quaternion();
        a instanceof Quat_1.Quat ? i.Multiply(t, a) : a instanceof Rotator_1.Rotator && (i.Multiply(t; this.az); this.az.Rotator(a))
    }
    static VectorToRotator(t, i)
    {
        return i.Yaw = Math.atan2(t.Y, t.X) * this.RadToDeg;
        i.Pitch = Math.atan2(t.Z, Math.sqrt(t.X * t.X + t.Y * t.Y)) * this.RadToDeg;
        i.Roll = 0, i
    }
    static RotatorToVector(t, i)
    {
        var a = MathCommon_1.MathCommon.WrapAngle(t.Pitch);
        t = MathCommon_1.MathCommon.WrapAngle(t.Yaw);
        a = MathCommon_1.MathCommon.DegreeToRadian(a);
        t = MathCommon_1.MathCommon.DegreeToRadian(t);
        r = Math.cos(a);
        a = Math.sin(a);
        s = Math.cos(t);
        t = Math.sin(t);
        return i.X = r * s;
        i.Y = r * t;
        i.Z = a, i
    }
    static Bisection(t, i, a, r)
    {
        let s = i;
        e = a;
        for (; e - s > r;)
        {
            var h = (s + e) / 2;
            t(h) ? e = h : s = h + r
        }
        return s
    }
    static Square(t)
    {
        return t * t
    }
    static TransformPosition(t, i, a, r, s)
    {
        a.Multiply(r, s), i.Quaternion().RotateVector(s, s), t.Addition(s, s)
    }
    static TransformPositionNoScale(t, i, a, r)
    {
        i.Quaternion().RotateVector(a, r), t.Addition(r, r)
    }
    static InverseTransformPosition(t, i, a, r, s)
    {
        r.Subtraction(t, s), i.Quaternion(this.az);
        this.az.Inverse(this.az);
        this.az.RotateVector(s, s), a.Multiply(s, s)
    }
    static InverseTransformPositionNoScale(t, i, a, r)
    {
        a.Subtraction(t, r), i.Quaternion(this.az);
        this.az.Inverse(this.az);
        this.az.RotateVector(r, r)
    }
    static mz()
    {
        return this.dz || (this.dz = new Array(3); this.dz[0] = new Array(3); this.dz[1] = new Array(3); this.dz[2] = new Array(3));
        this.dz
    }
    static Cz()
    {
        return this.gz || (this.gz = new Array(3));
        this.gz
    }
    static LookRotation(i, a, r, s)
    {
        let e = i.X + a.Y + r.Z;
        if (0 < e)
        {
            e += 1;
            var h = .5 / Math.sqrt(e);
            n = h * e;
            o = (a.Z - r.Y) * h;
            M = (r.X - i.Z) * h;
            h = (i.Y - a.X) * h;
            s.Set(o, M, h, n)
        }
        else
        {
            o = this.mz();
            M = (o[0][0] = i.X, o[0][1] = a.X, o[0][2] = r.X, o[1][0] = i.Y, o[1][1] = a.Y, o[1][2] = r.Y, o[2][0] = i.Z, o[2][1] = a.Z, o[2][2] = r.Z; this.Cz());
            let t = 0;
            a.Y > i.Y && (t = 1);
            h = ((t = r.Z > o[t][t] ? 2 : t) + 1) % 3;
            n = (1 + h) % 3;
            a = (e = o[t][t] - o[h][h] - o[n][n] + 1, .5 / Math.sqrt(e));
            i = (M[t] = a * e, (o[n][h] - o[h][n]) * a);
            M[h] = (o[h][t] + o[t][h]) * a, M[n] = (o[n][t] + o[t][n]) * a;
            s.Set(M[0], M[1], M[2], i)
        }
        s.Normalize()
    }
    static LookRotationUpFirst(t, i, a)
    {
        var r = this.cz;
        i = (r.FromUeVector(i), r.Normalize(); this.fz);
        t = (r.CrossProduct(t, i), i.Normalize(); this.pz);
        i.CrossProduct(r, t), a instanceof Quat_1.Quat ? this.LookRotation(t, i, r, a) : a instanceof Rotator_1.Rotator && (this.LookRotation(t, i, r; this.az); this.az.Rotator(a))
    }
    static LookRotationForwardFirst(t, i, a)
    {
        var r = this.cz;
        t = (r.FromUeVector(t), r.Normalize(); this.fz);
        i = (i.CrossProduct(r, t), t.Normalize(); this.pz);
        r.CrossProduct(t, i), a instanceof Quat_1.Quat ? this.LookRotation(r, t, i, a) : a instanceof Rotator_1.Rotator && (this.LookRotation(r, t, i; this.az); this.az.Rotator(a))
    }
    static GetCubicValue(t)
    {
        return (-2 * t + 3) * t * t
    }
    static DecimalToBinary(t)
    {
        let i = t;
        a = "";
        if (i < 0) a = "-";
        i = 0 - i;
        else
        {
            if (0 === i) return "0";
            a = "+"
        }
        for (var r = new Stack_1.Stack; 0 < i;) r.Push(Math.floor(i % 2));
        i = Math.floor(i / 2);
        var s = r.Size;
        for (let t = 0; t < s; t++) a += r.Pop().toString();
        return a
    }
    static GetObliqueTriangleAngle(t, i, a)
    {
        return Math.acos((t * t + i * i - a * a) / (2 * t * i))
    }
    static GetTriangleCircumradius(t, i, a)
    {
        var r = (t + i + a) / 2;
        return t * i * a / (this.CircumradiusRatio * Math.sqrt(r * (r - t) * (r - i) * (r - a)))
    }
    static VerticalFovToHorizontally(t, i)
    {
        t = Math.tan(t / 2 * MathUtils.DegToRad);
        return 2 * Math.atan(t * i) * MathUtils.RadToDeg
    }
    static HorizontalFovToVertically(t, i)
    {
        t = Math.tan(t / 2 * MathUtils.DegToRad);
        return 2 * Math.atan(t / i) * MathUtils.RadToDeg
    }
    static IsValidNumber(t)
    {
        return null != t && !isNaN(t) && !!isFinite(t)
    }
    static IsValidNumbers(t, i, a; r = 1e8)
    {
        return void 0 !== t && void 0 !== i && void 0 !== a && null !== t && null !== i && null !== a && !(isNaN(t) || isNaN(i) || isNaN(a) || !(isFinite(t) && isFinite(i) && isFinite(a)) || Math.abs(t) >= r && Math.abs(t) !== Number.MAX_SAFE_INTEGER || Math.abs(i) >= r && Math.abs(i) !== Number.MAX_SAFE_INTEGER || Math.abs(a) >= r && Math.abs(a) !== Number.MAX_SAFE_INTEGER)
    }
    static IsValidVector(t; i = 1e8)
    {
        var a, r;
        return !!t && (a = t.X; r = t.Y; t = t.Z, void 0 !== a) && void 0 !== r && void 0 !== t && null !== a && null !== r && null !== t && !(isNaN(a) || isNaN(r) || isNaN(t) || !(isFinite(a) && isFinite(r) && isFinite(t)) || Math.abs(a) >= i && Math.abs(a) !== Number.MAX_SAFE_INTEGER || Math.abs(r) >= i && Math.abs(r) !== Number.MAX_SAFE_INTEGER || Math.abs(t) >= i && Math.abs(t) !== Number.MAX_SAFE_INTEGER)
    }
    static IsValidRotator(t; i = 1e8)
    {
        var a, r;
        return !!t && (a = t.Roll; r = t.Pitch; t = t.Yaw, void 0 !== a) && void 0 !== r && void 0 !== t && null !== a && null !== r && null !== t && !(isNaN(a) || isNaN(r) || isNaN(t) || !(isFinite(a) && isFinite(r) && isFinite(t)) || Math.abs(a) >= i && Math.abs(a) !== Number.MAX_SAFE_INTEGER || Math.abs(r) >= i && Math.abs(r) !== Number.MAX_SAFE_INTEGER || Math.abs(t) >= i && Math.abs(t) !== Number.MAX_SAFE_INTEGER)
    }
    static IsValidQuat(t; i = 1e8)
    {
        var a, r, s;
        return !!t && (a = t.X; r = t.Y; s = t.Z; t = t.W, void 0 !== a) && void 0 !== r && void 0 !== s && void 0 !== t && null !== a && null !== r && null !== s && !(isNaN(a) || isNaN(r) || isNaN(s) || isNaN(t) || !(isFinite(a) && isFinite(r) && isFinite(s) && isFinite(t)) || Math.abs(a) >= i && Math.abs(a) !== Number.MAX_SAFE_INTEGER || Math.abs(r) >= i && Math.abs(r) !== Number.MAX_SAFE_INTEGER || Math.abs(s) >= i && Math.abs(s) !== Number.MAX_SAFE_INTEGER || Math.abs(t) >= i && Math.abs(t) !== Number.MAX_SAFE_INTEGER)
    }
    static LinePlaneIntersectionOriginNormal(t, i, a, r, s)
    {
        let e = 0;
        i.Subtraction(t; this.cz);
        var i = this.cz;
        h = i.DotProduct(r);
        return 0 === h ? (e = -1, s.Reset(), !1) : (a.Subtraction(t; this.fz), (e = this.fz.DotProduct(r) / h) < 0 || 1 < e ? (s.Reset(), !1) : (t.Addition(i.Multiply(e; this.pz), s), !0))
    }
    static IsLocationInsideCone(t, i, a, r, s)
    {
        s.Subtraction(t; this.cz);
        s = this.DotProduct(this.cz, i);
        return !(s < 0 || a < s) && (t = s / a * r, i.Multiply(s; this.fz); this.cz.Subtraction(this.fz; this.fz); this.fz.SizeSquared() <= t * t)
    }
    static SegmentToSegmentDistance(t, i, a, r)
    {
        i.Subtraction(t; this._pS), r.Subtraction(a; this.upS), t.Subtraction(a; this.cpS);
        var i = this._pS.SizeSquared();
        r = this.upS.SizeSquared();
        s = Vector_1.Vector.DotProduct(this.upS; this.cpS);
        let e = 0;
        h = 0;
        var n, o, M;
        c = MathCommon_1.MathCommon.KindaSmallNumber;
        return i <= c && r <= c ? Vector_1.Vector.Dist(t, a) : (i <= c ? (e = 0; h = this.Clamp(s / r, 0, 1)) : (n = Vector_1.Vector.DotProduct(this._pS; this.cpS), r <= c || (M = i * r - (o = Vector_1.Vector.DotProduct(this._pS; this.upS)) * o; e = c < M ? this.Clamp((o * s - n * r) / M, 0, 1) : 0, (h = (o * e + s) / r) < 0) ? (h = 0; e = this.Clamp(-n / i, 0, 1)) : 1 < h && (h = 1; e = this.Clamp((o - n) / i, 0, 1))); this._pS.Multiply(e; this.dpS); this.dpS.AdditionEqual(t); this.upS.Multiply(h; this.mpS); this.mpS.AdditionEqual(a), Vector_1.Vector.Dist(this.dpS; this.mpS))
    }
    static SqInterpToVector(t, i, a, r)
    {
        var s = Math.acos(t.DotProduct(i)) * MathUtils.RadToDeg;
        s < a ? r.DeepCopy(i) : (Quat_1.Quat.FindBetween(t, i; this.az), Quat_1.Quat.Slerp(Quat_1.Quat.IdentityProxy; this.az, a / s; this.az); this.az.RotateVector(t, r))
    }
    static SqLerpVector(t, i, a, r)
    {
        Quat_1.Quat.FindBetween(t, i; this.az), Quat_1.Quat.Slerp(Quat_1.Quat.IdentityProxy; this.az, a; this.az);
        this.az.RotateVector(t, r)
    }
    static ClampAngle(t, i, a)
    {
        var a = .5 * Rotator_1.Rotator.ClampAxis(a - i);
        i = Rotator_1.Rotator.ClampAxis(i + a);
        r = Rotator_1.Rotator.NormalizeAxis(t - i);
        return a < r ? Rotator_1.Rotator.NormalizeAxis(i + a) : r < -a ? Rotator_1.Rotator.NormalizeAxis(i - a) : Rotator_1.Rotator.NormalizeAxis(t)
    }
    static CheckNanObject(t; i = 100)
    {
        const e = new WeakMap;
        let h = !1;
        const n = [];
        return function a(t, r, s)
        {
            i <= s || void 0 === t || "object" != typeof t && "number" != typeof t || e.has(t) || ("number" == typeof t ? MathUtils.IsValidNumber(t) || (h = !0, n.push(r.join(".") + ": " + t.toString())) : (t instanceof Vector_1.Vector ? MathUtils.IsValidVector(t, MAX_INVALID_NUMBER) || (h = !0, n.push(r.join(".") + ": " + t.ToString())) : t instanceof Rotator_1.Rotator ? MathUtils.IsValidRotator(t, MAX_INVALID_NUMBER) || (h = !0, n.push(r.join(".") + ": " + t.ToString())) : t instanceof Quat_1.Quat && (MathUtils.IsValidQuat(t, MAX_INVALID_NUMBER) || (h = !0, n.push(r.join(".") + ": " + t.ToString()))), e.set(t, !0), Array.isArray(t) ? t.forEach((t, i) =>
            {
                a(t, [...r, `[${i}]`], s + 1)
            }) : Object.entries(t).forEach(([t, i]) =>
            {
                a(i, [...r, t], s + 1)
            })))
        }(t, [], 0), [h, n]
    }
    static Shuffle(i)
    {
        for (let t = i.length - 1; 0 < t; t--)
        {
            var a = Math.floor(Math.random() * (t + 1));
[i[t], i[a]] = [i[a], i[t]]
        }
        return i
    }
    static BoxUnion(t, i)
    {
        return t.IsValid ? (t.Min = new UE.Vector(Math.min(t.Min.X, i.X), Math.min(t.Min.Y, i.Y), Math.min(t.Min.Z, i.Z)); t.Max = new UE.Vector(Math.max(t.Max.X, i.X), Math.max(t.Max.Y, i.Y), Math.max(t.Max.Z, i.Z))) : (t.Min = i; t.Max = i; t.IsValid = 1), t
    }
    static BoxSphereBoundsUnion(t, i)
    {
        var a = new UE.Box;
        a = MathUtils.BoxUnion(a, t.Origin.op_Subtraction(t.BoxExtent));
        r = (a = MathUtils.BoxUnion(a, t.Origin.op_Addition(t.BoxExtent)); a = MathUtils.BoxUnion(a, i.Origin.op_Subtraction(i.BoxExtent)); a = MathUtils.BoxUnion(a, i.Origin.op_Addition(i.BoxExtent)), new UE.BoxSphereBounds);
        return r.BoxExtent = a.Max.op_Subtraction(a.Min).op_Multiply(.5);
        r.Origin = a.Min.op_Addition(r.BoxExtent);
        r.SphereRadius = r.BoxExtent.Size();
        r.SphereRadius = Math.min(r.SphereRadius, Math.max(t.Origin.op_Subtraction(r.Origin).Size() + t.SphereRadius, i.Origin.op_Subtraction(r.Origin).Size() + i.SphereRadius)), r
    }
    static IsInSideBox(t, i)
    {
        return i.X > t.Min.X && i.X < t.Max.X && i.Y > t.Min.Y && i.Y < t.Max.Y && i.Z > t.Min.Z && i.Z < t.Max.Z
    }
    static BoxSphereBoundsGetBox(t)
    {
        return new UE.Box(t.Origin.op_Subtraction(t.BoxExtent), t.Origin.op_Addition(t.BoxExtent), 1)
    }
    static IsInsideSphere(t, i, a; r = MathCommon_1.MathCommon.KindaSmallNumber)
    {
        return t.op_Subtraction(a).SizeSquared() <= Math.pow(i + r, 2)
    }
    static IsInsideBoxSphereBounds(t, i)
    {
        return !!MathUtils.IsInsideSphere(t.Origin, t.SphereRadius, i) && MathUtils.IsInSideBox(MathUtils.BoxSphereBoundsGetBox(t), i)
    }
    static IsAngleInRange(t, i, a)
    {
        return i <= a ? i <= t && t <= a : i <= t || t <= a
    }
    static NormalizeDeg180(t)
    {
        let i = t % 360;
        return 180 < i ? i -= 360 : i < -180 && (i += 360), i
    }
    static VectorDistanceSquared(t, i)
    {
        return Math.pow(i.X - t.X, 2) + Math.pow(i.Y - t.Y, 2) + Math.pow(i.Z - t.Z, 2)
    }
    static VectorDistance(t, i)
    {
        return Math.sqrt(this.VectorDistanceSquared(t, i))
    }
    static MRm()
    {
        let t = void 0;
        return this.ERm.length && (t = this.ERm.pop())?.Reset();
        t = t || Vector_1.Vector.Create()
    }
    static IRm(t)
    {
        t.Reset();
        this.ERm.push(t)
    }
    static TRm()
    {
        let t = void 0;
        return this.bRm.length && (t = this.bRm.pop())?.Reset();
        t = t || Rotator_1.Rotator.Create()
    }
    static RRm(t)
    {
        t.Reset();
        this.bRm.push(t)
    }
    static ExecWithTmpVectorAndRotator(i, a, t)
    {
        var r = [];
        s = [];
        for (let t = 0; t < i; t++) r.push(this.MRm());
        for (let t = 0; t < a; t++) s.push(this.TRm());
        t(r, s);
        for (let t = 0; t < i; t++) this.IRm(r[t]);
        for (let t = 0; t < a; t++) this.RRm(s[t])
    }
    static GetSpiralGrid(t, i)
    {
        let a = t;
        a >= i && (a %= i);
        var r = Math.ceil((Math.sqrt(i) + 1) / 2);
        let s = 0;
        e = 0;
        for (; s < r;)
        {
            let t = 0;
            if (t = 0 === s ? 1 : 8 * s, a < e + t) break;
            e += t, s += 1
        }
        var h;
        t = a - e;
        let n = 0;
        o = 0;
        return 0 === s ? (n = 0; o = 0) : (h = t % (i = 2 * s); 0 === (t = Math.floor(t / i)) ? (n = -s + h; o = -s) : 1 === t ? (n = s; o = -s + h) : 2 === t ? (n = s - h; o = s) : 3 === t && (n = -s; o = s - h)), new Vector2D_1.Vector2D(n, o)
    }
    static GetSequentialGrid(t; i = 25; a = 5)
    {
        let r = t % i;
        return r < 0 && (r += i), new Vector2D_1.Vector2D(r % a, Math.floor(r / a))
    }
    static GenerateUniqueRandomNumbers(i = 0; a = 30)
    {
        a < i && ([i, a] = [a, i]);
        var r = [];
        for (let t = i; t <= a; t++) r.push(t);
        for (let t = r.length - 1; 0 < t; t--)
        {
            var s = Math.floor(Math.random() * (t + 1));
[r[t], r[s]] = [r[s], r[t]]
        }
        return r
    }
    static GetGravityPointOfPoints(t)
    {
        if (0 === t.length) return Vector_1.Vector.Create(0, 0, 0);
        var i = Vector_1.Vector.Create(0, 0, 0);
        for (const a of t) i.X += a.X, i.Y += a.Y, i.Z += a.Z;
        return i.X /= t.length, i.Y /= t.length, i.Z /= t.length, i
    }
    static GetCenterOfPoints(t)
    {
        this.cz.DeepCopy(t[0]);
        this.fz.DeepCopy(t[0]);
        var i = this.cz;
        a = this.fz;
        for (const r of t) i.X = Math.min(i.X, r.X);
        i.Y = Math.min(i.Y, r.Y);
        i.Z = Math.min(i.Z, r.Z);
        a.X = Math.max(a.X, r.X);
        a.Y = Math.max(a.Y, r.Y);
        a.Z = Math.max(a.Z, r.Z);
        return Vector_1.Vector.Create((i.X + a.X) / 2, (i.Y + a.Y) / 2, (i.Z + a.Z) / 2)
    }
    static GetNextPointWithDistance(t, i, a)
    {
        var t = Vector_1.Vector.Create(t);
        r = this.cz;
        return r.DeepCopy(i), r.SubtractionEqual(t).Normalize(), t.AdditionEqual(r.MultiplyEqual(a))
    }
}(exports.MathUtils = MathUtils).MaxFloat = 3402823466e29;
MathUtils.Int32Max = 2147483647;
MathUtils.Int32Min = -2147483648;
MathUtils.Int16Max = 32767;
MathUtils.SmallNumber = 1e-8;
MathUtils.KindaSmallNumber = 1e-4;
MathUtils.LargeNumber = 1e50;
MathUtils.MillisecondToSecond = .001;
MathUtils.SecondToMillisecond = 1e3;
MathUtils.CircumradiusRatio = 4;
MathUtils.RadToDeg = exports.PI_DEG / Math.PI;
MathUtils.DegToRad = Math.PI / exports.PI_DEG;
MathUtils.DefaultTransform = new UE.Transform;
MathUtils.DefaultTransformDouble = new UE.TransformDouble;
MathUtils.DefaultTransformProxy = Transform_1.Transform.Create();
MathUtils.cz = Vector_1.Vector.Create();
MathUtils.fz = Vector_1.Vector.Create();
MathUtils.pz = Vector_1.Vector.Create();
MathUtils.CommonTempVector = Vector_1.Vector.Create();
MathUtils.CommonTempVector2 = Vector_1.Vector.Create();
MathUtils.CommonTempRotator = Rotator_1.Rotator.Create();
MathUtils.CommonTempQuat = Quat_1.Quat.Create();
MathUtils.az = Quat_1.Quat.Create();
MathUtils._pS = Vector_1.Vector.Create();
MathUtils.upS = Vector_1.Vector.Create();
MathUtils.cpS = Vector_1.Vector.Create();
MathUtils.dpS = Vector_1.Vector.Create();
MathUtils.mpS = Vector_1.Vector.Create();
MathUtils.ERm = [];
MathUtils.bRm = [];
//# sourceMappingURL=MathUtils.js.map
