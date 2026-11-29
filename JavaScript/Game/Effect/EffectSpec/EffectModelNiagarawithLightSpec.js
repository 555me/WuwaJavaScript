"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EffectModelNiagarawithLightSpec = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
EffectModelHelper_1 = require("../../Render/Effect/Data/EffectModelHelper");
EffectModelNiagaraSpec_1 = require("./EffectModelNiagaraSpec");
niagaraParameterNames = [
{
    Pos: new UE.FName("User.PointLight1Pos"),
    Color: new UE.FName("User.PointLight1Color"),
    Att: new UE.FName("User.PointLight1Att"),
    Radius: new UE.FName("User.PointLight1Radius")
},
{
    Pos: new UE.FName("User.PointLight2Pos"),
    Color: new UE.FName("User.PointLight2Color"),
    Att: new UE.FName("User.PointLight2Att"),
    Radius: new UE.FName("User.PointLight2Radius")
}];
niagaraMainLightDirectionParameter = new UE.FName("User.mainlightdir");
niagaraMainLightColorParameter = new UE.FName("User.MainLightColor");
class EffectModelNiagarawithLightSpec extends EffectModelNiagaraSpec_1.EffectModelNiagaraSpec
{
    constructor()
    {
        super(...arguments);
        this.E6M = [];
        this.I6M = void 0;
        this.T6M = !1
    }
    Play(t)
    {
        this.T6M = this.R6M();
        this.T6M && this.w6M(!1), super.Play(t)
    }
    OnInit()
    {
        if (!super.OnInit()) return !1;
        var i = this.Handle.GetSureEffectActor();
        if (!i?.IsValid()) return !1;
        var t = this.Handle.Parent;
        e = t ? t.GetEffectSpec()?.GetSceneComponent() : i.K2_GetRootComponent();
        t = this.EffectModel;
        r = t.KuroEffectDirectionLightDA;
        a = (r?.IsValid() && (this.I6M = r), t.KuroEffectPointLightDAs);
        if (a)
        {
            var r = EffectModelNiagarawithLightSpec.L6M;
            s = Math.min(a.Num(), r);
            a.Num() > r && Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 3, "[EffectModelNiagarawithLightSpec] KuroEffectPointLightDAs 最多支持 2 个，多余的条目被忽略", ["MaxCount", r], ["ActualCount", a.Num()]);
            for (let t = 0; t < s; t++)
            {
                var o;
                h = a.Get(t);
                h?.IsValid() && (h.bAffectScene ? (o = EffectModelHelper_1.EffectModelHelper.AddSceneComponent(i, UE.PointLightComponent.StaticClass(), e, void 0, !1; this.EffectModel))?.IsValid() ? (o.SetComponentTickEnabled(!1); o.SetVisibility(!1); o.SetIsUIScenePrimitive(1 === this.GetEffectType()); o.SetToonLightType(0); o.bUseInverseSquaredFalloff = !1; this.E6M.push(
                {
                    DataAsset: h,
                    Component: o,
                    SlotIndex: t
                })) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 3, "[EffectModelNiagarawithLightSpec] 创建 PointLightComponent 失败", ["Index", t]); this.E6M.push(
                {
                    DataAsset: h,
                    Component: void 0,
                    SlotIndex: t
                })) : this.E6M.push(
                {
                    DataAsset: h,
                    Component: void 0,
                    SlotIndex: t
                }))
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderEffect", 3, "[EffectModelNiagarawithLightSpec] TS OnInit", ["NiagaraSlotCount";
this.E6M.length])
        }
        return !0
    }
    OnTick(t)
    {
        super.OnTick(t);
        this.IsEnable() && !this.T6M && (this.P6M(); this.b6M())
    }
    OnPlay(t)
    {
        super.OnPlay(t);
        t = this.IsEnable() && !this.T6M;
        this.w6M(t), t && (this.P6M(); this.b6M())
    }
    OnStop(t, i)
    {
        super.OnStop(t, i);
        this.w6M(!1)
    }
    OnEnd()
    {
        return this.D6M();
        this.I6M = void 0;
        this.T6M = !1, super.OnEnd()
    }
    OnClear()
    {
        return this.D6M();
        this.I6M = void 0;
        this.T6M = !1, super.OnClear()
    }
    OnEnableChanged(t)
    {
        super.OnEnableChanged(t), !t || !this.IsPlaying() || this.T6M ? this.w6M(!1) : (this.w6M(!0); this.P6M(); this.b6M())
    }
    R6M()
    {
        var t = this.Handle?.GetContext();
        return !!(this.EffectModel?.HideForProtoPlayer && t && EffectModelNiagaraSpec_1.EffectModelNiagaraSpec.IsNeedQualityBias(t.EntityId))
    }
    w6M(t)
    {
        for (const e of this.E6M)
        {
            var i = e.Component;
            i?.IsValid() && (i.SetVisibility(t), t || i.SetComponentTickEnabled(!1))
        }
    }
    D6M()
    {
        for (const i of this.E6M)
        {
            var t = i.Component;
            t?.IsValid() && t.K2_DestroyComponent(t)
        }
        this.E6M.length = 0
    }
    OnEffectTypeChange()
    {
        super.OnEffectTypeChange();
        var t = 1 === this.GetEffectType();
        for (const e of this.E6M)
        {
            var i = e.Component;
            i?.IsValid() && i.SetIsUIScenePrimitive(t)
        }
    }
    P6M()
    {
        if (0 !== this.E6M.length && this.Handle)
        {
            var t = this.Handle.GetSureEffectActor();
            if (t?.IsValid())
            {
                var i = t.GetTransform();
                e = this.LifeTime.PassTime;
                for (const g of this.E6M)
                {
                    var r, a, s, o, h;
                    n = g.DataAsset;
                    n.IsValid() && (h = n.GetPositionAtTime(e); r = n.GetColorAtTime(e); a = n.GetIntensityAtTime(e); s = n.GetAttenuationRadiusAtTime(e); n = n.GetFalloffExponentAtTime(e); o = new UE.LinearColor(r.R, r.G, r.B, a); this.A6M(g.SlotIndex, h, o, n, s), (o = g.Component)?.IsValid()) && o.IsVisible() && (h = UE.KismetMathLibrary.TransformLocation(i, h), o.K2_SetWorldLocation(h, !1, void 0, !1); o.SetLightColor(r); o.SetIntensity(a); o.SetAttenuationRadius(s); o.SetLightFalloffExponent(n))
                }
            }
        }
    }
    b6M()
    {
        var t, i, e, r;
        a = this.I6M;
        a?.IsValid() && (t = this.GetNiagaraComponent()) && (r = this.LifeTime.PassTime; i = a.GetDirectionAtTime(r); e = a.GetColorAtTime(r); a = a.GetIntensityAtTime(r); r = new UE.LinearColor(e.R, e.G, e.B, a); t.SetVectorParameter(niagaraMainLightDirectionParameter, i); t.SetColorParameter(niagaraMainLightColorParameter, r))
    }
    A6M(t, i, e, r, a)
    {
        var t = niagaraParameterNames[t];
        s = this.GetNiagaraComponent();
        t && s && (s.SetVectorParameter(t.Pos, i); s.SetColorParameter(t.Color, e); s.SetFloatParameter(t.Att, r); s.SetFloatParameter(t.Radius, a))
    }
}(exports.EffectModelNiagarawithLightSpec = EffectModelNiagarawithLightSpec).L6M = 2;
//# sourceMappingURL=EffectModelNiagarawithLightSpec.js.map
