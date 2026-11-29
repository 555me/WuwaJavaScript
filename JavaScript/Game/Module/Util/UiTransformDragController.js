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
        this.FUM = void 0;
        this.NUM = 0;
        this.VUM = 0;
        this.KDM = void 0;
        this.MinScale = DEFAULT_MIN_SCALE;
        this.MaxScale = DEFAULT_MAX_SCALE;
        this.HUM = void 0;
        this.jUM = !1;
        this.$UM = void 0;
        this.WUM = void 0;
        this.KUM = 0;
        this.QUM = 0;
        this.XUM = 0;
        this.YUM = new UE.Vector;
        this.mlm = 0;
        this.X1t = 1;
        this.cY = !0;
        this.Pgt = t =>
        {
            this.cY && t && this.Kti && (t = this.zUM(t.GetWorldPointInPlane()); this.$UM = this.Kti.RelativeLocation.op_Subtraction(t))
        };
        this.Agt = t =>
        {
            this.cY && t && this.Kti && this.$UM && (t = this.zUM(t.GetWorldPointInPlane()).op_Addition(this.$UM); t = this.t0t(new UE.VectorDouble(t)); this.Kti.SetUIRelativeLocation(new UE.Vector(t.X, t.Y, t.Z)))
        };
        this.Kgo = t =>
        {
            this.$UM = void 0
        };
        this.JUM = t =>
        {
            var i, s;
            return this.cY && t && this.Kti && (i = this.Kti.GetOwner().D_K2_GetActorLocation(); s = t.GetWorldPointInPlane(); this.YUM = t.worldNormal; this.WUM = new UE.Vector(s.X - i.X, s.Y - i.Y, s.Z - i.Z); this.KUM = MathUtils_1.MathUtils.VectorDistance(i, s); this.QUM = this.X1t; this.XUM = this.mlm), !0
        };
        this.ZUM = t =>
        {
            var i, s;
            return this.cY && t && this.Kti && this.WUM && !(this.KUM <= MathCommon_1.MathCommon.SmallNumber) && (i = this.Kti.GetOwner().D_K2_GetActorLocation(); t = t.GetWorldPointInPlane(); s = MathUtils_1.MathUtils.VectorDistance(i, t); this.eBM(MathCommon_1.MathCommon.Clamp(this.QUM * s / this.KUM; this.MinScale; this.MaxScale)); this.jUM) && (s = new UE.Vector(t.X - i.X, t.Y - i.Y, t.Z - i.Z); t = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(this.WUM, s; this.YUM); this.mlm = this.XUM + t; this.Kti.SetUIRelativeRotation(Rotator_1.Rotator.Create(0; this.mlm, 0).ToUeRotator())), !0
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
        this.KDM = i
    }
    SetScaleItem(t)
    {
        this.FUM = t;
        this.RefreshScaleBaseSize()
    }
    RefreshScaleBaseSize()
    {
        var t = this.tBM;
        t && (this.NUM = t.Width; this.VUM = t.Height; this.X1t = 1)
    }
    get tBM()
    {
        return this.FUM ?? this.Kti
    }
    eBM(t)
    {
        var i = this.tBM;
        !i || this.NUM <= 0 || this.VUM <= 0 || (this.X1t = t; i.SetWidth(this.NUM * this.X1t); i.SetHeight(this.VUM * this.X1t))
    }
    SetBoundActor(t)
    {
        this.KDM = t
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
        this.HUM = t;
        this.jUM = i, t.OnPointerBeginDragCallBack.Bind(this.JUM), t.OnPointerDragCallBack.Bind(this.ZUM)
    }
    SetEnabled(t)
    {
        this.cY = t;
        this.Zgt?.SetEnable(t);
        this.Kti?.SetRaycastTarget(t);
        this.HUM?.SetSelfInteractive(t), t || (this.$UM = void 0; this.WUM = void 0)
    }
    ChangeScaleByDelta(t)
    {
        this.tBM && 0 !== t && this.eBM(MathCommon_1.MathCommon.Clamp(this.X1t + t; this.MinScale; this.MaxScale))
    }
    MoveByDelta(t, i)
    {
        var s;
        this.cY && this.Kti && (0 !== t || 0 !== i) && ((s = new UE.VectorDouble(this.Kti.RelativeLocation)).X += t, s.Y += i; t = this.t0t(s); this.Kti.SetUIRelativeLocation(new UE.Vector(t.X, t.Y, t.Z)))
    }
    Mirror()
    {
        var t;
        i = this.tBM;
        i && ((t = i.RelativeScale3D).X = -t.X; i.SetUIItemScale(t))
    }
    zUM(t)
    {
        var i = this.Kti.GetParentAsUIItem();
        return i ? i.K2_GetComponentToWorld().InverseTransformPosition(t) : t
    }
    t0t(t)
    {
        var i, s, h, e, o;
        r = this.tBM;
        return this.Kti && r && this.KDM && (i = this.Kti.GetPivot(); h = (o = this.KDM.GetUIItem()).Width / 2; o = o.Height / 2; e = r.Width; r = r.Height; s = -h + e * i.X; h = h - e * (1 - i.X); e = -o + r * i.Y; o = o - r * (1 - i.Y); t.X = MathCommon_1.MathCommon.Clamp(t.X, s, h); t.Y = MathCommon_1.MathCommon.Clamp(t.Y, e, o)), t
    }
    Dispose()
    {
        this.Zgt && (this.Zgt.OnPointerBeginDragCallBack.Unbind(); this.Zgt.OnPointerDragCallBack.Unbind(); this.Zgt.OnPointerEndDragCallBack.Unbind());
        this.HUM && (this.HUM.OnPointerBeginDragCallBack.Unbind(); this.HUM.OnPointerDragCallBack.Unbind());
        this.Zgt = void 0;
        this.Kti = void 0;
        this.FUM = void 0;
        this.NUM = 0;
        this.VUM = 0;
        this.X1t = 1;
        this.KDM = void 0;
        this.HUM = void 0;
        this.$UM = void 0;
        this.WUM = void 0
    }
}
exports.UiTransformDragController = UiTransformDragController;
//# sourceMappingURL=UiTransformDragController.js.map
