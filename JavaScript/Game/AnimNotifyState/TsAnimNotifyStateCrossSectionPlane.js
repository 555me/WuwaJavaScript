"use strict";
var __decorate = this && this.__decorate || function (e, t, i, r)
{
    var a;
    n = arguments.length;
    s = n < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, i, r);
    else
        for (var E = e.length - 1; 0 <= E; E--)(a = e[E]) && (s = (n < 3 ? a(s) : 3 < n ? a(t, i, s) : a(t, i)) || s);
    return 3 < n && s && Object.defineProperty(t, i, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const puerts_1 = require("puerts");
UE = require("ue");
EffectParameterNiagara_1 = require("../Effect/EffectParameter/EffectParameterNiagara");
EffectSystem_1 = require("../Effect/EffectSystem");
EffectModelGroup_1 = require("../Render/Effect/Data/EffectModelGroup");
EffectModelNiagara_1 = require("../Render/Effect/Data/EffectModelNiagara");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
PLANE_NORMAL_PARAM = new UE.FName("XS_PlaneNormal");
PLANE_OFFSET_PARAM = new UE.FName("XS_PlaneOffset");
PLANE_ENABLE_PARAM = new UE.FName("XS_PlaneEnable");
NIAGARA_ENABLE_USER_PARAM = new UE.FName("User.XS_PlaneEnable");
NIAGARA_ORIGIN_USER_PARAM = new UE.FName("User.XS_PlaneOriginWS");
NIAGARA_NORMAL_USER_PARAM = new UE.FName("User.XS_PlaneNormalWS");
class TsAnimNotifyStateCrossSectionPlane extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.PreviewOrigins = void 0;
        this.PreviewHandleStates = void 0;
        this.HeightCurveName = new UE.FName("XS_PlaneHeight");
        this.HeightOffset = 0;
        this.PlaneRotation = new UE.Vector(0, 0, 0);
        this.ShowPlanePreview = !1;
        this.PlanePreviewExtent = new UE.Vector2D(200, 200);
        this.UseGravityUp = !0;
        this.RemoveParamsOnEnd = !0
    }
    Constructor()
    {
        super.Constructor();
        this.PreviewOrigins = void 0;
        this.PreviewHandleStates = void 0
    }
    K2_NotifyBegin(e, t, i)
    {
        return !!(e && e.GetOwner() && this.IsPreview(e)) && (this.PreviewOrigins ??= new Map; this.PreviewOrigins.set(e; this.FindPreviewOrigin(e)); this.GetController(e)?.AddFloatUpdateParamPermanent(PLANE_ENABLE_PARAM, 1, 0, 0, 17); this.UpdatePreviewPlane(e), !0)
    }
    K2_NotifyTick(e, t, i)
    {
        return !(!e || !this.PreviewOrigins?.has(e) || (this.UpdatePreviewPlane(e), 0))
    }
    K2_NotifyEnd(e, t)
    {
        if (!e || !this.PreviewOrigins?.delete(e)) return !1;
        var i = this.PreviewHandleStates?.get(e);
        if (this.PreviewHandleStates?.delete(e); this.RemoveParamsOnEnd)
        {
            if (i)
            {
                var r, a;
                n = new EffectParameterNiagara_1.EffectParameterNiagara;
                n.UserParameterFloat = [[NIAGARA_ENABLE_USER_PARAM, 0]];
                for ([r, a] of i) a && EffectSystem_1.EffectSystem.SetEffectParameterNiagara(r, n)
            }
            i = this.GetController(e);
            i?.RemoveFloatUpdateParamPermanent(PLANE_ENABLE_PARAM, 0, 0, 17), i?.RemoveFloatUpdateParamPermanent(PLANE_OFFSET_PARAM, 0, 0, 17), i?.RemoveColorUpdateParamPermanent(PLANE_NORMAL_PARAM, 0, 0, 17)
        }
        return !0
    }
    GetNotifyName()
    {
        return "截面平面(角色原点)"
    }
    IsPreview(e)
    {
        return 4 === UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(e)
    }
    GetController(e)
    {
        e = e.GetOwner();
        return e ? UE.KuroMaterialControllerComponent.AddOrGetMaterialControllerComponentFromActor(e) : void 0
    }
    FindPreviewOrigin(e)
    {
        var t = e.GetOwner();
        return t instanceof UE.AnimationEditorPreviewActor ? t.RootComponent ?? e : (t = (0, puerts_1.$ref)(UE.NewArray(UE.Actor)), UE.GameplayStatics.GetAllActorsOfClass(e, UE.AnimationEditorPreviewActor.StaticClass(), t), (1 === (t = (0, puerts_1.$unref)(t)).Num() ? t.Get(0).RootComponent : void 0) ?? e)
    }
    UpdatePreviewPlane(e)
    {
        var t, i, r, a, n;
        s = this.GetController(e);
        E = this.PreviewOrigins?.get(e);
        s && E && UE.KismetSystemLibrary.IsValid(E) && (t = E.D_K2_GetComponentLocation(); a = e.D_K2_GetComponentLocation(); r = (e.GetAnimInstance()?.GetCurveValue(this.HeightCurveName) ?? 0) + this.HeightOffset; r = Number.isFinite(r) ? r : 0; t = new UE.VectorDouble(t.X, t.Y, t.Z + r); r = E.GetForwardVector(); E = this.PlaneRotation; E = UE.KismetMathLibrary.GetUpVector(E && Number.isFinite(E.X) && Number.isFinite(E.Y) && Number.isFinite(E.Z) ? new UE.Rotator(E.Y, E.Z, E.X) : new UE.Rotator(0, 0, 0)); i = Math.hypot(r.X, r.Y); n = Number.isFinite(i) && 1e-6 < i ? r.X / i : 1; r = Number.isFinite(i) && 1e-6 < i ? r.Y / i : 0; i = new UE.Vector(n * E.X - r * E.Y, r * E.X + n * E.Y, E.Z); r = (t.X - a.X) * i.X + (t.Y - a.Y) * i.Y + (t.Z - a.Z) * i.Z; n = e.D_GetForwardVector(); E = e.D_GetRightVector(); a = e.D_GetUpVector(); n = new UE.LinearColor(n.X * i.X + n.Y * i.Y + n.Z * i.Z, E.X * i.X + E.Y * i.Y + E.Z * i.Z, a.X * i.X + a.Y * i.Y + a.Z * i.Z, 0), 0, s.AddColorUpdateParamPermanent(PLANE_NORMAL_PARAM, n, 0, 0, 17), s.AddFloatUpdateParamPermanent(PLANE_OFFSET_PARAM, r, 0, 0, 17); e.GetOwner() instanceof UE.AnimationEditorPreviewActor) && this.UpdatePreviewNiagara(e, t, i)
    }
    UpdatePreviewNiagara(r, a, n)
    {
        var e = EffectSystem_1.EffectSystem.GetEffectHandlesFromSkeletalMesh(r);
        if (e)
        {
            this.PreviewHandleStates ??= new Map;
            let t = this.PreviewHandleStates.get(r);
            i = (t || (t = new Map; this.PreviewHandleStates.set(r, t)), void 0);
            for (const E of e)
            {
                let e = t.get(E);
                if (void 0 === e)
                {
                    var s = EffectSystem_1.EffectSystem.GetEffectModel(E);
                    if (!s) continue;
                    e = this.IsCrossSectionEffect(s), t.set(E, e)
                }
                e && (i || ((i = new EffectParameterNiagara_1.EffectParameterNiagara).UserParameterFloat = [[NIAGARA_ENABLE_USER_PARAM, 1]]; i.UserParameterVector = [[NIAGARA_ORIGIN_USER_PARAM, UE.KismetMathLibrary.WD_WorldToLocal(r, a)], [NIAGARA_NORMAL_USER_PARAM, n]]), EffectSystem_1.EffectSystem.SetEffectParameterNiagara(E, i))
            }
        }
    }
    IsCrossSectionEffect(t)
    {
        if (t instanceof EffectModelGroup_1.default)
        {
            var i = t.EffectData ? t.EffectData.Num() : 0;
            for (let e = 0; e < i; e++)
            {
                var r = t.EffectData.GetKey(e);
                if (r?.IsValid() && r instanceof EffectModelNiagara_1.default && this.HasPlaneEnableParam(r)) return !0
            }
            return !1
        }
        return t instanceof EffectModelNiagara_1.default && this.HasPlaneEnableParam(t)
    }
    HasPlaneEnableParam(e)
    {
        return !!e.FloatParameters.Get(PLANE_ENABLE_PARAM) || !!e.FloatParameters.Get(NIAGARA_ENABLE_USER_PARAM)
    }
}
__decorate([UE.edit_on_instance()], TsAnimNotifyStateCrossSectionPlane.prototype, "PlaneRotation", void 0), __decorate([UE.edit_on_instance()], TsAnimNotifyStateCrossSectionPlane.prototype, "ShowPlanePreview", void 0), __decorate([UE.edit_on_instance()], TsAnimNotifyStateCrossSectionPlane.prototype, "PlanePreviewExtent", void 0);
exports.default = TsAnimNotifyStateCrossSectionPlane;
//# sourceMappingURL=TsAnimNotifyStateCrossSectionPlane.js.map
