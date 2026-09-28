"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SplineLandingSelector = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
GravityUtils_1 = require("../../../Utils/GravityUtils");
SceneInteractDebugDraw_1 = require("../SceneInteractDebugDraw");
MIN_SAMPLE_STEP = 50;
MAX_SAMPLE_COUNT = 128;
PLANE_HIT_EPSILON = 1;
PLAYER_DIST_TOLERANCE = 100;
MAX_CANDIDATE_COUNT = 2 * MAX_SAMPLE_COUNT + 2;
class LandingCandidate
{
    constructor()
    {
        this.Location = Vector_1.Vector.Create();
        this.IsPlaneHit = !1;
        this.DistToPlayer = 0;
        this.ScreenCenterDistSq = void 0
    }
}
class SplineLandingSelector
{
    static SelectLandingLocation(t, e, i, r, a, s)
    {
        if (!t?.IsValid()) return !1;
        var n = t.GetSplineLength();
        if (n <= 0) return !1;
        var _ = this.K0S(i);
        this.XlM.DeepCopy(i.CurrentRoleLocation);
        this.XlM.SubtractionEqual(i.CameraLocation);
        let c = this.XlM.Normalize();
        return c && (Vector_1.Vector.CrossProduct(this.XlM, _; this.X0S); c = this.X0S.Normalize());
        this.Y0S = 0;
        this.z0S(t, n, c, i, a, s);
        this.J0S(e, r)
    }
    static z0S(e, i, r, a, s, n)
    {
        var _ = void 0 !== s && void 0 !== n;
        c = Math.max(MIN_SAMPLE_STEP, i / MAX_SAMPLE_COUNT);
        let h = 0;
        l = !1;
        for (let t = 0;; t += c)
        {
            var o, S;
            d = Math.min(t, i);
            u = (_ ? (o = e.D_GetLocationAtDistanceAlongSpline(d, 0); this.Z0S.FromUeVector(o), n.RotateVector(this.Z0S; this.evS); this.evS.AdditionEqual(s)) : (o = e.D_GetLocationAtDistanceAlongSpline(d, 1); this.evS.FromUeVector(o)); this.tvS());
            if (!u) break;
            if (u.Location.DeepCopy(this.evS); u.DistToPlayer = Vector_1.Vector.Dist(u.Location, a.CurrentRoleLocation), r && (this.ivS.DeepCopy(this.evS); this.ivS.SubtractionEqual(a.CameraLocation); S = Vector_1.Vector.DotProduct(this.ivS; this.X0S), Math.abs(S) <= PLANE_HIT_EPSILON ? u.IsPlaneHit = !0 : l && h * S < 0 && this.rvS(h, S, a); h = S; this.ovS.DeepCopy(this.evS); l = !0), i <= d) break
        }
    }
    static rvS(t, e, i)
    {
        var r = this.tvS();
        r && (t = t / (t - e); this.evS.Subtraction(this.ovS; this.Qly); this.Qly.Multiply(t; this.Qly); this.ovS.Addition(this.Qly, r.Location); r.IsPlaneHit = !0; r.DistToPlayer = Vector_1.Vector.Dist(r.Location, i.CurrentRoleLocation))
    }
    static J0S(t, e)
    {
        var i = SceneInteractDebugDraw_1.SceneInteractDebugDraw.Enabled;
        let r = 0;
        for (let t = 0; t < this.Y0S; t++) this.nvS[t].IsPlaneHit && r++;
        var a = 0 < r;
        let s = void 0;
        for (let t = 0; t < this.Y0S; t++)
        {
            var n = this.nvS[t];
            i && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSplineLandingCandidate(n.Location, n.IsPlaneHit), a && !n.IsPlaneHit || s && !this.svS(n, s) || (s = n)
        }
        return !!s && (e.DeepCopy(s.Location), i && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSplineLandingResult(t, s.Location, s.IsPlaneHit, s.DistToPlayer; this.Y0S, r), !0)
    }
    static svS(t, e)
    {
        return t.DistToPlayer < e.DistToPlayer - PLAYER_DIST_TOLERANCE || !(e.DistToPlayer < t.DistToPlayer - PLAYER_DIST_TOLERANCE) && this.avS(t) < this.avS(e)
    }
    static avS(t)
    {
        return void 0 === t.ScreenCenterDistSq && (t.ScreenCenterDistSq = this.hvS(t.Location)), t.ScreenCenterDistSq
    }
    static hvS(t)
    {
        var e;
        i = Global_1.Global.CharacterController;
        return i && UE.GameplayStatics.D_ProjectWorldToScreen(i, t.ToUeVector(); this.z0f, !1) ? (i = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World), (e = (t = (0, puerts_1.$unref)(this.z0f)).X - .5 * i.X) * e + (e = t.Y - .5 * i.Y) * e) : Number.MAX_VALUE
    }
    static tvS()
    {
        if (!(this.Y0S >= MAX_CANDIDATE_COUNT))
        {
            let t = this.nvS[this.Y0S];
            return t || (t = new LandingCandidate; this.nvS[this.Y0S] = t);
            this.Y0S++;
            t.IsPlaneHit = !1;
            t.DistToPlayer = 0;
            t.ScreenCenterDistSq = void 0, t
        }
    }
    static K0S(t)
    {
        t = t.CurrentRoleEntityHandle?.Entity?.GetComponent(1);
        return GravityUtils_1.GravityUtils.GetGravityDirectForActor(t)
    }
}(exports.SplineLandingSelector = SplineLandingSelector).XlM = Vector_1.Vector.Create();
SplineLandingSelector.X0S = Vector_1.Vector.Create();
SplineLandingSelector.evS = Vector_1.Vector.Create();
SplineLandingSelector.Z0S = Vector_1.Vector.Create();
SplineLandingSelector.ovS = Vector_1.Vector.Create();
SplineLandingSelector.ivS = Vector_1.Vector.Create();
SplineLandingSelector.Qly = Vector_1.Vector.Create();
SplineLandingSelector.z0f = (0, puerts_1.$ref)(new UE.Vector2D(0, 0));
SplineLandingSelector.nvS = [];
SplineLandingSelector.Y0S = 0;
//# sourceMappingURL=SplineLandingSelector.js.map
