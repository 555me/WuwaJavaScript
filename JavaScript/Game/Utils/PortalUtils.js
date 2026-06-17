"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PortalUtils = void 0;
const UE = require("ue"),
    Quat_1 = require("../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../Core/Utils/TraceElementCommon"),
    GlobalData_1 = require("../GlobalData"),
    ModelManager_1 = require("../Manager/ModelManager");
class PortalUtils {
    static get EZp() {
        return this.IZp ??= new UE.LinearColor(0, 1, 1, 1)
    }
    static get TZp() {
        return this.RZp ??= new UE.LinearColor(0, 1, 0, 1)
    }
    static get LZp() {
        return this.wZp ??= new UE.LinearColor(1, .5, 0, 1)
    }
    static get bZp() {
        return this.PZp ??= new UE.LinearColor(.2, .8, 1, 1)
    }
    static get AZp() {
        return this.UZp ??= new UE.LinearColor(1, .3, .3, 1)
    }
    static get DZp() {
        return this.xZp ??= new UE.LinearColor(1, 1, 0, 1)
    }
    static get BZp() {
        return this.kZp ??= new UE.LinearColor(0, 1, .2, 1)
    }
    static qZp() {
        for (; this.oWa.length < this.GZp;) this.oWa.push(Vector_1.Vector.Create())
    }
    static get OZp() {
        return this.qZp(), this.oWa[0]
    }
    static get FZp() {
        return this.qZp(), this.oWa[1]
    }
    static get NZp() {
        return this.qZp(), this.oWa[2]
    }
    static get VZp() {
        return this.qZp(), this.oWa[3]
    }
    static get HZp() {
        return this.qZp(), this.oWa[4]
    }
    static get jZp() {
        return this.qZp(), this.oWa[5]
    }
    static get $Zp() {
        return this.qZp(), this.oWa[6]
    }
    static get WZp() {
        return this.qZp(), this.oWa[7]
    }
    static get KZp() {
        return this.qZp(), this.oWa[8]
    }
    static get QZp() {
        return this.qZp(), this.oWa[9]
    }
    static get XZp() {
        return this.qZp(), this.oWa[10]
    }
    static get YZp() {
        return this.qZp(), this.oWa[11]
    }
    static get zZp() {
        return this.qZp(), this.oWa[12]
    }
    static get JZp() {
        return this.qZp(), this.oWa[13]
    }
    static get ZZp() {
        return this.qZp(), this.oWa[14]
    }
    static get ee0() {
        return this.qZp(), this.oWa[15]
    }
    static te0() {
        return !1
    }
    static cKr(t, i, r = 18) {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t, r, 12, i, this.ie0, this.re0)
    }
    static oe0(t, i, r) {
        UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, t, i, 24, r, this.ie0, this.re0)
    }
    static ne0(t, i, r, e = this.se0) {
        i = new UE.VectorDouble(t.X + i.X * e, t.Y + i.Y * e, t.Z + i.Z * e);
        this.oe0(t, i, r)
    }
    static ae0(t, i = this.he0) {
        UE.KismetSystemLibrary.D_DrawDebugCoordinateSystem(GlobalData_1.GlobalData.World, t.GetLocation(), t
            .Rotator(), i, this.ie0, this.re0)
    }
    static le0(t, i, r) {
        UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, t, i, r, this.ie0, this.re0)
    }
    static _e0(t, i, r, e, s) {
        var a;
        this.te0() && (a = i.GetLocation(), r = r.GetLocation(), i = i.TransformVector(e), this.ne0(a, t, this.EZp),
            this.oe0(a, new UE.VectorDouble(a.X + i.X, a.Y + i.Y, a.Z + i.Z), this.DZp), this.oe0(r, new UE
                .VectorDouble(r.X + s.X, r.Y + s.Y, r.Z + s.Z), this.TZp))
    }
    static GetMappingPosToOtherPortal(t, i, r, e) {
        if (!i) return e.DeepCopy(t), e;
        i = ModelManager_1.ModelManager.PortalModel?.GetPortal(i);
        if (i && i.Portal1Enable && i.Portal2Enable) {
            var [r, i] = r ? [i.PortalWorldTransform1, i.PortalWorldTransform2] : [i.PortalWorldTransform2, i
                .PortalWorldTransform1
            ];
            if (r && i) return PortalUtils.GetMappingPosByPortalTransform(t, r, i, e)
        }
    }
    static GetMappingPosByPortalTransform(t, i, r, e) {
        if (i && r) return i = i.InverseTransformPosition(t.ToUeVector()), t = PortalUtils.HWs.TransformPosition(i),
            i = r.TransformPosition(t), e.DeepCopy(i), e
    }
    static GetMappingVecByPortalTransform(t, i, r, e) {
        var s, a;
        if (i && r) return s = i.InverseTransformVector(t.ToUeVector()), s = PortalUtils.HWs.TransformVector(s), a =
            r.TransformVector(s), this.te0() && this._e0(t, i, r, s, a), e.DeepCopy(a), e
    }
    static GetMappingTransformToOtherPortal(t, i, r) {
        if (!i) return t;
        i = ModelManager_1.ModelManager.PortalModel?.GetPortal(i);
        if (i && i.Portal1Enable && i.Portal2Enable) {
            var [r, i] = r ? [i.PortalWorldTransform1, i.PortalWorldTransform2] : [i.PortalWorldTransform2, i
                .PortalWorldTransform1
            ];
            if (r && i) return PortalUtils.GetMappingTransformByPortalTransform(t, r, i)
        }
    }
    static GetMappingTransformByPortalTransform(t, i, r) {
        var e;
        if (i && r && t) return e = t.GetRelativeTransform(i)
            .op_Multiply(r), this.te0() && (this.ae0(i), this.ae0(r), this.ae0(t, 60), this.ae0(e, 100), this
                .oe0(t.GetLocation(), e.GetLocation(), this.TZp)), e
    }
    static GetMappingOffsetTransformToOtherPortal(t, i, r, e = void 0, s = 0, a = !1) {
        if (!i) return t;
        i = ModelManager_1.ModelManager.PortalModel?.GetPortal(i);
        if (i && i.Portal1Enable && i.Portal2Enable) {
            var [r, i] = r ? [i.PortalWorldTransform1, i.PortalWorldTransform2] : [i.PortalWorldTransform2, i
                .PortalWorldTransform1
            ];
            if (r && i) return PortalUtils.GetMappingOffsetTransformByPortalTransform(t, r, i, void 0, e, s, a)
        }
    }
    static GetMappingOffsetTransformByPortalTransform(t, i, r, e = Vector_1.Vector.DownVectorProxy, s = void 0, a = 0,
        o = !1) {
        var h, l, n, _, u, p = PortalUtils.GetMappingTransformByPortalTransform(t, i, r);
        if (p) return u = Quat_1.Quat.Create(p.GetRotation()), (h = this.OZp)
            .FromConfigVector(e), h.UnaryNegation(h), h.GetSafeNormal(h), l = this.FZp, n = this.$Zp, Quat_1
            .Quat.Create(t.GetRotation())
            .GetForwardVector(n), PortalUtils.GetMappingVecByPortalTransform(n, i, r, l), l.GetSafeNormal(l),
            n = this.NZp, _ = this.WZp, Quat_1.Quat.Create(t.GetRotation())
            .GetRightVector(_), PortalUtils.GetMappingVecByPortalTransform(_, i, r, n), n.GetSafeNormal(n), t =
            this.VZp, h.CrossProduct(l, t), _ = t.SizeSquared(), h.CrossProduct(n, t), t.SizeSquared() < _ ?
            MathUtils_1.MathUtils.LookRotationUpFirst(l, h, u) : (MathUtils_1.MathUtils.LookRotationUpFirst(n,
                    h, u), t = this.VZp, u.GetForwardVector(t), _ = t.CrossProductEqual(h), MathUtils_1
                .MathUtils.LookRotationUpFirst(_, h, u)), p.SetRotation(u.ToUeQuat()), s && 0 !== a && (n = this
                .HZp, MathUtils_1.MathUtils.CommonTempVector.FromUeVector(s), PortalUtils
                .GetMappingVecByPortalTransform(MathUtils_1.MathUtils.CommonTempVector, i, r, n), t = this.jZp,
                h.Multiply(n.DotProduct(h), t), n.Subtraction(t, n), n.GetSafeNormal(n), u = (_ = n
                    .IsNearlyZero() ? l : n)
                .Multiply(a, this.jZp)
                .ToUeVector(), p.AddToTranslation(new UE.VectorDouble(u.X, u.Y, u.Z)), this.te0()) && (s = p
                .GetLocation(), this.ne0(new UE.VectorDouble(s.X - u.X, s.Y - u.Y, s.Z - u.Z), _, this.LZp),
                this.cKr(s, this.LZp, 22)), o && this.ue0(p, r, e), p
    }
    static ue0(t, i, r) {
        var e, s, a = this.KZp;
        a.FromConfigVector(r), a.Normalize() && ((r = this.QZp)
            .FromUeVector(i.GetLocation()), (i = this.XZp)
            .FromUeVector(t.GetLocation()), i.Subtraction(r, MathUtils_1.MathUtils.CommonTempVector), (s =
                MathUtils_1.MathUtils.CommonTempVector.DotProduct(a)) <= this.ce0 || (e = this.YZp, Vector_1
                .Vector.VectorPlaneProject(MathUtils_1.MathUtils.CommonTempVector, a, e), e = e.Addition(r, this
                    .JZp), r = a.Multiply(s, this.ZZp)
                .AdditionEqual(e), (s = ModelManager_1.ModelManager.TraceElementModel.GetLineTrace())
                .WorldContextObject = GlobalData_1.GlobalData.World, s.ActorsToIgnore.Empty(),
                TraceElementCommon_1.TraceElementCommon.SetStartLocation(s, e), TraceElementCommon_1
                .TraceElementCommon.SetEndLocation(s, r), this.te0() && (s.SetDrawDebugTrace(0), this.cKr(e
                    .ToUeVector(), this.bZp, 14), this.cKr(t.GetLocation(), this.AZp, 16), this.le0(e
                    .ToUeVector(), r.ToUeVector(), this.bZp)), e = TraceElementCommon_1.TraceElementCommon
                .LineTrace(s, "PortalUtils.TryFixUndergroundByProjectedGravityColumn"), r = s.HitResult, s
                .ClearCacheData(), e && r?.bBlockingHit && (s = this.ee0, TraceElementCommon_1
                    .TraceElementCommon.GetHitLocation(r, 0, s), a.Multiply(this.de0, this.zZp), s.Subtraction(
                        this.zZp, i), t.SetLocation(i.ToUeVector()), this.te0()) && (this.cKr(s.ToUeVector(),
                    this.DZp, 18), this.cKr(t.GetLocation(), this.BZp, 20), this.le0(s.ToUeVector(), t
                    .GetLocation(), this.BZp))))
    }
}(exports.PortalUtils = PortalUtils)
.GZp = 16, PortalUtils.ie0 = 5, PortalUtils.re0 = 2, PortalUtils.he0 = 80, PortalUtils.se0 = 120, PortalUtils.HWs =
    new UE.TransformDouble(new UE.Quat(Vector_1.Vector.ZAxisVector, Math.PI)), PortalUtils.oWa = [], PortalUtils.de0 =
    25, PortalUtils.ce0 = 25, PortalUtils.IZp = void 0, PortalUtils.RZp = void 0, PortalUtils.wZp = void 0, PortalUtils
    .PZp = void 0, PortalUtils.UZp = void 0, PortalUtils.xZp = void 0, PortalUtils.kZp = void 0;
//# sourceMappingURL=PortalUtils.js.map
