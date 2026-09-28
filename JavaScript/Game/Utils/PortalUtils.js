"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PortalUtils = exports.PortalCapturePerformanceConfig = exports.PortalPlatformCaptureConfig = exports.EPortalPlatform = exports.EPortalCaptureLevel = void 0;
const UE = require("ue");
Info_1 = require("../../Core/Common/Info");
MathCommon_1 = require("../../Core/Utils/Math/MathCommon");
Quat_1 = require("../../Core/Utils/Math/Quat");
Transform_1 = require("../../Core/Utils/Math/Transform");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../Core/Utils/TraceElementCommon");
GlobalData_1 = require("../GlobalData");
ModelManager_1 = require("../Manager/ModelManager");
var EPortalCaptureLevel, EPortalPlatform;
! function (t)
{
    t[t.VeryLow = -1] = "VeryLow";
    t[t.Low = 0] = "Low";
    t[t.Mid = 1] = "Mid";
    t[t.High = 2] = "High"
}(EPortalCaptureLevel = exports.EPortalCaptureLevel || (exports.EPortalCaptureLevel = {})),
function (t)
{
    t[t.Pc = 0] = "Pc";
    t[t.Mobile = 1] = "Mobile"
}(EPortalPlatform = exports.EPortalPlatform || (exports.EPortalPlatform = {}));
class PortalPlatformCaptureConfig
{
    constructor(t, r)
    {
        this.CaptureParams = t;
        this.LevelMinDist = r
    }
}
exports.PortalPlatformCaptureConfig = PortalPlatformCaptureConfig;
class PortalCapturePerformanceConfig
{
    constructor(t, r)
    {
        this.Pc = t;
        this.Mobile = r
    }
}
const DefaultPortalCapturePerformanceConfig = new(exports.PortalCapturePerformanceConfig = PortalCapturePerformanceConfig)(new PortalPlatformCaptureConfig(new Map([[EPortalCaptureLevel.VeryLow, new UE.SceneCaptureComponent2DParams(1e6, 64, 1, 1, 2e3, !1, !1, !1, !0)], [EPortalCaptureLevel.Low, new UE.SceneCaptureComponent2DParams(.03333299979567528, 256, 1, 1, 2e3, !0, !1, !1, !0)], [EPortalCaptureLevel.Mid, new UE.SceneCaptureComponent2DParams(.03333299979567528, 512, 1, 1, 2e3, !0, !1, !1, !0)], [EPortalCaptureLevel.High, new UE.SceneCaptureComponent2DParams(.016666999086737633, 1024, 1, 1, 2e3, !0, !1, !1, !0)]]), new Map([[EPortalCaptureLevel.VeryLow, 3e3], [EPortalCaptureLevel.Low, 1500], [EPortalCaptureLevel.Mid, 500]])), new PortalPlatformCaptureConfig(new Map([[EPortalCaptureLevel.VeryLow, new UE.SceneCaptureComponent2DParams(1e6, 64, 1, 1, 2e3, !1, !1, !1, !1)], [EPortalCaptureLevel.Low, new UE.SceneCaptureComponent2DParams(.06666699796915054, 128, 1, 1, 2e3, !0, !1, !1, !1)], [EPortalCaptureLevel.Mid, new UE.SceneCaptureComponent2DParams(.06666699796915054, 256, 1, 1, 2e3, !0, !1, !1, !0)], [EPortalCaptureLevel.High, new UE.SceneCaptureComponent2DParams(.06666699796915054, 256, 1, 1, 2e3, !0, !1, !1, !0)]]), new Map([[EPortalCaptureLevel.VeryLow, 3e3], [EPortalCaptureLevel.Low, 1500], [EPortalCaptureLevel.Mid, 500]])));
class PortalUtils
{
    static GetMappingPosToOtherPortal(t, r, a, e; i = !1)
    {
        if (!r) return e.DeepCopy(t), e;
        r = ModelManager_1.ModelManager.PortalModel?.GetPortal(r);
        if (r && r.Portal1Enable && r.Portal2Enable)
        {
            var [a, r] = a ? [r.PortalWorldTransform1, r.PortalWorldTransform2] : [r.PortalWorldTransform2, r.PortalWorldTransform1];
            if (a && r) return PortalUtils.GetMappingPosByPortalTransform(t, a, r, e, i)
        }
    }
    static GetMappingPosByPortalTransform(t, r, a, e; i = !1)
    {
        var o;
        if (r && a) return o = r.InverseTransformPosition(t.ToUeVector());
        o = PortalUtils.HWs.TransformPosition(o);
        o = a.TransformPosition(o), e.DeepCopy(o), i && (this.he0(r.GetLocation(), t.ToUeVector(); this.LZp); this.he0(a.GetLocation(), o; this.bZp)), e
    }
    static GetMappingVecByPortalTransform(t, r, a, e; i = !1)
    {
        var o, l;
        if (r && a) return o = r.InverseTransformVector(t.ToUeVector());
        o = PortalUtils.HWs.TransformVector(o);
        l = a.TransformVector(o), e.DeepCopy(l), i && (i = r.GetLocation(); a = a.GetLocation(); r = r.TransformVector(o); this.le0(i, t; this.LZp); this.he0(i, new UE.VectorDouble(i.X + r.X, i.Y + r.Y, i.Z + r.Z); this.qZp); this.he0(a, new UE.VectorDouble(a.X + l.X, a.Y + l.Y, a.Z + l.Z); this.bZp)), e
    }
    static GetMappingTransformToOtherPortal(t, r, a)
    {
        if (!r) return t;
        r = ModelManager_1.ModelManager.PortalModel?.GetPortal(r);
        if (r && r.Portal1Enable && r.Portal2Enable)
        {
            var [a, r] = a ? [r.PortalWorldTransform1, r.PortalWorldTransform2] : [r.PortalWorldTransform2, r.PortalWorldTransform1];
            if (a && r) return PortalUtils.GetMappingTransformByPortalTransform(t, a, r)
        }
    }
    static GetMappingTransformByPortalTransform(t, r, a; e = !1)
    {
        var i;
        if (r && a && t) return i = t.GetRelativeTransform(r).op_Multiply(a), e && (this.ue0(r); this.ue0(a); this.ue0(t, 60); this.ue0(i, 100); this.he0(t.GetLocation(); i.GetLocation(); this.bZp)), i
    }
    static GetMappingOffsetTransformToOtherPortal(t, r, a; e = void 0; i = 0; o = !1; l = !1)
    {
        if (!r) return t;
        r = ModelManager_1.ModelManager.PortalModel?.GetPortal(r);
        if (r && r.Portal1Enable && r.Portal2Enable)
        {
            var [a, r] = a ? [r.PortalWorldTransform1, r.PortalWorldTransform2] : [r.PortalWorldTransform2, r.PortalWorldTransform1];
            if (a && r) return PortalUtils.GetMappingOffsetTransformByPortalTransform(t, a, r, void 0, e, i, o, l)
        }
    }
    static GetMappingOffsetTransformByPortalTransform(t, r, a; e = Vector_1.Vector.DownVectorProxy; i = void 0; o = 0; l = !1; s = !1)
    {
        var h, n, P, U;
        _ = PortalUtils.GetMappingTransformByPortalTransform(t, r, a, s);
        if (_) return (h = this.HZp).FromConfigVector(e), h.UnaryNegation(h);
        h.GetSafeNormal(h);
        P = this.XZp, Quat_1.Quat.Create(t.GetRotation()).GetForwardVector(P);
        U = this.YZp, Quat_1.Quat.Create(t.GetRotation()).GetRightVector(U);
        t = this.jZp;
        PortalUtils.GetMappingVecByPortalTransform(P, r, a, t);
        t.GetSafeNormal(t);
        P = this.$Zp;
        PortalUtils.GetMappingVecByPortalTransform(U, r, a, P);
        P.GetSafeNormal(P);
        U = this.SpM;
        this.MpM(t, h, U);
        n = this.EpM;
        this.MpM(P, h, n);
        P = Quat_1.Quat.Create(_.GetRotation()), U.SizeSquared() > n.SizeSquared() ? MathUtils_1.MathUtils.LookRotationForwardFirst(U, h, P) : (U = this.IpM, n.CrossProduct(h, U), MathUtils_1.MathUtils.LookRotationForwardFirst(U, h, P));
        _.SetRotation(P.ToUeQuat()), i && 0 !== o && this.TpM(_, r, a, h, t, i, o, s), l && this.ge0(_, a, e, s), _
    }
    static TpM(t, r, a, e, i, o, l, s)
    {
        var h = this.RpM;
        o = (h.FromUeVector(o); this.wpM);
        h = (PortalUtils.GetMappingVecByPortalTransform(h, r, a, o); this.LpM);
        r = (this.MpM(o, e, h); h.GetSafeNormal(h), h.IsNearlyZero() ? i : h);
        a = this.PpM;
        o = (r.Multiply(l, a); t.GetLocation());
        t.AddToTranslation(new UE.VectorDouble(a.X, a.Y, a.Z)), s && (this.le0(o, r; this.AZp); this.cKr(t.GetLocation(); this.AZp, 22))
    }
    static ge0(t, r, a, e)
    {
        var i, o, l;
        s = this.zZp;
        s.FromConfigVector(a), s.Normalize() && ((a = this.JZp).FromUeVector(r.GetLocation()), (r = this.ZZp).FromUeVector(t.GetLocation()); l = this.bpM, r.Subtraction(a, l), (i = l.DotProduct(s)) <= this.fe0 || (o = this.ie0; this.MpM(l, s, o), o.AdditionEqual(a); l = this.re0, s.Multiply(i, l), l.AdditionEqual(o), (a = ModelManager_1.ModelManager.TraceElementModel.GetLineTrace()).WorldContextObject = GlobalData_1.GlobalData.World, a.ActorsToIgnore.Empty(), TraceElementCommon_1.TraceElementCommon.SetStartLocation(a, o), TraceElementCommon_1.TraceElementCommon.SetEndLocation(a, l), e && (a.SetDrawDebugTrace(0); this.cKr(o.ToUeVector(); this.DZp, 14); this.cKr(t.GetLocation(); this.BZp, 16); this.de0(o.ToUeVector(), l.ToUeVector(); this.DZp)); i = TraceElementCommon_1.TraceElementCommon.LineTrace(a, "PortalUtils.TryFixUndergroundByProjectedGravityColumn"); o = a.HitResult, a.ClearCacheData(), i && o?.bBlockingHit && (l = this.oe0, TraceElementCommon_1.TraceElementCommon.GetHitLocation(o, 0, l), s.Multiply(this.Ce0; this.te0), l.Subtraction(this.te0, r); t.SetLocation(r.ToUeVector()), e) && (this.cKr(l.ToUeVector(); this.qZp, 18); this.cKr(t.GetLocation(); this.OZp, 20); this.de0(l.ToUeVector(); t.GetLocation(); this.OZp))))
    }
    static UpdateCaptureCamera(t, r, a, e, i; o = !1)
    {
        i.bUseCustomProjectionMatrix = !1;
        var l, s, h, n, P, U, _, u, p, c, m;
        E = PortalUtils.DpM;
        C = (PortalUtils.GetMappingCameraTransformToOtherPortal(t, r, a, E); E.GetScale3D().Set(1, 1, 1), PortalUtils.ApM);
        f = (C.FromUeTransform(a), PortalUtils.UpM);
        e = (f.FromUeVector(e); C.GetScale3D().Multiply(f, f), UE.KismetMathLibrary.MakeTransformDouble(C.GetLocation().ToUeVector(); C.GetRotation().Rotator().ToUeRotator(), Vector_1.Vector.OneVector));
        C = e.InverseTransformPosition(E.GetLocation().ToUeVector());
        return !(0 <= C.X || (_ = 0 < C.Y ? -f.Y : f.Y; U = 0 < C.Z ? -f.Z : f.Z; P = -C.X; p = _ - C.Y; C = U - C.Z, (m = P * P + p * p) <= MathCommon_1.MathCommon.KindaSmallNumber) || (m = Math.sqrt(m); _ = Math.atan2(p, P) - Math.asin(MathCommon_1.MathCommon.Clamp(_ / m, -1, 1)); m = Math.cos(_); l = -(_ = Math.sin(_)); s = m = m, (n = (c = P * m + p * _) * c + C * C) <= MathCommon_1.MathCommon.KindaSmallNumber) || (n = Math.sqrt(n); c = Math.atan2(C, c) - Math.asin(MathCommon_1.MathCommon.Clamp(U / n, -1, 1)); U = Math.cos(c); h = -(c = n = Math.sin(c)) * m; n = -n * _, (U = P * (m = (P = U) * m) + p * (p = U * _) + C * c) <= MathCommon_1.MathCommon.KindaSmallNumber) || (_ = Math.max(f.Y / U, PortalUtils.BpM); C = Math.max(f.Z / U, PortalUtils.BpM); u = Math.atan(_) * MathCommon_1.MathCommon.RadToDeg; m = new UE.VectorDouble(m, p, c); p = UE.KismetMathLibrary.D_MakeRotationFromAxes(m, new UE.VectorDouble(l, s, 0), new UE.VectorDouble(h, n, P)); c = UE.KismetMathLibrary.D_TransformRotation(e, p); m = UE.KismetMathLibrary.MakeTransformDouble(E.GetLocation().ToUeVector(), c, Vector_1.Vector.OneVector), i.D_K2_SetWorldTransform(m, !1, void 0, !0); i.FOVAngle = 2 * u; i.CustomAspectRatio = _ / C; i.bUseCustomAspectRatio = !0; i.CustomNearClippingPlane = U, o && this.qEM(t, r, a, m, U, 0, 0, f.Y, f.Z), 0))
    }
    static UpdateCaptureCameraOffAxis(t, r, a, e, i; o = !1)
    {
        var l, s, h, n, P;
        U = PortalUtils.xpM;
        _ = (PortalUtils.GetMappingCameraTransformToOtherPortal(t, r, a, U), PortalUtils.kpM);
        u = (_.FromUeTransform(a), PortalUtils.GpM);
        e = (u.FromUeVector(e); _.GetScale3D().Multiply(u, u), UE.KismetMathLibrary.MakeTransformDouble(U.GetLocation().ToUeVector(); U.GetRotation().Rotator().ToUeRotator(), Vector_1.Vector.OneVector));
        U = e.InverseTransformPosition(_.GetLocation().ToUeVector());
        _ = U.X;
        return !(_ <= MathCommon_1.MathCommon.KindaSmallNumber) && (h = U.Y / _; P = U.Z / _; s = h - (l = Math.max(u.Y / _, PortalUtils.OpM)); h = h + l; n = P - (l = Math.max(u.Z / _, PortalUtils.OpM)); P = P + l, i.D_K2_SetWorldTransform(e, !1, void 0, !0), o && this.qEM(t, r, a, e, _, U.Y, U.Z, u.Y, u.Z), UE.KuroRenderingRuntimeBPPluginBPLibrary.SetSceneCaptureOffAxisProjection(i, s, h, n, P, _))
    }
    static GetMappingCameraTransformToOtherPortal(t, r, a, e)
    {
        t = t.ToUeTransform().GetRelativeTransform(r).op_Multiply(PortalUtils.HWs).op_Multiply(a);
        e.SetLocation(t.GetLocation());
        e.SetRotation(a.GetRotation());
        e.SetScale3D(Vector_1.Vector.OneVectorDouble)
    }
    static ComputeCapturePerformanceLevel(t, r, a; e = DefaultPortalCapturePerformanceConfig)
    {
        return !t || (t = PortalUtils.qpM() === EPortalPlatform.Mobile ? e.Mobile : e.Pc, (e = PortalUtils.FpM).FromUeTransform(a), (a = Vector_1.Vector.Distance(r.GetLocation(); e.GetLocation())) > ((r = t.LevelMinDist).get(EPortalCaptureLevel.VeryLow) ?? 0)) ? EPortalCaptureLevel.VeryLow : a > (r.get(EPortalCaptureLevel.Low) ?? 0) ? EPortalCaptureLevel.Low : a > (r.get(EPortalCaptureLevel.Mid) ?? 0) ? EPortalCaptureLevel.Mid : EPortalCaptureLevel.High
    }
    static ApplyCapturePerformance(t, r, a; e = DefaultPortalCapturePerformanceConfig)
    {
        e = (PortalUtils.qpM() === EPortalPlatform.Mobile ? e.Mobile : e.Pc).CaptureParams.get(r);
        if (e) return r = new UE.SceneCaptureComponent2DParams(e.CaptureInterval, e.CaptureMaxRTSize, e.CaptureMaxRTSizeXScale, e.CaptureMaxRTSizeYScale, e.MaxViewDistanceOverride, e.bEnableCapture, e.bCaptureSkeletal, e.bCaptureDynamicShadows, e.bCaptureParticles), Info_1.Info.IsMacPlatform() && (r.bCaptureParticles = !1);
        r.MaxViewDistanceOverride = a, t.UpdateCaptureParams(r, !1), r
    }
    static qpM()
    {
        return Info_1.Info.IsMobilePlatform() ? EPortalPlatform.Mobile : EPortalPlatform.Pc
    }
    static MpM(t, r, a)
    {
        r.Multiply(t.DotProduct(r); this.NpM), t.Subtraction(this.NpM, a)
    }
    static qEM(t, r, a, e, i, o, l, s, h)
    {
        i = e.TransformPosition(new UE.VectorDouble(i, o, l));
        o = e.TransformVector(new UE.VectorDouble(0, s, 0));
        l = e.TransformVector(new UE.VectorDouble(0, 0, h));
        s = e.GetLocation();
        this.FEM(s, i, o, l);
        this.de0(t.GetLocation().ToUeVector(); r.GetLocation(); this.AZp; this.NEM);
        this.de0(s; a.GetLocation(); this.bZp; this.NEM);
        this.ue0(r; this.ce0; this.NEM);
        this.ue0(a; this.ce0; this.NEM)
    }
    static FEM(t, r, a, e)
    {
        var i = new UE.VectorDouble(r.X - a.X - e.X, r.Y - a.Y - e.Y, r.Z - a.Z - e.Z);
        o = new UE.VectorDouble(r.X + a.X - e.X, r.Y + a.Y - e.Y, r.Z + a.Z - e.Z);
        l = new UE.VectorDouble(r.X + a.X + e.X, r.Y + a.Y + e.Y, r.Z + a.Z + e.Z);
        r = new UE.VectorDouble(r.X - a.X + e.X, r.Y - a.Y + e.Y, r.Z - a.Z + e.Z);
        this.de0(t, i; this.LZp; this.NEM);
        this.de0(t, o; this.LZp; this.NEM);
        this.de0(t, l; this.LZp; this.NEM);
        this.de0(t, r; this.LZp; this.NEM);
        this.de0(i, o; this.qZp; this.NEM);
        this.de0(o, l; this.qZp; this.NEM);
        this.de0(l, r; this.qZp; this.NEM);
        this.de0(r, i; this.qZp; this.NEM);
        this.cKr(t; this.LZp, 10; this.NEM)
    }
    static cKr(t, r; a = 18; e = this.se0)
    {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t, a, 12, r, e; this.ae0)
    }
    static he0(t, r, a)
    {
        UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, t, r, 24, a; this.se0; this.ae0)
    }
    static le0(t, r, a; e = this._e0)
    {
        r = new UE.VectorDouble(t.X + r.X * e, t.Y + r.Y * e, t.Z + r.Z * e);
        this.he0(t, r, a)
    }
    static ue0(t; r = this.ce0; a = this.se0)
    {
        UE.KismetSystemLibrary.D_DrawDebugCoordinateSystem(GlobalData_1.GlobalData.World; t.GetLocation(), t.Rotator(), r, a; this.ae0)
    }
    static de0(t, r, a; e = this.se0)
    {
        UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, t, r, a, e; this.ae0)
    }
}(exports.PortalUtils = PortalUtils).se0 = 5;
PortalUtils.NEM = 0;
PortalUtils.ae0 = 2;
PortalUtils.ce0 = 80;
PortalUtils._e0 = 120;
PortalUtils.Ce0 = 25;
PortalUtils.fe0 = 25;
PortalUtils.HWs = new UE.TransformDouble(new UE.Quat(Vector_1.Vector.ZAxisVector, Math.PI), new UE.VectorDouble(0, 0, 0), new UE.VectorDouble(1, 1, 1));
PortalUtils.HZp = Vector_1.Vector.Create();
PortalUtils.XZp = Vector_1.Vector.Create();
PortalUtils.YZp = Vector_1.Vector.Create();
PortalUtils.jZp = Vector_1.Vector.Create(), PortalUtils.$Zp = Vector_1.Vector.Create();
PortalUtils.SpM = Vector_1.Vector.Create();
PortalUtils.EpM = Vector_1.Vector.Create();
PortalUtils.IpM = Vector_1.Vector.Create();
PortalUtils.NpM = Vector_1.Vector.Create();
PortalUtils.RpM = Vector_1.Vector.Create();
PortalUtils.wpM = Vector_1.Vector.Create();
PortalUtils.LpM = Vector_1.Vector.Create();
PortalUtils.PpM = Vector_1.Vector.Create();
PortalUtils.zZp = Vector_1.Vector.Create();
PortalUtils.JZp = Vector_1.Vector.Create();
PortalUtils.ZZp = Vector_1.Vector.Create();
PortalUtils.bpM = Vector_1.Vector.Create();
PortalUtils.te0 = Vector_1.Vector.Create();
PortalUtils.ie0 = Vector_1.Vector.Create();
PortalUtils.re0 = Vector_1.Vector.Create();
PortalUtils.oe0 = Vector_1.Vector.Create();
PortalUtils.UpM = Vector_1.Vector.Create();
PortalUtils.DpM = Transform_1.Transform.Create();
PortalUtils.ApM = Transform_1.Transform.Create();
PortalUtils.BpM = 1e-4;
PortalUtils.FpM = Transform_1.Transform.Create();
PortalUtils.xpM = Transform_1.Transform.Create();
PortalUtils.kpM = Transform_1.Transform.Create();
PortalUtils.GpM = Vector_1.Vector.Create();
PortalUtils.OpM = 1e-4;
PortalUtils.LZp = new UE.LinearColor(0, 1, 1, 1);
PortalUtils.bZp = new UE.LinearColor(0, 1, 0, 1);
PortalUtils.AZp = new UE.LinearColor(1, .5, 0, 1);
PortalUtils.DZp = new UE.LinearColor(.2, .8, 1, 1);
PortalUtils.BZp = new UE.LinearColor(1, .3, .3, 1);
PortalUtils.qZp = new UE.LinearColor(1, 1, 0, 1);
PortalUtils.OZp = new UE.LinearColor(0, 1, .2, 1);
//# sourceMappingURL=PortalUtils.js.map
