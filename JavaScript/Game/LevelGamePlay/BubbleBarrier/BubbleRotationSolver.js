"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BubbleRotationSolver = void 0;
const CommonDefine_1 = require("../../../Core/Define/CommonDefine");
MathCommon_1 = require("../../../Core/Utils/Math/MathCommon");
class BubbleRotationSolver
{
    constructor()
    {
        this.XrS = 0;
        this.YrS = 0;
        this.zrS = 0;
        this.JrS = 0;
        this.ZrS = 0;
        this.eoS = 1;
        this.toS = 0;
        this.r1t = 1;
        this.ZRf = 0;
        this.ioS = !1
    }
    get PivotX()
    {
        return this.XrS
    }
    get PivotY()
    {
        return this.YrS
    }
    get PivotZ()
    {
        return this.zrS
    }
    get AxisX()
    {
        return this.JrS
    }
    get AxisY()
    {
        return this.ZrS
    }
    get AxisZ()
    {
        return this.eoS
    }
    get IsFinished()
    {
        return !this.ioS
    }
    Start(t, i, s, e, h, r, o, n, u, m, a)
    {
        var e = e - t;
        h = h - i;
        r = r - s;
        l = h * u - r * n;
        r = r * o - e * u;
        u = e * n - h * o;
        e = Math.sqrt(l * l + r * r + u * u);
        return !(e < MathCommon_1.MathCommon.KindaSmallNumber) && (l *= n = 1 / e, r *= n, u *= n; this.XrS = t; this.YrS = i; this.zrS = s; this.JrS = l; this.ZrS = r; this.eoS = u; this.toS = m; this.r1t = 0 < a ? a : 1; this.ZRf = 0; this.ioS = !0)
    }
    Tick(t)
    {
        this.ZRf += t;
        let i = this.ZRf / this.r1t;
        1 <= i && (i = 1; this.ioS = !1);
        t = i * i * (CommonDefine_1.THREE - 2 * i);
        return this.toS * t
    }
}
exports.BubbleRotationSolver = BubbleRotationSolver;
//# sourceMappingURL=BubbleRotationSolver.js.map
