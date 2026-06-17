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
        this.X2p = 0;
        this.Y2p = 0;
        this.z2p = 1;
        this.J2p = 0;
        this.Z2p = 0;
        this.eqp = 1;
        var [t, s, i, e] = t;
        this.z2p = 3 * t;
        this.Y2p = 3 * (i - t) - this.z2p;
        this.X2p = 1 - this.z2p - this.Y2p;
        this.eqp = 3 * s;
        this.Z2p = 3 * (e - s) - this.eqp;
        this.J2p = 1 - this.eqp - this.Z2p
    }
    GetCurrentValueInternal(s)
    {

        if (s <= 0) return 0;
        if (1 <= s) return 1;
        let i = s;
        for (let t = 0; t < NEWTON_ITERATIONS; t++)
        {

            var e = ((this.X2p * i + this.Y2p) * i + this.z2p) * i - s;
            if (MathUtils_1.MathUtils.IsNearlyZero(Math.abs(e), MathUtils_1.MathUtils.KindaSmallNumber)) break;
            var h = (3 * this.X2p * i + 2 * this.Y2p) * i + this.z2p;
            i -= e / h
        }
        return ((this.J2p * i + this.Z2p) * i + this.eqp) * i
    }
}
exports.CubicBezierCurve = CubicBezierCurve;
//# sourceMappingURL=CubicBezierCurve.js.map
