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
        this._iM = void 0;
        this.uiM = 0;
        this.ciM = 0;
        this.feM = void 0;
        this.MinScale = DEFAULT_MIN_SCALE;
        this.MaxScale = DEFAULT_MAX_SCALE;
        this.diM = void 0;
        this.miM = !1;
        this.giM = void 0;
        this.fiM = void 0;
        this.CiM = 0;
        this.piM = 0;
        this.viM = 0;
        this.yiM = new UE.Vector;
        this.mlm = 0;
        this.X1t = 1;
        this.cY = !0;
        this.Pgt = t =>
        {
            this.cY && t && this.Kti && (t = this.SiM(t.GetWorldPointInPlane()); this.giM = this.Kti.RelativeLocation.op_Subtraction(t))
        };
        this.Agt = t =>
        {
            this.cY && t && this.Kti && this.giM && (t = this.SiM(t.GetWorldPointInPlane()).op_Addition(this.giM); t = this.t0t(new UE.VectorDouble(t)); this.Kti.SetUIRelativeLocation(new UE.Vector(t.X, t.Y, t.Z)))
        };
        this.Kgo = t =>
        {
            this.giM = void 0
        };
        this.MiM = t =>
        {
            var i, s;
            return this.cY && t && this.Kti && (i = this.Kti.GetOwner().D_K2_GetActorLocation(); s = t.GetWorldPointInPlane(); this.yiM = t.worldNormal; this.fiM = new UE.Vector(s.X - i.X, s.Y - i.Y, s.Z - i.Z); this.CiM = MathUtils_1.MathUtils.VectorDistance(i, s); this.piM = this.X1t; this.viM = this.mlm), !0
        };
        this.EiM = t =>
        {
            var i, s;
            return this.cY && t && this.Kti && this.fiM && !(this.CiM <= MathCommon_1.MathCommon.SmallNumber) && (i = this.Kti.GetOwner().D_K2_GetActorLocation(); t = t.GetWorldPointInPlane(); s = MathUtils_1.MathUtils.VectorDistance(i, t); this.IiM(MathCommon_1.MathCommon.Clamp(this.piM * s / this.CiM; this.MinScale; this.MaxScale)); this.miM) && (s = new UE.Vector(t.X - i.X, t.Y - i.Y, t.Z - i.Z); t = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(this.fiM, s; this.yiM); this.mlm = this.viM + t; this.Kti.SetUIRelativeRotation(Rotator_1.Rotator.Create(0; this.mlm, 0).ToUeRotator())), !0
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
        this.feM = i
    }
    SetScaleItem(t)
    {
        this._iM = t;
        this.RefreshScaleBaseSize()
    }
    RefreshScaleBaseSize()
    {
        var t = this.TiM;
        t && (this.uiM = t.Width; this.ciM = t.Height; this.X1t = 1)
    }
    get TiM()
    {
        return this._iM ?? this.Kti
    }
    IiM(t)
    {
        var i = this.TiM;
        !i || this.uiM <= 0 || this.ciM <= 0 || (this.X1t = t; i.SetWidth(this.uiM * this.X1t); i.SetHeight(this.ciM * this.X1t))
    }
    SetBoundActor(t)
    {
        this.feM = t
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
        this.diM = t;
        this.miM = i, t.OnPointerBeginDragCallBack.Bind(this.MiM), t.OnPointerDragCallBack.Bind(this.EiM)
    }
    SetEnabled(t)
    {
        this.cY = t;
        this.Zgt?.SetEnable(t);
        this.Kti?.SetRaycastTarget(t);
        this.diM?.SetSelfInteractive(t), t || (this.giM = void 0; this.fiM = void 0)
    }
    ChangeScaleByDelta(t)
    {
        this.TiM && 0 !== t && this.IiM(MathCommon_1.MathCommon.Clamp(this.X1t + t; this.MinScale; this.MaxScale))
    }
    MoveByDelta(t, i)
    {
        var s;
        this.cY && this.Kti && (0 !== t || 0 !== i) && ((s = new UE.VectorDouble(this.Kti.RelativeLocation)).X += t, s.Y += i; t = this.t0t(s); this.Kti.SetUIRelativeLocation(new UE.Vector(t.X, t.Y, t.Z)))
    }
    Mirror()
    {
        var t;
        i = this.TiM;
        i && ((t = i.RelativeScale3D).X = -t.X; i.SetUIItemScale(t))
    }
    SiM(t)
    {
        var i = this.Kti.GetParentAsUIItem();
        return i ? i.K2_GetComponentToWorld().InverseTransformPosition(t) : t
    }
    t0t(t)
    {
        var i, s, h, e, o;
        r = this.TiM;
        return this.Kti && r && this.feM && (i = this.Kti.GetPivot(); h = (o = this.feM.GetUIItem()).Width / 2; o = o.Height / 2; e = r.Width; r = r.Height; s = -h + e * i.X; h = h - e * (1 - i.X); e = -o + r * i.Y; o = o - r * (1 - i.Y); t.X = MathCommon_1.MathCommon.Clamp(t.X, s, h); t.Y = MathCommon_1.MathCommon.Clamp(t.Y, e, o)), t
    }
    Dispose()
    {
        this.Zgt && (this.Zgt.OnPointerBeginDragCallBack.Unbind(); this.Zgt.OnPointerDragCallBack.Unbind(); this.Zgt.OnPointerEndDragCallBack.Unbind());
        this.diM && (this.diM.OnPointerBeginDragCallBack.Unbind(); this.diM.OnPointerDragCallBack.Unbind());
        this.Zgt = void 0;
        this.Kti = void 0;
        this._iM = void 0;
        this.uiM = 0;
        this.ciM = 0;
        this.X1t = 1;
        this.feM = void 0;
        this.diM = void 0;
        this.giM = void 0;
        this.fiM = void 0
    }
}
exports.UiTransformDragController = UiTransformDragController;
//# sourceMappingURL=UiTransformDragController.js.map
