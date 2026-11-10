"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpherePullPoint = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
GravityUtils_1 = require("../../../../../Utils/GravityUtils");
BulletConstant_1 = require("../../../../Bullet/BulletConstant");
MIN_PULL_DISTANCE = .001;
class SpherePullPoint
{
    constructor()
    {
        this.OutLocation = Vector_1.Vector.Create();
        this.Epy = Vector_1.Vector.Create();
        this.Hte = void 0;
        this.WI = !1;
        this.J7o = 0;
        this.H6 = 0
    }
    GetEnable()
    {
        return this.WI
    }
    Begin(t, e)
    {
        this.J7o = t;
        this.Hte = e;
        this.WI = !0;
        this.H6 = 0
    }
    Advance(t, e)
    {
        var i, l;
        !this.Hte || this.H6 >= this.J7o || (this.Ipy(e; this.Epy); i = 0 < this.J7o ? this.H6 / this.J7o : 1; l = 0 < this.J7o ? t / this.J7o : 0; e = MathUtils_1.MathUtils.Clamp(e.Curve.GetOffsetRate(i, l), 0, 1), BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 21, "BulletLogicSpherePull 计算位置3", ["ElapsedTime";
this.H6], ["MoveTime";
this.J7o], ["key", i], ["deltaKey", l], ["alpha", e]), Vector_1.Vector.Lerp(this.Hte.ActorLocationProxy; this.Epy, e; this.OutLocation); this.Hte.SetActorLocation(this.OutLocation.ToUeVector(), "移动.球体牵引", !0); this.H6 += t)
    }
    Ipy(t, e)
    {
        var i = this.Hte;
        l = i.ActorLocationProxy;
        o = SpherePullPoint.j_y;
        h = (o.DeepCopy(t.Center), SpherePullPoint.Tpy);
        r = (h.DeepCopy(t.GravityDirection), i.DefaultRadius);
        i = i.DefaultHalfHeight;
        s = Math.max(0, i - r);
        s = (h.Multiply(s, SpherePullPoint.s_e), l.Subtraction(SpherePullPoint.s_e, SpherePullPoint.Rpy), SpherePullPoint.Rpy.Subtraction(o, SpherePullPoint.wpy).Size());
        u = (l.Addition(SpherePullPoint.s_e, SpherePullPoint.Rpy), SpherePullPoint.Rpy.Subtraction(o, SpherePullPoint.wpy).Size());
        s = (e.DeepCopy(l), Math.max(s, u) + r - t.Radius);
        s = (0 < s && (r = (u = o.Subtraction(l, SpherePullPoint.MZv)).Size()) > MIN_PULL_DISTANCE && (o = Math.min(s, r), u.Multiply(o / r, u), e.Addition(u, e)), BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 21, "BulletLogicSpherePull 计算位置", ["Entity";
this.Hte.Actor.GetName()], ["actorPos", l], ["out", e]), GravityUtils_1.GravityUtils.GetZnInGravity(h, e) - i);
        s < t.GroundHeight && (GravityUtils_1.GravityUtils.AddZnInGravity(h, e, t.GroundHeight - s), BulletConstant_1.BulletConstant.OpenMoveLog) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 21, "BulletLogicSpherePull 计算位置2", ["out", e])
    }
    OnEnd()
    {
        this.WI = !1;
        this.Hte = void 0
    }
    ClearObject()
    {
        return this.J7o = 0;
        this.WI = !1;
        this.H6 = 0, !(this.Hte = void 0)
    }
}(exports.SpherePullPoint = SpherePullPoint).j_y = Vector_1.Vector.Create();
SpherePullPoint.Tpy = Vector_1.Vector.Create();
SpherePullPoint.s_e = Vector_1.Vector.Create();
SpherePullPoint.Rpy = Vector_1.Vector.Create();
SpherePullPoint.wpy = Vector_1.Vector.Create();
SpherePullPoint.MZv = Vector_1.Vector.Create();
//# sourceMappingURL=SpherePullPoint.js.map
