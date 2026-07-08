"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CubicBezierCurve = void 0;
const MathUtils_1 = require("../MathUtils");
CurveBase_1 = require("./CurveBase");
NEWTON_ITERATIONS = 6;
class CubicBezierCurve extends CurveBase_1.CurveBase
{
    constructor(...t)
    {
        super();
        this.O3p = 0;
        this.F3p = 0;
        this.N3p = 1;
        this.V3p = 0;
        this.H3p = 0;
        this.j3p = 1;
        var [t, s, i, e] = t;
        this.N3p = 3 * t;
        this.F3p = 3 * (i - t) - this.N3p;
        this.O3p = 1 - this.N3p - this.F3p;
        this.j3p = 3 * s;
        this.H3p = 3 * (e - s) - this.j3p;
        this.V3p = 1 - this.j3p - this.H3p
    }
    GetCurrentValueInternal(s)
    {
        if (s <= 0) return 0;
        if (1 <= s) return 1;
        let i = s;
        for (let t = 0; t < NEWTON_ITERATIONS; t++)
        {
            var e = ((this.O3p * i + this.F3p) * i + this.N3p) * i - s;
            if (MathUtils_1.MathUtils.IsNearlyZero(Math.abs(e), MathUtils_1.MathUtils.KindaSmallNumber)) break;
            var h = (3 * this.O3p * i + 2 * this.F3p) * i + this.N3p;
            i -= e / h
        }
        return ((this.V3p * i + this.H3p) * i + this.j3p) * i
    }
}
exports.CubicBezierCurve = CubicBezierCurve;
//# sourceMappingURL=CubicBezierCurve.js.map
