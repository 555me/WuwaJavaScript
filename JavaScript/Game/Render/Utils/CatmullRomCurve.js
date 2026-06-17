"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CatmullRomCurve = void 0;
const Vector_1 = require("../../../Core/Utils/Math/Vector"),
    ARC_LENGTH_LUT_MIN_SEGMENTS = 1,
    ARC_LENGTH_SEGMENT_LENGTH_EPSILON = 1e-10,
    CENTRIPETAL_ALPHA = .5,
    NUMERIC_DERIVATIVE_STEP = .001,
    PARAM_DENOMINATOR_EPSILON = 1e-12;
class CatmullRomCurve {
    constructor(t) {
        if (this.uwe = [], this.lV0 = 0, t.length < 2) throw new Error("Catmull-Rom 曲线至少需要 2 个控制点");
        this.uwe = t.map(t => Vector_1.Vector.Create(t.X, t.Y, 0)), this.lV0 = this.uwe.length - 1
    }
    GetPointCount() {
        return this.uwe.length
    }
    GetSegmentCount() {
        return this.lV0
    }
    GetPoint(t) {
        if (t < 0 || 1 < t) throw new Error("参数 t 必须在 [0, 1] 范围内");
        if (2 === this.uwe.length) return a = this.uwe[0], r = this.uwe[1], Vector_1.Vector.Create(a.X + (r.X - a
            .X) * t, a.Y + (r.Y - a.Y) * t, 0);
        var r = this.lV0;
        let e = Math.floor(t * r);
        var a = t * r - (e = e >= r ? r - 1 : e);
        return this._V0(e, a)
    }
    GetDerivative(t) {
        var r = Math.max(0, t - NUMERIC_DERIVATIVE_STEP),
            t = Math.min(1, t + NUMERIC_DERIVATIVE_STEP),
            r = this.GetPoint(r),
            t = this.GetPoint(t);
        return Vector_1.Vector.Create(t.X - r.X, t.Y - r.Y, 0)
    }
    GetPoints(r = 100) {
        var e = [];
        for (let t = 0; t <= r; t++) e.push(this.GetPoint(t / r));
        return e
    }
    _V0(t, r) {
        var e = this.uwe,
            a = e.length - 1,
            _ = e[t],
            i = e[t + 1],
            E = 0 === t ? Vector_1.Vector.Create(2 * _.X - i.X, 2 * _.Y - i.Y, 0) : e[t - 1],
            a = a < t + 2 ? Vector_1.Vector.Create(2 * i.X - _.X, 2 * i.Y - _.Y, 0) : e[t + 2],
            e = 0 + Math.pow(this.nJo(E, _), CENTRIPETAL_ALPHA),
            t = e + Math.pow(this.nJo(_, i), CENTRIPETAL_ALPHA),
            h = t + Math.pow(this.nJo(i, a), CENTRIPETAL_ALPHA),
            r = e + (t - e) * r,
            E = this.uV0(E, _, 0, e, r),
            _ = this.uV0(_, i, e, t, r),
            i = this.uV0(i, a, t, h, r),
            a = this.uV0(E, _, 0, t, r),
            E = this.uV0(_, i, e, h, r);
        return this.uV0(a, E, e, t, r)
    }
    uV0(t, r, e, a, _) {
        var i = a - e;
        return Math.abs(i) < PARAM_DENOMINATOR_EPSILON ? Vector_1.Vector.Create(t.X, t.Y, 0) : (a = (a - _) / i, _ =
            (_ - e) / i, Vector_1.Vector.Create(a * t.X + _ * r.X, a * t.Y + _ * r.Y, 0))
    }
    nJo(t, r) {
        return Math.hypot(r.X - t.X, r.Y - t.Y)
    }
    static CreateArcLengthLookup(r, t) {
        var e = Math.max(ARC_LENGTH_LUT_MIN_SEGMENTS, Math.floor(t)),
            a = new Array(e + 1),
            _ = new Array(e + 1);
        let i = 0;
        a[_[0] = 0] = 0;
        t = r.GetPoint(0);
        let E = t.X,
            h = t.Y;
        for (let t = 1; t <= e; t++) {
            var s = t / e,
                o = r.GetPoint(s),
                n = o.X - E,
                T = o.Y - h;
            i += Math.hypot(n, T), _[t] = i, a[t] = s, E = o.X, h = o.Y
        }
        return {
            ParamSamples: a,
            CumulativeArcLengths: _,
            TotalLength: i
        }
    }
    static GetParameterByArcLength(t, r) {
        if (t.TotalLength <= ARC_LENGTH_SEGMENT_LENGTH_EPSILON || t.ParamSamples.length < 2) return 0;
        var e = Math.min(Math.max(r, 0), t.TotalLength);
        if (e <= 0) return 0;
        if (e >= t.TotalLength) return 1;
        let a = 0,
            _ = t.CumulativeArcLengths.length - 1;
        for (; a < _;) {
            var i = Math.floor((a + _ + 1) / 2);
            t.CumulativeArcLengths[i] <= e ? a = i : _ = i - 1
        }
        var E, h, r = a;
        return r >= t.ParamSamples.length - 1 ? 1 : (h = t.CumulativeArcLengths[r], h = (E = t.CumulativeArcLengths[
            r + 1] - h) > ARC_LENGTH_SEGMENT_LENGTH_EPSILON ? (e - h) / E : 0, t.ParamSamples[r] + h * (t
            .ParamSamples[r + 1] - t.ParamSamples[r]))
    }
}
exports.CatmullRomCurve = CatmullRomCurve;
//# sourceMappingURL=CatmullRomCurve.js.map
