"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ScreenUtils = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Global_1 = require("../Global");
class ScreenUtils
{
    static ProjectActorCapsuleToScreenRect(e, r, t, u, s)
    {
        let p = Number.MAX_VALUE;
        _ = Number.MAX_VALUE;
        a = -Number.MAX_VALUE;
        l = -Number.MAX_VALUE;
        (0, puerts_1.$set)(r, p), (0, puerts_1.$set)(t, _), (0, puerts_1.$set)(u, a), (0, puerts_1.$set)(s, l);
        var o = Global_1.Global.CharacterController;
        if (!o) return !1;
        var c = e.ActorLocation;
        i = e.ActorQuat;
        n = new UE.VectorDouble(e.ScaledRadius, e.ScaledRadius, e.ScaledHalfHeight);
        for (let e = 0; e < 8; e++)
        {
            var b = new UE.VectorDouble(0 != (1 & e) ? 1 : -1, 0 != (2 & e) ? 1 : -1, 0 != (4 & e) ? 1 : -1);
            b = c.op_Addition(i.RotateVectorDouble(n.op_Multiply(b)));
            v = (0, puerts_1.$ref)(void 0);
            if (!UE.GameplayStatics.D_ProjectWorldToScreen(o, b, v, !1)) return !1;
            b = (0, puerts_1.$unref)(v);
            p = Math.min(p, b.X);
            _ = Math.min(_, b.Y);
            a = Math.max(a, b.X);
            l = Math.max(l, b.Y)
        }
        return (0, puerts_1.$set)(r, p), (0, puerts_1.$set)(t, _), (0, puerts_1.$set)(u, a), (0, puerts_1.$set)(s, l), !0
    }
}
exports.ScreenUtils = ScreenUtils;
//# sourceMappingURL=ScreenUtils.js.map
