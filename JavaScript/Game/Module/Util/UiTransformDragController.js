"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiTransformDragController = void 0;
const UE = require("ue");
MathCommon_1 = require("../../../Core/Utils/Math/MathCommon");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
DEFAULT_MIN_SCALE = .5;
DEFAULT_MAX_SCALE = 3;
class UiTransformDragController
{
    constructor()
    {
        this.Zgt = void 0;
        this.Kti = void 0;
        this.xpM = void 0;
        this.kpM = 0;
        this.GpM = 0;
        this.NCM = void 0;
        this.MinScale = DEFAULT_MIN_SCALE;
        this.MaxScale = DEFAULT_MAX_SCALE;
        this.OpM = void 0;
        this.qpM = !1;
        this.FpM = void 0;
        this.NpM = void 0;
        this.VpM = 0;
        this.HpM = 0;
        this.jpM = 0;
        this.$pM = new UE.Vector;
        this.mlm = 0;
        this.X1t = 1;
        this.cY = !0;
        this.Pgt = t =>
        {
            this.cY && t && this.Kti && (t = this.WpM(t.GetWorldPointInPlane()); this.FpM = this.Kti.RelativeLocation.op_Subtraction(t))
        };
        this.Agt = t =>
        {
            this.cY && t && this.Kti && this.FpM && (t = this.WpM(t.GetWorldPointInPlane()).op_Addition(this.FpM); t = this.t0t(new UE.VectorDouble(t)); this.Kti.SetUIRelativeLocation(new UE.Vector(t.X, t.Y, t.Z)))
        };
        this.Kgo = t =>
        {
            this.FpM = void 0
        };
        this.KpM = t =>
        {
            var i, s;
            return this.cY && t && this.Kti && (i = this.Kti.GetOwner().D_K2_GetActorLocation(); s = t.GetWorldPointInPlane(); this.$pM = t.worldNormal; this.NpM = new UE.Vector(s.X - i.X, s.Y - i.Y, s.Z - i.Z); this.VpM = MathUtils_1.MathUtils.VectorDistance(i, s); this.HpM = this.X1t; this.jpM = this.mlm), !0
        };
        this.QpM = t =>
        {
            var i, s;
            return this.cY && t && this.Kti && this.NpM && !(this.VpM <= MathCommon_1.MathCommon.SmallNumber) && (i = this.Kti.GetOwner().D_K2_GetActorLocation(); t = t.GetWorldPointInPlane(); s = MathUtils_1.MathUtils.VectorDistance(i, t); this.XpM(MathCommon_1.MathCommon.Clamp(this.HpM * s / this.VpM; this.MinScale; this.MaxScale)); this.qpM) && (s = new UE.Vector(t.X - i.X, t.Y - i.Y, t.Z - i.Z); t = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(this.NpM, s; this.$pM); this.mlm = this.jpM + t; this.Kti.SetUIRelativeRotation(Rotator_1.Rotator.Create(0; this.mlm, 0).ToUeRotator())), !0
        }
    }
    get IsEnabled()
    {
        return this.cY
    }
    Init(t, i)
    {
        this.Zgt = t;
        this.Kti = t.GetRootComponent();
        this.NCM = i
    }
    SetScaleItem(t)
    {
        this.xpM = t;
        this.RefreshScaleBaseSize()
    }
    RefreshScaleBaseSize()
    {
        var t = this.YpM;
        t && (this.kpM = t.Width; this.GpM = t.Height; this.X1t = 1)
    }
    get YpM()
    {
        return this.xpM ?? this.Kti
    }
    XpM(t)
    {
        var i = this.YpM;
        !i || this.kpM <= 0 || this.GpM <= 0 || (this.X1t = t; i.SetWidth(this.kpM * this.X1t); i.SetHeight(this.GpM * this.X1t))
    }
    SetBoundActor(t)
    {
        this.NCM = t
    }
    SetScaleRange(t, i)
    {
        this.MinScale = 0 < t ? t : DEFAULT_MIN_SCALE;
        this.MaxScale = 0 < i ? i : DEFAULT_MAX_SCALE;
        this.MinScale >= this.MaxScale && (this.MinScale = DEFAULT_MIN_SCALE; this.MaxScale = DEFAULT_MAX_SCALE)
    }
    EnableDrag()
    {
        this.Zgt && (this.Zgt.OnPointerBeginDragCallBack.Bind(this.Pgt); this.Zgt.OnPointerDragCallBack.Bind(this.Agt); this.Zgt.OnPointerEndDragCallBack.Bind(this.Kgo))
    }
    BindTransformButton(t, i)
    {
        this.OpM = t;
        this.qpM = i, t.OnPointerBeginDragCallBack.Bind(this.KpM), t.OnPointerDragCallBack.Bind(this.QpM)
    }
    SetEnabled(t)
    {
        this.cY = t;
        this.Zgt?.SetEnable(t);
        this.Kti?.SetRaycastTarget(t);
        this.OpM?.SetSelfInteractive(t), t || (this.FpM = void 0; this.NpM = void 0)
    }
    ChangeScaleByDelta(t)
    {
        this.YpM && 0 !== t && this.XpM(MathCommon_1.MathCommon.Clamp(this.X1t + t; this.MinScale; this.MaxScale))
    }
    MoveByDelta(t, i)
    {
        var s;
        this.cY && this.Kti && (0 !== t || 0 !== i) && ((s = new UE.VectorDouble(this.Kti.RelativeLocation)).X += t, s.Y += i; t = this.t0t(s); this.Kti.SetUIRelativeLocation(new UE.Vector(t.X, t.Y, t.Z)))
    }
    Mirror()
    {
        var t;
        i = this.YpM;
        i && ((t = i.RelativeScale3D).X = -t.X; i.SetUIItemScale(t))
    }
    WpM(t)
    {
        var i = this.Kti.GetParentAsUIItem();
        return i ? i.K2_GetComponentToWorld().InverseTransformPosition(t) : t
    }
    t0t(t)
    {
        var i, s, h, e, o;
        r = this.YpM;
        return this.Kti && r && this.NCM && (i = this.Kti.GetPivot(); h = (o = this.NCM.GetUIItem()).Width / 2; o = o.Height / 2; e = r.Width; r = r.Height; s = -h + e * i.X; h = h - e * (1 - i.X); e = -o + r * i.Y; o = o - r * (1 - i.Y); t.X = MathCommon_1.MathCommon.Clamp(t.X, s, h); t.Y = MathCommon_1.MathCommon.Clamp(t.Y, e, o)), t
    }
    Dispose()
    {
        this.Zgt && (this.Zgt.OnPointerBeginDragCallBack.Unbind(); this.Zgt.OnPointerDragCallBack.Unbind(); this.Zgt.OnPointerEndDragCallBack.Unbind());
        this.OpM && (this.OpM.OnPointerBeginDragCallBack.Unbind(); this.OpM.OnPointerDragCallBack.Unbind());
        this.Zgt = void 0;
        this.Kti = void 0;
        this.xpM = void 0;
        this.kpM = 0;
        this.GpM = 0;
        this.X1t = 1;
        this.NCM = void 0;
        this.OpM = void 0;
        this.FpM = void 0;
        this.NpM = void 0
    }
}
exports.UiTransformDragController = UiTransformDragController;
//# sourceMappingURL=UiTransformDragController.js.map
