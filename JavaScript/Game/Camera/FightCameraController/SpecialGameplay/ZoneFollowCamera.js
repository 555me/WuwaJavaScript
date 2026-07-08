"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ZoneFollowCamera = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");

function createEmptyZoneSnapshot()
{
    return {
        CenterPosition: Vector_1.Vector.Create(),
        CameraOffset: Vector_1.Vector.Create(),
        CameraOffsetAlpha: Vector_1.Vector.Create(),
        CameraRotation: Rotator_1.Rotator.Create(),
        BoxTransform: Transform_1.Transform.Create(),
        BoxExtend: Vector_1.Vector.Create(),
        HasBox: !1
    }
}
class ZoneFollowCamera
{
    constructor()
    {
        this.Ic = void 0;
        this.EKm = void 0;
        this.mS0 = !1;
        this.aXa = 0;
        this.Eb0 = void 0;
        this.E_e = void 0;
        this.gS0 = Vector_1.Vector.Create();
        this.fS0 = Rotator_1.Rotator.Create();
        this.CS0 = [];
        this.pS0 = Vector_1.Vector.Create();
        this.vS0 = Rotator_1.Rotator.Create();
        this.yS0 = Vector_1.Vector.Create();
        this.SS0 = Vector_1.Vector.Create();
        this.MS0 = Vector_1.Vector.Create();
        this.ES0 = Vector_1.Vector.Create();
        this.IS0 = Rotator_1.Rotator.Create();
        this.TS0 = Vector_1.Vector.Create();
        this.RS0 = Rotator_1.Rotator.Create();
        this.LS0 = [];
        this.wS0 = [];
        this.bS0 = Vector_1.Vector.Create();
        this.PS0 = !1;
        this.AS0 = Vector_1.Vector.Create();
        this.US0 = !1
    }
    OnInit(t, i)
    {
        this.Ic = t;
        this.EKm = i.FightCamera?.LogicComponent
    }
    Update(t)
    {
        var i;
        this.Ic?.IsValid() && this.mS0 && (i = this.DS0(); this.PS0 && Vector_1.Vector.Distance(i; this.bS0) < MathUtils_1.MathUtils.KindaSmallNumber || (this.bS0.DeepCopy(i); this.PS0 = !0; this.xS0(i)); this.BS0(t))
    }
    OnDestroy()
    {
        this.mS0 = !1;
        this.PS0 = !1;
        this.US0 = !1;
        this.AS0.Set(0, 0, 0);
        this.LS0.length = 0;
        this.wS0.length = 0;
        this.CS0.length = 0;
        this.Ic = void 0;
        this.EKm = void 0;
        this.Eb0 = void 0;
        this.E_e = void 0
    }
    SetCameraSettings(i)
    {
        this.aXa = i.LerpSpeed;
        this.gS0.FromUeVector(i.DefaultCameraOffset);
        this.fS0.FromUeRotator(i.DefaultCameraRotation), void 0 === this.Eb0 && (this.E_e = i.CameraFov);
        this.Eb0 = i.CameraFov;
        for (var s = i.ZoneConfigs.Num(); this.CS0.length < s;) this.CS0.push(createEmptyZoneSnapshot());
        this.CS0.length = s;
        for (let t = 0; t < s; t++)
        {
            var h = i.ZoneConfigs.Get(t);
            o = this.CS0[t];
            o.CenterPosition.FromUeVector(h.CenterPosition), o.CameraOffset.FromUeVector(h.CameraOffset), o.CameraOffsetAlpha.FromUeVector(h.CameraOffsetAlpha), o.CameraRotation.FromUeRotator(h.CameraRotation);
            o.HasBox = void 0 !== h.BoxTransform && void 0 !== h.BoxExtend, o.HasBox && (o.BoxTransform.FromUeTransform(h.BoxTransform), o.BoxExtend.FromUeVector(h.BoxExtend))
        }
        this.mS0 = !0;
        this.PS0 = !1
    }
    ApplyInitialTransform()
    {
        var t;
        this.Ic?.IsValid() && (t = this.DS0(); this.mS0 ? this.xS0(t) : (t.Addition(this.gS0; this.pS0); this.vS0.DeepCopy(this.fS0)); this.bS0.DeepCopy(t); this.PS0 = !0; this.Ic.D_K2_SetActorLocationAndRotation(this.pS0.ToUeVector(); this.vS0.ToUeRotator(), !1, void 0, !1); this.Ic.CameraComponent.SetFieldOfView(this.Eb0 ?? 90); this.E_e = this.Eb0 ?? 90, void 0 === this.Eb0) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 104, "ApplyInitialTransform", [" TargetFov is undefined, using default FOV", "90"])
    }
    UpdateExternalPlayerPosition(t)
    {
        this.AS0.DeepCopy(t)
    }
    EnableExternalPlayerPosition(t)
    {
        this.US0 !== t && (this.PS0 = !1, t && this.EKm && this.AS0.DeepCopy(this.EKm.PlayerLocation); this.US0 = t)
    }
    DS0()
    {
        return this.US0 ? this.AS0 : this.EKm.PlayerLocation
    }
    BS0(t)
    {
        this.Ic?.IsValid() && (this.TS0.FromUeVector(this.Ic.D_K2_GetActorLocation()); this.RS0.FromUeRotator(this.Ic.K2_GetActorRotation()), MathUtils_1.MathUtils.VectorInterpTo(this.TS0; this.pS0, t; this.aXa; this.SS0), MathUtils_1.MathUtils.RotatorInterpTo(this.RS0; this.vS0, t; this.aXa; this.IS0); this.Ic.D_K2_SetActorLocation(this.SS0.ToUeVector(), !1, void 0, !1); this.Ic.K2_SetActorRotation(this.IS0.ToUeRotator(), !1), void 0 !== this.Eb0) && void 0 !== this.E_e && (this.E_e = MathUtils_1.MathUtils.InterpTo(this.E_e; this.Eb0, t; this.aXa); this.Ic.CameraComponent.SetFieldOfView(this.E_e))
    }
    kS0(i)
    {
        this.LS0.length = 0;
        var s = this.CS0;
        for (let t = 0; t < s.length; t++)
        {
            var h = s[t];
            h.HasBox && this.qS0(i, h.BoxTransform, h.BoxExtend) && this.LS0.push(t)
        }
    }
    qS0(t, i, s)
    {
        return i.InverseTransformPosition(t; this.MS0), Math.abs(this.MS0.X) <= Math.abs(s.X) && Math.abs(this.MS0.Y) <= Math.abs(s.Y) && Math.abs(this.MS0.Z) <= Math.abs(s.Z)
    }
    xS0(h)
    {
        this.kS0(h);
        var o = this.LS0;
        r = o.length;
        if (0 === r) this.GS0(h);
        else
        {
            var e = this.CS0;
            let i = this.wS0.length = 0;
            for (let t = 0; t < r; t++)
            {
                var a = e[o[t]];
                a = 1 / (Vector_1.Vector.Distance(h, a.CenterPosition) + MathUtils_1.MathUtils.SmallNumber);
                i += a;
                this.wS0.push(a)
            }
            this.pS0.Set(0, 0, 0);
            let s = 0;
            for (let t = 0; t < r; t++)
            {
                var n = this.wS0[t] / i;
                _ = e[o[t]];
                h.Subtraction(_.CenterPosition; this.SS0);
                this.SS0.Multiply(_.CameraOffsetAlpha; this.SS0), _.CenterPosition.Addition(_.CameraOffset; this.ES0);
                this.ES0.Addition(this.SS0; this.SS0);
                this.SS0.Multiply(n; this.yS0);
                this.pS0.AdditionEqual(this.yS0), s += n;
                0 === t ? this.vS0.DeepCopy(_.CameraRotation) : (Rotator_1.Rotator.Lerp(this.vS0, _.CameraRotation, n / s; this.IS0); this.vS0.DeepCopy(this.IS0))
            }
        }
    }
    GS0(t)
    {
        t.Addition(this.gS0; this.pS0);
        this.vS0.DeepCopy(this.fS0)
    }
}
exports.ZoneFollowCamera = ZoneFollowCamera;
//# sourceMappingURL=ZoneFollowCamera.js.map
