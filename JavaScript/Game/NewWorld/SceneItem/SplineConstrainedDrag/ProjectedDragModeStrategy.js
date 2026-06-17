"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ProjectedDragModeStrategy = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
Global_1 = require("../../../Global");
class ProjectedDragModeStrategy
{
    constructor()
    {
        this.Mode = 1;
        this.fm0 = void 0;
        this.$m0 = 20;
        this.Wm0 = 6;
        this.Km0 = 1;
        this.Qm0 = new UE.Vector2D;
        this.Xm0 = new UE.Vector2D;
        this.Ym0 = new UE.Vector2D
    }
    OnActivate(t)
    {
        this.fm0 = t
    }
    OnDeactivate()
    {}
    BeginDrag()
    {
        var t = this.fm0;
        t && t.SnapToSpline()
    }
    SetCurrentScreenPosition(t)
    {}
    ApplyScreenDelta(t)
    {
        var e;
        r = this.fm0;
        r && (e = r.GetCurrentDistanceAlongSpline(); t = this.zm0(t, e), MathUtils_1.MathUtils.IsNearlyZero(t) || r.SetDistanceAlongSpline(e + t))
    }
    EndDrag()
    {}
    zm0(t, e)
    {
        if (!Global_1.Global.CharacterController?.IsValid()) return 0;
        var r = this.fm0;
        if (!r) return 0;
        r = r.GetConstraintSpline();
        if (!r?.IsValid()) return 0;
        var i = r.GetSplineLength();
        s = Math.max(1; this.$m0);
        a = MathUtils_1.MathUtils.Clamp(e - s, 0, i);
        e = MathUtils_1.MathUtils.Clamp(e + s, 0, i);
        s = e - a;
        if (s < MathCommon_1.MathCommon.KindaSmallNumber) return 0;
        i = r.D_GetLocationAtDistanceAlongSpline(a, 1);
        a = r.D_GetLocationAtDistanceAlongSpline(e, 1);
        r = (0, puerts_1.$ref)(this.Qm0);
        e = (0, puerts_1.$ref)(this.Xm0);
        if (!UE.GameplayStatics.D_ProjectWorldToScreen(Global_1.Global.CharacterController, i, r, !1)) return 0;
        if (!UE.GameplayStatics.D_ProjectWorldToScreen(Global_1.Global.CharacterController, a, e, !1)) return 0;
        this.Qm0 = (0, puerts_1.$unref)(r);
        this.Xm0 = (0, puerts_1.$unref)(e);
        i = this.Xm0.op_Subtraction(this.Qm0);
        a = i.Size();
        if (a < this.Wm0) return 0;
        this.Ym0.Set(t.X, t.Y);
        r = i.op_Division(a);
        return UE.Vector2D.DotProduct(this.Ym0, r) * (s / a) * this.Km0
    }
}
exports.ProjectedDragModeStrategy = ProjectedDragModeStrategy;
//# sourceMappingURL=ProjectedDragModeStrategy.js.map
