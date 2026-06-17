"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BigJumpUnit = exports.DEFAULT_GRAVITY = void 0;
const UE = require("ue");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
CurveUtils_1 = require("../../../../../../Core/Utils/Curve/CurveUtils");
Quat_1 = require("../../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
GravityUtils_1 = require("../../../../../Utils/GravityUtils");
exports.DEFAULT_GRAVITY = 1960;
class BigJumpUnit
{

    constructor()
    {

        this.qJo = -0;
        this.GJo = -0;
        this.dYi = Vector_1.Vector.Create();
        this.NJo = Vector_1.Vector.Create();
        this.fDe = Vector_1.Vector.Create();
        this.kJo = void 0;
        this.FJo = -0;
        this.Tdc = Vector_1.Vector.Create(0, 0, -1);
        this.VJo = Vector_1.Vector.Create();
        this.HJo = Vector_1.Vector.Create();
        this.X1p = !1;
        this.Y1p = !1;
        this.lwm = Quat_1.Quat.Create();
        this.z1p = Quat_1.Quat.Create();
        this.vgn = Rotator_1.Rotator.Create();
        this.J1p = void 0
    }
    GetEndRotator()
    {

        return this.vgn
    }
    SetAll(t, i, s, h; e = ""; r = exports.DEFAULT_GRAVITY; u = void 0, U; o = ""; n = void 0)
    {

        this.qJo = t;
        this.dYi.DeepCopy(i);
        this.NJo.DeepCopy(s);
        this.fDe.DeepCopy(h);
        this.kJo = e ? ResourceSystem_1.ResourceSystem.Load(e, UE.CurveFloat) : void 0, n && this.lwm.DeepCopy(n);
        this.X1p = !0, u ? (this.vgn.DeepCopy(u); this.Y1p = !0; this.vgn.Quaternion(this.z1p); this.X1p || this.lwm.DeepCopy(this.z1p)) : this.Y1p = !1;
        this.J1p = o ? ResourceSystem_1.ResourceSystem.Load(o, UE.CurveFloat) : void 0;
        this.FJo = r;
        this.Tdc.DeepCopy(U ?? Vector_1.Vector.DownVectorProxy)
    }
    SetStartPoint(t)
    {

        this.dYi.DeepCopy(t)
    }
    Init()
    {

        var t, i;
        0 < this.FJo ? (this.fDe.Subtraction(this.dYi, BigJumpUnit.Lz); this.Y1p || (this.Tdc.UnaryNegation(BigJumpUnit.Tz), MathUtils_1.MathUtils.LookRotationUpFirst(BigJumpUnit.Lz, BigJumpUnit.Tz; this.z1p); this.z1p.Rotator(this.vgn)); this.NJo.Subtraction(this.dYi, BigJumpUnit.Tz), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForDirect(this.Tdc, BigJumpUnit.Lz), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForDirect(this.Tdc, BigJumpUnit.Tz), BigJumpUnit.Lz.Normalize(), BigJumpUnit.Lz.MultiplyEqual(BigJumpUnit.Tz.DotProduct(BigJumpUnit.Lz)), BigJumpUnit.Lz.AdditionEqual(this.dYi); t = GravityUtils_1.GravityUtils.GetZnInGravityForDirect(this.Tdc; this.NJo); this.NJo.DeepCopy(BigJumpUnit.Lz), GravityUtils_1.GravityUtils.SetZnInGravity(this.Tdc; this.NJo, t); i = GravityUtils_1.GravityUtils.GetZnInGravityForDirect(this.Tdc; this.fDe); this.GJo = Math.sqrt(2 * (t - i) / this.FJo); this.fDe.Subtraction(this.NJo, BigJumpUnit.Lz), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForDirect(this.Tdc, BigJumpUnit.Lz), BigJumpUnit.Lz.Division(this.GJo; this.HJo); this.NJo.Subtraction(this.dYi, BigJumpUnit.Lz), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForDirect(this.Tdc, BigJumpUnit.Lz), BigJumpUnit.Lz.DivisionEqual(this.qJo), BigJumpUnit.Lz.MultiplyEqual(2), BigJumpUnit.Lz.Subtraction(this.HJo; this.VJo)) : (this.NJo.Subtraction(this.dYi, BigJumpUnit.Lz), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForDirect(this.Tdc, BigJumpUnit.Lz), BigJumpUnit.Lz.DivisionEqual(this.qJo); this.VJo.DeepCopy(BigJumpUnit.Lz); this.HJo.DeepCopy(this.VJo); this.GJo = 0);
        this.X1p || this.lwm.DeepCopy(this.z1p)
    }
    ToString()
    {

        return `TimeLength: ${

this.qJo
} + ${

this.GJo
}, Points: ${

this.dYi.ToString()
}, ${

this.NJo.ToString()
}, ${

this.fDe.ToString()
}
  Gravity2: ${

this.FJo
}, Speeds: ${

this.VJo.ToString()
}, ` + this.HJo.ToString()
    }
    get RisingTime()
    {

        return this.qJo
    }
    get TimeLength()
    {

        return this.qJo + this.GJo
    }
    GetLocation(t, i)
    {

        var s, h, e;
        t < this.qJo ? (Vector_1.Vector.Lerp(this.VJo; this.HJo, t / this.qJo, i), i.AdditionEqual(this.VJo), i.MultiplyEqual(t / 2), i.AdditionEqual(this.dYi); s = this.kJo ? this.kJo.GetFloatValue(t / this.qJo) : CurveUtils_1.CurveUtils.DefaultPara.GetCurrentValue(t / this.qJo); e = GravityUtils_1.GravityUtils.GetZnInGravityForDirect(this.Tdc; this.dYi); h = GravityUtils_1.GravityUtils.GetZnInGravityForDirect(this.Tdc; this.NJo), GravityUtils_1.GravityUtils.SetZnInGravity(this.Tdc, i, MathUtils_1.MathUtils.Lerp(e, h, s))) : (e = t - this.qJo; this.HJo.Multiply(e, i), GravityUtils_1.GravityUtils.SetZnInGravity(this.Tdc, i, -this.FJo * e * e / 2), i.AdditionEqual(this.NJo))
    }
    GetOffset(t, i, s)
    {

        this.GetLocation(t, BigJumpUnit.Lz);
        this.GetLocation(t + i, s), s.SubtractionEqual(BigJumpUnit.Lz)
    }
    GetSpeed(t, i)
    {

        t < this.qJo ? (Vector_1.Vector.Lerp(this.VJo; this.HJo, t / this.qJo, i), i.AdditionEqual(this.VJo), i.MultiplyEqual(.5)) : (i.DeepCopy(this.HJo); t = t - this.qJo, GravityUtils_1.GravityUtils.SetZnInGravity(this.Tdc, i, -this.FJo * t))
    }
    GetQuat(t, i)
    {

        this.J1p ? (t = t / this.TimeLength; t = this.J1p.GetFloatValue(t), Quat_1.Quat.Slerp(this.lwm; this.z1p, t, i)) : i.DeepCopy(this.z1p)
    }
    GetQuatOffset(t, i, s)
    {

        this.Y1p ? (this.GetQuat(t, BigJumpUnit.az), BigJumpUnit.az.Inverse(BigJumpUnit.KJ); this.GetQuat(t + i, BigJumpUnit.az), BigJumpUnit.az.Multiply(BigJumpUnit.KJ, s)) : s.DeepCopy(Quat_1.Quat.Identity)
    }
}(exports.BigJumpUnit = BigJumpUnit).Lz = Vector_1.Vector.Create();
BigJumpUnit.Tz = Vector_1.Vector.Create();
BigJumpUnit.az = Quat_1.Quat.Create();
BigJumpUnit.KJ = Quat_1.Quat.Create();
//# sourceMappingURL=BigJumpUnit.js.map
