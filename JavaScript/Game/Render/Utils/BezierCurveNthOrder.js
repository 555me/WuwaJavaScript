"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BezierCurveNthOrder = void 0;
const Vector_1 = require("../../../Core/Utils/Math/Vector"),
    ARC_LENGTH_LUT_MIN_SEGMENTS = 1,
    ARC_LENGTH_SEGMENT_LENGTH_EPSILON = 1e-10;
class BezierCurveNthOrder {
    constructor(t) {
        if (this.uwe = [], this.Kwp = 0, t.length < 1) throw new Error("贝塞尔曲线至少需要1个控制点");
        this.uwe = t.map(t => Vector_1.Vector.Create(t.X, t.Y, 0)), this.Kwp = t.length - 1
    }
    GetPointCount() {
        return this.uwe.length
    }
    GetOrder() {
        return this.Kwp
    }
    GetPoint(e) {
        if (e < 0 || 1 < e) throw new Error("参数 t 必须在 [0, 1] 范围内");
        var i = this.uwe.map(t => Vector_1.Vector.Create(t.X, t.Y, 0));
        for (let r = 1; r <= this.Kwp; r++)
            for (let t = 0; t <= this.Kwp - r; t++) i[t].X = (1 - e) * i[t].X + e * i[t + 1].X, i[t].Y = (1 - e) *
                i[t].Y + e * i[t + 1].Y;
        return i[0]
    }
    GetDerivative(t) {
        if (0 === this.Kwp) return Vector_1.Vector.Create(0, 0, 0);
        var r = [];
        for (let t = 0; t < this.Kwp; t++) r.push(Vector_1.Vector.Create(this.Kwp * (this.uwe[t + 1].X - this.uwe[t]
            .X), this.Kwp * (this.uwe[t + 1].Y - this.uwe[t].Y), 0));
        return new BezierCurveNthOrder(r)
            .GetPoint(t)
    }
    GetPoints(r = 100) {
        var e = [];
        for (let t = 0; t <= r; t++) {
            var i = t / r;
            e.push(this.GetPoint(i))
        }
        return e
    }
    static CreateArcLengthLookup(r, t) {
        var e = Math.max(ARC_LENGTH_LUT_MIN_SEGMENTS, Math.floor(t)),
            i = new Array(e + 1),
            h = new Array(e + 1);
        let s = 0;
        i[h[0] = 0] = 0;
        t = r.GetPoint(0);
        let o = t.X,
            a = t.Y;
        for (let t = 1; t <= e; t++) {
            var _ = t / e,
                n = r.GetPoint(_),
                u = n.X - o,
                E = n.Y - a;
            s += Math.hypot(u, E), h[t] = s, i[t] = _, o = n.X, a = n.Y
        }
        return {
            ParamSamples: i,
            CumulativeArcLengths: h,
            TotalLength: s
        }
    }
    static GetParameterByArcLength(t, r) {
        if (t.TotalLength <= ARC_LENGTH_SEGMENT_LENGTH_EPSILON || t.ParamSamples.length < 2) return 0;
        var e = Math.min(Math.max(r, 0), t.TotalLength);
        if (e <= 0) return 0;
        if (e >= t.TotalLength) return 1;
        let i = 0,
            h = t.CumulativeArcLengths.length - 1;
        for (; i < h;) {
            var s = Math.floor((i + h + 1) / 2);
            t.CumulativeArcLengths[s] <= e ? i = s : h = s - 1
        }
        var o, a, r = i;
        return r >= t.ParamSamples.length - 1 ? 1 : (a = t.CumulativeArcLengths[r], a = (o = t.CumulativeArcLengths[
            r + 1] - a) > ARC_LENGTH_SEGMENT_LENGTH_EPSILON ? (e - a) / o : 0, t.ParamSamples[r] + a * (t
            .ParamSamples[r + 1] - t.ParamSamples[r]))
    }
}
exports.BezierCurveNthOrder = BezierCurveNthOrder;
//# sourceMappingURL=BezierCurveNthOrder.js.map
