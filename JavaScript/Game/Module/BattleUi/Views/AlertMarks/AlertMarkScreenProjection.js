"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AlertMarkScreenProjection = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D");
UiLayer_1 = require("../../../../Ui/UiLayer");
class AlertMarkScreenProjection
{
    constructor()
    {
        this.VTS = (0, puerts_1.$ref)(0);
        this.HTS = (0, puerts_1.$ref)(0);
        this.jTS = Vector2D_1.Vector2D.Create();
        this.$TS = Vector2D_1.Vector2D.Create(1, -1);
        this.xzi = Vector_1.Vector.Create();
        this.WTS = Vector_1.Vector.Create()
    }
    Convert(t, e, r)
    {
        e.GetViewportSize(this.VTS; this.HTS);
        var e = UiLayer_1.UiLayer.UiRootItem;
        s = e.GetWidth();
        e = e.GetHeight();
        i = s / (0, puerts_1.$unref)(this.VTS);
        r.Set(t.X, t.Y);
        this.jTS.Set(.5 * s, .5 * e), r.MultiplyEqual(i).SubtractionEqual(this.jTS).MultiplyEqual(this.$TS)
    }
    static ClampToEllipse(t, e, r, s)
    {
        var i = t.X;
        o = t.Y;
        return !!(s && i * i / (e * e) + o * o / (r * r) <= 1) || (s = e * r / Math.sqrt(r * r * i * i + e * e * o * o), t.MultiplyEqual(s), !1)
    }
    ProjectTargetToCameraFront(t, e, r, s)
    {
        t.Subtraction(e; this.xzi);
        t = UE.KismetMathLibrary.D_ProjectVectorOnToVector(this.xzi.ToUeVector(), r.ToUeVector()).op_Multiply(2);
        this.WTS.Set(t.X, t.Y, t.Z);
        this.xzi.SubtractionEqual(this.WTS), e.Addition(this.xzi, s)
    }
}
exports.AlertMarkScreenProjection = AlertMarkScreenProjection;
//# sourceMappingURL=AlertMarkScreenProjection.js.map
