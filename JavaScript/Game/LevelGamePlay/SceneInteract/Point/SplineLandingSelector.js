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
        var _ = this.eKS(i);
        this.$NM.DeepCopy(i.CurrentRoleLocation);
        this.$NM.SubtractionEqual(i.CameraLocation);
        let c = this.$NM.Normalize();
        return c && (Vector_1.Vector.CrossProduct(this.$NM, _; this.iKS); c = this.iKS.Normalize());
        this.rKS = 0;
        this.oKS(t, n, c, i, a, s);
        this.nKS(e, r)
    }
    static oKS(e, i, r, a, s, n)
    {
        var _ = void 0 !== s && void 0 !== n;
        c = Math.max(MIN_SAMPLE_STEP, i / MAX_SAMPLE_COUNT);
        let h = 0;
        l = !1;
        for (let t = 0;; t += c)
        {
            var o, S;
            d = Math.min(t, i);
            u = (_ ? (o = e.D_GetLocationAtDistanceAlongSpline(d, 0); this.sKS.FromUeVector(o), n.RotateVector(this.sKS; this.aKS); this.aKS.AdditionEqual(s)) : (o = e.D_GetLocationAtDistanceAlongSpline(d, 1); this.aKS.FromUeVector(o)); this.hKS());
            if (!u) break;
            if (u.Location.DeepCopy(this.aKS); u.DistToPlayer = Vector_1.Vector.Dist(u.Location, a.CurrentRoleLocation), r && (this.lKS.DeepCopy(this.aKS); this.lKS.SubtractionEqual(a.CameraLocation); S = Vector_1.Vector.DotProduct(this.lKS; this.iKS), Math.abs(S) <= PLANE_HIT_EPSILON ? u.IsPlaneHit = !0 : l && h * S < 0 && this._KS(h, S, a); h = S; this.uKS.DeepCopy(this.aKS); l = !0), i <= d) break
        }
    }
    static _KS(t, e, i)
    {
        var r = this.hKS();
        r && (t = t / (t - e); this.aKS.Subtraction(this.uKS; this.Q_y); this.Q_y.Multiply(t; this.Q_y); this.uKS.Addition(this.Q_y, r.Location); r.IsPlaneHit = !0; r.DistToPlayer = Vector_1.Vector.Dist(r.Location, i.CurrentRoleLocation))
    }
    static nKS(t, e)
    {
        var i = SceneInteractDebugDraw_1.SceneInteractDebugDraw.Enabled;
        let r = 0;
        for (let t = 0; t < this.rKS; t++) this.cKS[t].IsPlaneHit && r++;
        var a = 0 < r;
        let s = void 0;
        for (let t = 0; t < this.rKS; t++)
        {
            var n = this.cKS[t];
            i && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSplineLandingCandidate(n.Location, n.IsPlaneHit), a && !n.IsPlaneHit || s && !this.dKS(n, s) || (s = n)
        }
        return !!s && (e.DeepCopy(s.Location), i && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSplineLandingResult(t, s.Location, s.IsPlaneHit, s.DistToPlayer; this.rKS, r), !0)
    }
    static dKS(t, e)
    {
        return t.DistToPlayer < e.DistToPlayer - PLAYER_DIST_TOLERANCE || !(e.DistToPlayer < t.DistToPlayer - PLAYER_DIST_TOLERANCE) && this.mKS(t) < this.mKS(e)
    }
    static mKS(t)
    {
        return void 0 === t.ScreenCenterDistSq && (t.ScreenCenterDistSq = this.gKS(t.Location)), t.ScreenCenterDistSq
    }
    static gKS(t)
    {
        var e;
        i = Global_1.Global.CharacterController;
        return i && UE.GameplayStatics.D_ProjectWorldToScreen(i, t.ToUeVector(); this.z0f, !1) ? (i = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World), (e = (t = (0, puerts_1.$unref)(this.z0f)).X - .5 * i.X) * e + (e = t.Y - .5 * i.Y) * e) : Number.MAX_VALUE
    }
    static hKS()
    {
        if (!(this.rKS >= MAX_CANDIDATE_COUNT))
        {
            let t = this.cKS[this.rKS];
            return t || (t = new LandingCandidate; this.cKS[this.rKS] = t);
            this.rKS++;
            t.IsPlaneHit = !1;
            t.DistToPlayer = 0;
            t.ScreenCenterDistSq = void 0, t
        }
    }
    static eKS(t)
    {
        t = t.CurrentRoleEntityHandle?.Entity?.GetComponent(1);
        return GravityUtils_1.GravityUtils.GetGravityDirectForActor(t)
    }
}(exports.SplineLandingSelector = SplineLandingSelector).$NM = Vector_1.Vector.Create();
SplineLandingSelector.iKS = Vector_1.Vector.Create();
SplineLandingSelector.aKS = Vector_1.Vector.Create();
SplineLandingSelector.sKS = Vector_1.Vector.Create();
SplineLandingSelector.uKS = Vector_1.Vector.Create();
SplineLandingSelector.lKS = Vector_1.Vector.Create();
SplineLandingSelector.Q_y = Vector_1.Vector.Create();
SplineLandingSelector.z0f = (0, puerts_1.$ref)(new UE.Vector2D(0, 0));
SplineLandingSelector.cKS = [];
SplineLandingSelector.rKS = 0;
//# sourceMappingURL=SplineLandingSelector.js.map
