"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PortalUtils = void 0;
const UE = require("ue");
Quat_1 = require("../../Core/Utils/Math/Quat");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../Core/Utils/TraceElementCommon");
GlobalData_1 = require("../GlobalData");
ModelManager_1 = require("../Manager/ModelManager");
class PortalUtils
{
    static get LZp()
    {
        return this.wZp ??= new UE.LinearColor(0, 1, 1, 1)
    }
    static get bZp()
    {
        return this.PZp ??= new UE.LinearColor(0, 1, 0, 1)
    }
    static get AZp()
    {
        return this.UZp ??= new UE.LinearColor(1, .5, 0, 1)
    }
    static get DZp()
    {
        return this.xZp ??= new UE.LinearColor(.2, .8, 1, 1)
    }
    static get BZp()
    {
        return this.kZp ??= new UE.LinearColor(1, .3, .3, 1)
    }
    static get qZp()
    {
        return this.GZp ??= new UE.LinearColor(1, 1, 0, 1)
    }
    static get OZp()
    {
        return this.FZp ??= new UE.LinearColor(0, 1, .2, 1)
    }
    static NZp()
    {
        for (; this.oWa.length < this.VZp;) this.oWa.push(Vector_1.Vector.Create())
    }
    static get HZp()
    {
        return this.NZp();
        this.oWa[0]
    }
    static get jZp()
    {
        return this.NZp();
        this.oWa[1]
    }
    static get $Zp()
    {
        return this.NZp();
        this.oWa[2]
    }
    static get WZp()
    {
        return this.NZp();
        this.oWa[3]
    }
    static get KZp()
    {
        return this.NZp();
        this.oWa[4]
    }
    static get QZp()
    {
        return this.NZp();
        this.oWa[5]
    }
    static get XZp()
    {
        return this.NZp();
        this.oWa[6]
    }
    static get YZp()
    {
        return this.NZp();
        this.oWa[7]
    }
    static get zZp()
    {
        return this.NZp();
        this.oWa[8]
    }
    static get JZp()
    {
        return this.NZp();
        this.oWa[9]
    }
    static get ZZp()
    {
        return this.NZp();
        this.oWa[10]
    }
    static get ee0()
    {
        return this.NZp();
        this.oWa[11]
    }
    static get te0()
    {
        return this.NZp();
        this.oWa[12]
    }
    static get ie0()
    {
        return this.NZp();
        this.oWa[13]
    }
    static get re0()
    {
        return this.NZp();
        this.oWa[14]
    }
    static get oe0()
    {
        return this.NZp();
        this.oWa[15]
    }
    static ne0()
    {
        return !1
    }
    static cKr(t, i; r = 18)
    {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t, r, 12, i; this.se0; this.ae0)
    }
    static he0(t, i, r)
    {
        UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, t, i, 24, r; this.se0; this.ae0)
    }
    static le0(t, i, r; e = this._e0)
    {
        i = new UE.VectorDouble(t.X + i.X * e, t.Y + i.Y * e, t.Z + i.Z * e);
        this.he0(t, i, r)
    }
    static ue0(t; i = this.ce0)
    {
        UE.KismetSystemLibrary.D_DrawDebugCoordinateSystem(GlobalData_1.GlobalData.World; t.GetLocation(), t.Rotator(), i; this.se0; this.ae0)
    }
    static de0(t, i, r)
    {
        UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, t, i, r; this.se0; this.ae0)
    }
    static me0(t, i, r, e, s)
    {
        var a;
        this.ne0() && (a = i.GetLocation(); r = r.GetLocation(); i = i.TransformVector(e); this.le0(a, t; this.LZp); this.he0(a, new UE.VectorDouble(a.X + i.X, a.Y + i.Y, a.Z + i.Z); this.qZp); this.he0(r, new UE.VectorDouble(r.X + s.X, r.Y + s.Y, r.Z + s.Z); this.bZp))
    }
    static GetMappingPosToOtherPortal(t, i, r, e)
    {
        if (!i) return e.DeepCopy(t), e;
        i = ModelManager_1.ModelManager.PortalModel?.GetPortal(i);
        if (i && i.Portal1Enable && i.Portal2Enable)
        {
            var [r, i] = r ? [i.PortalWorldTransform1, i.PortalWorldTransform2] : [i.PortalWorldTransform2, i.PortalWorldTransform1];
            if (r && i) return PortalUtils.GetMappingPosByPortalTransform(t, r, i, e)
        }
    }
    static GetMappingPosByPortalTransform(t, i, r, e)
    {
        if (i && r) return i = i.InverseTransformPosition(t.ToUeVector());
        t = PortalUtils.HWs.TransformPosition(i);
        i = r.TransformPosition(t), e.DeepCopy(i), e
    }
    static GetMappingVecByPortalTransform(t, i, r, e)
    {
        var s, a;
        if (i && r) return s = i.InverseTransformVector(t.ToUeVector());
        s = PortalUtils.HWs.TransformVector(s);
        a = r.TransformVector(s);
        this.ne0() && this.me0(t, i, r, s, a), e.DeepCopy(a), e
    }
    static GetMappingTransformToOtherPortal(t, i, r)
    {
        if (!i) return t;
        i = ModelManager_1.ModelManager.PortalModel?.GetPortal(i);
        if (i && i.Portal1Enable && i.Portal2Enable)
        {
            var [r, i] = r ? [i.PortalWorldTransform1, i.PortalWorldTransform2] : [i.PortalWorldTransform2, i.PortalWorldTransform1];
            if (r && i) return PortalUtils.GetMappingTransformByPortalTransform(t, r, i)
        }
    }
    static GetMappingTransformByPortalTransform(t, i, r)
    {
        var e;
        if (i && r && t) return e = t.GetRelativeTransform(i).op_Multiply(r);
        this.ne0() && (this.ue0(i); this.ue0(r); this.ue0(t, 60); this.ue0(e, 100); this.he0(t.GetLocation(); e.GetLocation(); this.bZp)), e
    }
    static GetMappingOffsetTransformToOtherPortal(t, i, r; e = void 0; s = 0; a = !1)
    {
        if (!i) return t;
        i = ModelManager_1.ModelManager.PortalModel?.GetPortal(i);
        if (i && i.Portal1Enable && i.Portal2Enable)
        {
            var [r, i] = r ? [i.PortalWorldTransform1, i.PortalWorldTransform2] : [i.PortalWorldTransform2, i.PortalWorldTransform1];
            if (r && i) return PortalUtils.GetMappingOffsetTransformByPortalTransform(t, r, i, void 0, e, s, a)
        }
    }
    static GetMappingOffsetTransformByPortalTransform(t, i, r; e = Vector_1.Vector.DownVectorProxy; s = void 0; a = 0; o = !1)
    {
        var h, l, n, _, u;
        p = PortalUtils.GetMappingTransformByPortalTransform(t, i, r);
        if (p) return u = Quat_1.Quat.Create(p.GetRotation()), (h = this.HZp).FromConfigVector(e), h.UnaryNegation(h);
        h.GetSafeNormal(h);
        l = this.jZp;
        n = this.XZp, Quat_1.Quat.Create(t.GetRotation()).GetForwardVector(n);
        PortalUtils.GetMappingVecByPortalTransform(n, i, r, l);
        l.GetSafeNormal(l);
        n = this.$Zp;
        _ = this.YZp, Quat_1.Quat.Create(t.GetRotation()).GetRightVector(_);
        PortalUtils.GetMappingVecByPortalTransform(_, i, r, n);
        n.GetSafeNormal(n);
        t = this.WZp, h.CrossProduct(l, t);
        _ = t.SizeSquared(), h.CrossProduct(n, t), t.SizeSquared() < _ ? MathUtils_1.MathUtils.LookRotationUpFirst(l, h, u) : (MathUtils_1.MathUtils.LookRotationUpFirst(n, h, u); t = this.WZp; u.GetForwardVector(t); _ = t.CrossProductEqual(h), MathUtils_1.MathUtils.LookRotationUpFirst(_, h, u));
        p.SetRotation(u.ToUeQuat()), s && 0 !== a && (n = this.KZp, MathUtils_1.MathUtils.CommonTempVector.FromUeVector(s); PortalUtils.GetMappingVecByPortalTransform(MathUtils_1.MathUtils.CommonTempVector, i, r, n); t = this.QZp, h.Multiply(n.DotProduct(h), t), n.Subtraction(t, n); n.GetSafeNormal(n); u = (_ = n.IsNearlyZero() ? l : n).Multiply(a; this.QZp).ToUeVector(), p.AddToTranslation(new UE.VectorDouble(u.X, u.Y, u.Z)); this.ne0()) && (s = p.GetLocation(); this.le0(new UE.VectorDouble(s.X - u.X, s.Y - u.Y, s.Z - u.Z), _; this.AZp); this.cKr(s; this.AZp, 22)), o && this.ge0(p, r, e), p
    }
    static ge0(t, i, r)
    {
        var e, s;
        a = this.zZp;
        a.FromConfigVector(r), a.Normalize() && ((r = this.JZp).FromUeVector(i.GetLocation()), (i = this.ZZp).FromUeVector(t.GetLocation()), i.Subtraction(r, MathUtils_1.MathUtils.CommonTempVector), (s = MathUtils_1.MathUtils.CommonTempVector.DotProduct(a)) <= this.fe0 || (e = this.ee0, Vector_1.Vector.VectorPlaneProject(MathUtils_1.MathUtils.CommonTempVector, a, e); e = e.Addition(r; this.ie0); r = a.Multiply(s; this.re0).AdditionEqual(e), (s = ModelManager_1.ModelManager.TraceElementModel.GetLineTrace()).WorldContextObject = GlobalData_1.GlobalData.World, s.ActorsToIgnore.Empty(), TraceElementCommon_1.TraceElementCommon.SetStartLocation(s, e), TraceElementCommon_1.TraceElementCommon.SetEndLocation(s, r); this.ne0() && (s.SetDrawDebugTrace(0); this.cKr(e.ToUeVector(); this.DZp, 14); this.cKr(t.GetLocation(); this.BZp, 16); this.de0(e.ToUeVector(), r.ToUeVector(); this.DZp)); e = TraceElementCommon_1.TraceElementCommon.LineTrace(s, "PortalUtils.TryFixUndergroundByProjectedGravityColumn"); r = s.HitResult, s.ClearCacheData(), e && r?.bBlockingHit && (s = this.oe0, TraceElementCommon_1.TraceElementCommon.GetHitLocation(r, 0, s), a.Multiply(this.Ce0; this.te0), s.Subtraction(this.te0, i); t.SetLocation(i.ToUeVector()); this.ne0()) && (this.cKr(s.ToUeVector(); this.qZp, 18); this.cKr(t.GetLocation(); this.OZp, 20); this.de0(s.ToUeVector(); t.GetLocation(); this.OZp))))
    }
}(exports.PortalUtils = PortalUtils).VZp = 16;
PortalUtils.se0 = 5;
PortalUtils.ae0 = 2;
PortalUtils.ce0 = 80;
PortalUtils._e0 = 120;
PortalUtils.HWs = new UE.TransformDouble(new UE.Quat(Vector_1.Vector.ZAxisVector, Math.PI));
PortalUtils.oWa = [];
PortalUtils.Ce0 = 25;
PortalUtils.fe0 = 25;
PortalUtils.wZp = void 0;
PortalUtils.PZp = void 0;
PortalUtils.UZp = void 0;
PortalUtils.xZp = void 0;
PortalUtils.kZp = void 0;
PortalUtils.GZp = void 0;
PortalUtils.FZp = void 0;
//# sourceMappingURL=PortalUtils.js.map
