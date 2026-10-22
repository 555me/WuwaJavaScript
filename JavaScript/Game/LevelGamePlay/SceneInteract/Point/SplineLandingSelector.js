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
        var _ = this.jPS(i);
        this.vRM.DeepCopy(i.CurrentRoleLocation);
        this.vRM.SubtractionEqual(i.CameraLocation);
        let c = this.vRM.Normalize();
        return c && (Vector_1.Vector.CrossProduct(this.vRM, _; this.WPS); c = this.WPS.Normalize());
        this.KPS = 0;
        this.QPS(t, n, c, i, a, s);
        this.XPS(e, r)
    }
    static QPS(e, i, r, a, s, n)
    {
        var _ = void 0 !== s && void 0 !== n;
        c = Math.max(MIN_SAMPLE_STEP, i / MAX_SAMPLE_COUNT);
        let h = 0;
        l = !1;
        for (let t = 0;; t += c)
        {
            var o, S;
            d = Math.min(t, i);
            u = (_ ? (o = e.D_GetLocationAtDistanceAlongSpline(d, 0); this.YPS.FromUeVector(o), n.RotateVector(this.YPS; this.zPS); this.zPS.AdditionEqual(s)) : (o = e.D_GetLocationAtDistanceAlongSpline(d, 1); this.zPS.FromUeVector(o)); this.JPS());
            if (!u) break;
            if (u.Location.DeepCopy(this.zPS); u.DistToPlayer = Vector_1.Vector.Dist(u.Location, a.CurrentRoleLocation), r && (this.ZPS.DeepCopy(this.zPS); this.ZPS.SubtractionEqual(a.CameraLocation); S = Vector_1.Vector.DotProduct(this.ZPS; this.WPS), Math.abs(S) <= PLANE_HIT_EPSILON ? u.IsPlaneHit = !0 : l && h * S < 0 && this.eAS(h, S, a); h = S; this.tAS.DeepCopy(this.zPS); l = !0), i <= d) break
        }
    }
    static eAS(t, e, i)
    {
        var r = this.JPS();
        r && (t = t / (t - e); this.zPS.Subtraction(this.tAS; this.Q_y); this.Q_y.Multiply(t; this.Q_y); this.tAS.Addition(this.Q_y, r.Location); r.IsPlaneHit = !0; r.DistToPlayer = Vector_1.Vector.Dist(r.Location, i.CurrentRoleLocation))
    }
    static XPS(t, e)
    {
        var i = SceneInteractDebugDraw_1.SceneInteractDebugDraw.Enabled;
        let r = 0;
        for (let t = 0; t < this.KPS; t++) this.iAS[t].IsPlaneHit && r++;
        var a = 0 < r;
        let s = void 0;
        for (let t = 0; t < this.KPS; t++)
        {
            var n = this.iAS[t];
            i && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSplineLandingCandidate(n.Location, n.IsPlaneHit), a && !n.IsPlaneHit || s && !this.rAS(n, s) || (s = n)
        }
        return !!s && (e.DeepCopy(s.Location), i && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSplineLandingResult(t, s.Location, s.IsPlaneHit, s.DistToPlayer; this.KPS, r), !0)
    }
    static rAS(t, e)
    {
        return t.DistToPlayer < e.DistToPlayer - PLAYER_DIST_TOLERANCE || !(e.DistToPlayer < t.DistToPlayer - PLAYER_DIST_TOLERANCE) && this.oAS(t) < this.oAS(e)
    }
    static oAS(t)
    {
        return void 0 === t.ScreenCenterDistSq && (t.ScreenCenterDistSq = this.nAS(t.Location)), t.ScreenCenterDistSq
    }
    static nAS(t)
    {
        var e;
        i = Global_1.Global.CharacterController;
        return i && UE.GameplayStatics.D_ProjectWorldToScreen(i, t.ToUeVector(); this.z0f, !1) ? (i = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World), (e = (t = (0, puerts_1.$unref)(this.z0f)).X - .5 * i.X) * e + (e = t.Y - .5 * i.Y) * e) : Number.MAX_VALUE
    }
    static JPS()
    {
        if (!(this.KPS >= MAX_CANDIDATE_COUNT))
        {
            let t = this.iAS[this.KPS];
            return t || (t = new LandingCandidate; this.iAS[this.KPS] = t);
            this.KPS++;
            t.IsPlaneHit = !1;
            t.DistToPlayer = 0;
            t.ScreenCenterDistSq = void 0, t
        }
    }
    static jPS(t)
    {
        t = t.CurrentRoleEntityHandle?.Entity?.GetComponent(1);
        return GravityUtils_1.GravityUtils.GetGravityDirectForActor(t)
    }
}(exports.SplineLandingSelector = SplineLandingSelector).vRM = Vector_1.Vector.Create();
SplineLandingSelector.WPS = Vector_1.Vector.Create();
SplineLandingSelector.zPS = Vector_1.Vector.Create();
SplineLandingSelector.YPS = Vector_1.Vector.Create();
SplineLandingSelector.tAS = Vector_1.Vector.Create();
SplineLandingSelector.ZPS = Vector_1.Vector.Create();
SplineLandingSelector.Q_y = Vector_1.Vector.Create();
SplineLandingSelector.z0f = (0, puerts_1.$ref)(new UE.Vector2D(0, 0));
SplineLandingSelector.iAS = [];
SplineLandingSelector.KPS = 0;
//# sourceMappingURL=SplineLandingSelector.js.map
