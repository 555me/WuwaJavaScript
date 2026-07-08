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
BaseDragModeStrategy_1 = require("../../../LevelGamePlay/SplineConstrainedDrag/BaseDragModeStrategy");
class ProjectedDragModeStrategy extends BaseDragModeStrategy_1.BaseDragModeStrategy
{
    constructor()
    {
        super(...arguments);
        this.Mode = 1;
        this.$m0 = 20;
        this.Wm0 = .1;
        this.Km0 = 1;
        this.wIv = .2;
        this.Qm0 = new UE.Vector2D;
        this.Xm0 = new UE.Vector2D;
        this.Ym0 = new UE.Vector2D
    }
    BeginDrag()
    {
        super.BeginDrag();
        var t = this.Host;
        t && t.SnapToSpline()
    }
    SetCurrentScreenPosition(t)
    {}
    ApplyScreenDelta(t)
    {
        var e;
        r = this.Host;
        r && (e = r.GetCurrentDistanceAlongSpline(); t = this.zm0(t, e), MathUtils_1.MathUtils.IsNearlyZero(t) || r.SetDistanceAlongSpline(e + t))
    }
    zm0(t, e)
    {
        if (!Global_1.Global.CharacterController?.IsValid()) return 0;
        var r = this.Host;
        if (!r) return 0;
        r = r.GetConstraintSpline();
        if (!r?.IsValid()) return 0;
        var s = r.GetSplineLength();
        i = Math.max(1; this.$m0);
        a = MathUtils_1.MathUtils.Clamp(e - i, 0, s);
        e = MathUtils_1.MathUtils.Clamp(e + i, 0, s);
        i = e - a;
        if (i < MathCommon_1.MathCommon.KindaSmallNumber) return 0;
        s = r.D_GetLocationAtDistanceAlongSpline(a, 1);
        a = r.D_GetLocationAtDistanceAlongSpline(e, 1);
        r = (0, puerts_1.$ref)(this.Qm0);
        e = (0, puerts_1.$ref)(this.Xm0);
        if (!UE.GameplayStatics.D_ProjectWorldToScreen(Global_1.Global.CharacterController, s, r, !1)) return 0;
        if (!UE.GameplayStatics.D_ProjectWorldToScreen(Global_1.Global.CharacterController, a, e, !1)) return 0;
        this.Qm0 = (0, puerts_1.$unref)(r);
        this.Xm0 = (0, puerts_1.$unref)(e);
        s = this.Xm0.op_Subtraction(this.Qm0);
        a = s.Size();
        if (a < this.Wm0) return 0;
        this.Ym0.Set(t.X, t.Y);
        r = this.Ym0.Size();
        return r < MathCommon_1.MathCommon.KindaSmallNumber || (e = s.op_Division(a); t = UE.Vector2D.DotProduct(this.Ym0, e), Math.abs(t) / r < this.wIv) ? 0 : t * (i / a) * this.Km0
    }
}
exports.ProjectedDragModeStrategy = ProjectedDragModeStrategy;
//# sourceMappingURL=ProjectedDragModeStrategy.js.map
