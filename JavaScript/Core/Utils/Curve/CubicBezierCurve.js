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
        this.H3p = 0;
        this.j3p = 0;
        this.$3p = 1;
        this.W3p = 0;
        this.K3p = 0;
        this.Q3p = 1;
        var [t, s, i, e] = t;
        this.$3p = 3 * t;
        this.j3p = 3 * (i - t) - this.$3p;
        this.H3p = 1 - this.$3p - this.j3p;
        this.Q3p = 3 * s;
        this.K3p = 3 * (e - s) - this.Q3p;
        this.W3p = 1 - this.Q3p - this.K3p
    }
    GetCurrentValueInternal(s)
    {
        if (s <= 0) return 0;
        if (1 <= s) return 1;
        let i = s;
        for (let t = 0; t < NEWTON_ITERATIONS; t++)
        {
            var e = ((this.H3p * i + this.j3p) * i + this.$3p) * i - s;
            if (MathUtils_1.MathUtils.IsNearlyZero(Math.abs(e), MathUtils_1.MathUtils.KindaSmallNumber)) break;
            var h = (3 * this.H3p * i + 2 * this.j3p) * i + this.$3p;
            i -= e / h
        }
        return ((this.W3p * i + this.K3p) * i + this.Q3p) * i
    }
}
exports.CubicBezierCurve = CubicBezierCurve;
//# sourceMappingURL=CubicBezierCurve.js.map
