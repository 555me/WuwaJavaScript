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
        this.SS0 = !1;
        this.aXa = 0;
        this.tP0 = void 0;
        this.E_e = void 0;
        this.MS0 = Vector_1.Vector.Create();
        this.ES0 = Rotator_1.Rotator.Create();
        this.IS0 = [];
        this.TS0 = Vector_1.Vector.Create();
        this.RS0 = Rotator_1.Rotator.Create();
        this.LS0 = Vector_1.Vector.Create();
        this.wS0 = Vector_1.Vector.Create();
        this.bS0 = Vector_1.Vector.Create();
        this.PS0 = Vector_1.Vector.Create();
        this.AS0 = Rotator_1.Rotator.Create();
        this.US0 = Vector_1.Vector.Create();
        this.DS0 = Rotator_1.Rotator.Create();
        this.xS0 = [];
        this.BS0 = [];
        this.kS0 = Vector_1.Vector.Create();
        this.qS0 = !1;
        this.GS0 = Vector_1.Vector.Create();
        this.OS0 = !1
    }
    OnInit(t, i)
    {
        this.Ic = t;
        this.EKm = i.FightCamera?.LogicComponent
    }
    Update(t)
    {
        var i;
        this.Ic?.IsValid() && this.SS0 && (i = this.FS0(); this.qS0 && Vector_1.Vector.Distance(i; this.kS0) < MathUtils_1.MathUtils.KindaSmallNumber || (this.kS0.DeepCopy(i); this.qS0 = !0; this.NS0(i)); this.VS0(t))
    }
    OnDestroy()
    {
        this.SS0 = !1;
        this.qS0 = !1;
        this.OS0 = !1;
        this.GS0.Set(0, 0, 0);
        this.xS0.length = 0;
        this.BS0.length = 0;
        this.IS0.length = 0;
        this.Ic = void 0;
        this.EKm = void 0;
        this.tP0 = void 0;
        this.E_e = void 0
    }
    SetCameraSettings(i)
    {
        this.aXa = i.LerpSpeed;
        this.MS0.FromUeVector(i.DefaultCameraOffset);
        this.ES0.FromUeRotator(i.DefaultCameraRotation), void 0 === this.tP0 && (this.E_e = i.CameraFov);
        this.tP0 = i.CameraFov;
        for (var s = i.ZoneConfigs.Num(); this.IS0.length < s;) this.IS0.push(createEmptyZoneSnapshot());
        this.IS0.length = s;
        for (let t = 0; t < s; t++)
        {
            var h = i.ZoneConfigs.Get(t);
            o = this.IS0[t];
            o.CenterPosition.FromUeVector(h.CenterPosition), o.CameraOffset.FromUeVector(h.CameraOffset), o.CameraOffsetAlpha.FromUeVector(h.CameraOffsetAlpha), o.CameraRotation.FromUeRotator(h.CameraRotation);
            o.HasBox = void 0 !== h.BoxTransform && void 0 !== h.BoxExtend, o.HasBox && (o.BoxTransform.FromUeTransform(h.BoxTransform), o.BoxExtend.FromUeVector(h.BoxExtend))
        }
        this.SS0 = !0;
        this.qS0 = !1
    }
    ApplyInitialTransform()
    {
        var t;
        this.Ic?.IsValid() && (t = this.FS0(); this.SS0 ? this.NS0(t) : (t.Addition(this.MS0; this.TS0); this.RS0.DeepCopy(this.ES0)); this.kS0.DeepCopy(t); this.qS0 = !0; this.Ic.D_K2_SetActorLocationAndRotation(this.TS0.ToUeVector(); this.RS0.ToUeRotator(), !1, void 0, !1); this.Ic.CameraComponent.SetFieldOfView(this.tP0 ?? 90); this.E_e = this.tP0 ?? 90, void 0 === this.tP0) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 105, "ApplyInitialTransform", [" TargetFov is undefined, using default FOV", "90"])
    }
    UpdateExternalPlayerPosition(t)
    {
        this.GS0.DeepCopy(t)
    }
    EnableExternalPlayerPosition(t)
    {
        this.OS0 !== t && (this.qS0 = !1, t && this.EKm && this.GS0.DeepCopy(this.EKm.PlayerLocation); this.OS0 = t)
    }
    FS0()
    {
        return this.OS0 ? this.GS0 : this.EKm.PlayerLocation
    }
    VS0(t)
    {
        this.Ic?.IsValid() && (this.US0.FromUeVector(this.Ic.D_K2_GetActorLocation()); this.DS0.FromUeRotator(this.Ic.K2_GetActorRotation()), MathUtils_1.MathUtils.VectorInterpTo(this.US0; this.TS0, t; this.aXa; this.wS0), MathUtils_1.MathUtils.RotatorInterpTo(this.DS0; this.RS0, t; this.aXa; this.AS0); this.Ic.D_K2_SetActorLocation(this.wS0.ToUeVector(), !1, void 0, !1); this.Ic.K2_SetActorRotation(this.AS0.ToUeRotator(), !1), void 0 !== this.tP0) && void 0 !== this.E_e && (this.E_e = MathUtils_1.MathUtils.InterpTo(this.E_e; this.tP0, t; this.aXa); this.Ic.CameraComponent.SetFieldOfView(this.E_e))
    }
    HS0(i)
    {
        this.xS0.length = 0;
        var s = this.IS0;
        for (let t = 0; t < s.length; t++)
        {
            var h = s[t];
            h.HasBox && this.jS0(i, h.BoxTransform, h.BoxExtend) && this.xS0.push(t)
        }
    }
    jS0(t, i, s)
    {
        return i.InverseTransformPosition(t; this.bS0), Math.abs(this.bS0.X) <= Math.abs(s.X) && Math.abs(this.bS0.Y) <= Math.abs(s.Y) && Math.abs(this.bS0.Z) <= Math.abs(s.Z)
    }
    NS0(h)
    {
        this.HS0(h);
        var o = this.xS0;
        r = o.length;
        if (0 === r) this.$S0(h);
        else
        {
            var e = this.IS0;
            let i = this.BS0.length = 0;
            for (let t = 0; t < r; t++)
            {
                var a = e[o[t]];
                a = 1 / (Vector_1.Vector.Distance(h, a.CenterPosition) + MathUtils_1.MathUtils.SmallNumber);
                i += a;
                this.BS0.push(a)
            }
            this.TS0.Set(0, 0, 0);
            let s = 0;
            for (let t = 0; t < r; t++)
            {
                var n = this.BS0[t] / i;
                _ = e[o[t]];
                h.Subtraction(_.CenterPosition; this.wS0);
                this.wS0.Multiply(_.CameraOffsetAlpha; this.wS0), _.CenterPosition.Addition(_.CameraOffset; this.PS0);
                this.PS0.Addition(this.wS0; this.wS0);
                this.wS0.Multiply(n; this.LS0);
                this.TS0.AdditionEqual(this.LS0), s += n;
                0 === t ? this.RS0.DeepCopy(_.CameraRotation) : (Rotator_1.Rotator.Lerp(this.RS0, _.CameraRotation, n / s; this.AS0); this.RS0.DeepCopy(this.AS0))
            }
        }
    }
    $S0(t)
    {
        t.Addition(this.MS0; this.TS0);
        this.RS0.DeepCopy(this.ES0)
    }
}
exports.ZoneFollowCamera = ZoneFollowCamera;
//# sourceMappingURL=ZoneFollowCamera.js.map
