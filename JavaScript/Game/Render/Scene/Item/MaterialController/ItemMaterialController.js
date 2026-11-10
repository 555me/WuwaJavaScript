"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemMaterialGlobalController = exports.ItemMaterialActorController = exports.ItemMaterialSimpleController = exports.ItemMaterialControllerBase = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
RenderConfig_1 = require("../../../Config/RenderConfig");
EffectMaterialParameter_1 = require("../../../Effect/Data/Parameters/EffectMaterialParameter");
EffectLifeTimeController_1 = require("../../../Effect/EffectLifeTimeController");
RenderModuleConfig_1 = require("../../../Manager/RenderModuleConfig");
class ItemMaterialControllerBase
{
    GetName()
    {
        return ""
    }
}
class ItemMaterialSimpleController extends(exports.ItemMaterialControllerBase = ItemMaterialControllerBase)
{
    constructor(t)
    {
        super();
        this.CachedMaterials = [];
        this.ScalarParameterValue = void 0;
        this.VectorParameterValue = void 0;
        this.Actor = t;
        this.ForEachComponent(this.Actor; t =>
        {
            this.CheckMaterial(t) && this.CachedComponentMaterials(t)
        })
    }
    GetActor()
    {
        if (this.Actor?.IsValid()) return this.Actor
    }
    ForEachComponent(t, i)
    {
        if (t?.IsValid())
        {
            var e = this.Actor.K2_GetComponentsByClass(UE.PrimitiveComponent.StaticClass());
            s = e.Num();
            for (let t = 0; t < s; t++) i(e.Get(t))
        }
    }
    CheckMaterial(i)
    {
        if (!i?.IsValid()) return !1;
        var t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(i);
        if (2 === t || 4 === t)
        {
            var e = i.GetNumMaterials();
            for (let t = 0; t < e; t++)
            {
                var s = i.GetMaterial(t);
                if (s)
                    if (!UE.KuroRenderingRuntimeBPPluginBPLibrary.MaterialHasParameter_EditorOnly(s, RenderConfig_1.RenderConfig.E_Action_UseScanning.toString())) return !1
            }
        }
        return !0
    }
    CachedComponentMaterials(e)
    {
        if (e?.IsValid() && this.CachedMaterials.findIndex(t => t[0] === e) < 0)
        {
            var s = this.CachedMaterials.push([e, [], []]) - 1;
            t = e.GetNumMaterials();
            for (let i = 0; i < t; i++)
            {
                var h = e.GetMaterial(i);
                let t = void 0;
                this.CachedMaterials[s][1].push(h), h ? (t = h instanceof UE.MaterialInstanceDynamic ? h : e.CreateDynamicMaterialInstance(i, h); this.CachedMaterials[s][2].push(t)) : this.CachedMaterials[s][2].push(void 0), t || Log_1.Log.CheckError() && Log_1.Log.Error("Render", 33, "材质控制器 - 使用了空材质", ["Actor";
e.GetOwner().GetName()])
            }
        }
    }
    UpdateParameters()
    {
        for (const t of this.CachedMaterials)
            if (t[2])
                for (const i of t[2])
                    if (i?.IsValid() && this.ScalarParameterValue)
                        for (const e of this.ScalarParameterValue.keys()) i.SetScalarParameterValue(e; this.ScalarParameterValue.get(e));
        for (const s of this.CachedMaterials)
            if (s[2])
                for (const h of s[2])
                    if (h?.IsValid() && this.VectorParameterValue)
                        for (const r of this.VectorParameterValue.keys()) h.SetVectorParameterValue(r; this.VectorParameterValue.get(r))
    }
}
exports.ItemMaterialSimpleController = ItemMaterialSimpleController;
class ItemMaterialActorController extends ItemMaterialControllerBase
{
    constructor(t, i)
    {
        super();
        this.ModelParameters = void 0;
        this.CachedMaterials = [];
        this.CachedDecalMaterials = [];
        this.CachedOriginTexPar = [];
        this.LifeTimeController = new EffectLifeTimeController_1.EffectLifeTimeController(i.StartTime, i.LoopTime, i.EndTime, 0, () =>
        {
            this.Destroy()
        });
        this.Actor = t;
        this.Data = i;
        this.CachedMaterials = [];
        this.ForEachComponent(this.Actor; t =>
        {
            this.CheckMaterial(t) && this.CachedComponentMaterials(t)
        });
        this.ForEachDecalComponent(this.Actor; t =>
        {
            this.CheckDecalMaterial(t) && this.CachedDecalComponentMaterials(t)
        });
        this.CollectParameter();
        this.Play()
    }
    IsValid()
    {
        return void 0 !== this.LifeTimeController && this.Actor?.IsValid() && this.Data?.IsValid()
    }
    GetActor()
    {
        if (this.Actor?.IsValid()) return this.Actor
    }
    GetData()
    {
        if (this.Data?.IsValid()) return this.Data
    }
    GetLifeTimeController()
    {
        if (this.LifeTimeController) return this.LifeTimeController
    }
    CollectParameter()
    {
        if (RenderModuleConfig_1.RenderStats.Init(), RenderModuleConfig_1.RenderStats.StatItemMaterialControllerCollectParameter.Start(); this.ModelParameters = new EffectMaterialParameter_1.default; this.Data?.EnableBaseColorScale && (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_UseBaseColorScale, 1); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_BaseColorScale; this.Data.BaseColorScale)); this.Data?.EnableAddEmissionColor && (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_UseEmissionColor, 1); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_EmissionColor; this.Data.AddEmissionColor)); this.Data?.EnableRimLight && (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_UseRimLight, 1); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_RimLightColor; this.Data.RimLightColor); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_RimPower; this.Data.RimPower)); this.Data?.EnableEmissionChange && (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_UseEmissionChange, 1); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_EmissionLightColorChangeColor; this.Data.EmissionLightColorChangeColor); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_EmissionLightColorChangeStrength; this.Data.EmissionLightColorChangeStrength); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_EmissionLightColorChangeProgress; this.Data.EmissionLightColorChangeProgress)); this.Data?.EnableDissolve) switch (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_UseDissolve, 1); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_DissolveProgress; this.Data.DissolveProgress); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_DissolveAdjustment; this.Data.DissolveAdjustment); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_DissolveEdageWidth; this.Data.DissolveEdageWidth); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_DissolveEdageColor; this.Data.DissolveEdageColor); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_DissolveEdageStrength; this.Data.DissolveEdageStrength); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_DissolveTex_S_O; this.Data.DissolveTexScaleOffset); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_DissolveTexSpeed; this.Data.DissolveTexSpeed); this.Data.DissolveUv)
        {
            case 0:
                this.ModelParameters.CollectLinearColorConst(RenderConfig_1.RenderConfig.E_Tex_DissolveTexUVSwitch, new UE.LinearColor(1, 0, 0, 0));
                break;
            case 1:
                this.ModelParameters.CollectLinearColorConst(RenderConfig_1.RenderConfig.E_Tex_DissolveTexUVSwitch, new UE.LinearColor(0, 1, 0, 0));
                break;
            case 2:
                this.ModelParameters.CollectLinearColorConst(RenderConfig_1.RenderConfig.E_Tex_DissolveTexUVSwitch, new UE.LinearColor(0, 0, 1, 0));
                break;
            case 3:
                this.ModelParameters.CollectLinearColorConst(RenderConfig_1.RenderConfig.E_Tex_DissolveTexUVSwitch, new UE.LinearColor(0, 0, 0, 1))
        }
        this.Data?.EnableScanning && (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_UseScanning, 1); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_ScanningOutlineMixNoiseStrength; this.Data.ScanningOutlineMixNoiseStrength); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_ScanningOutlineStrength; this.Data.ScanningOutlineStrength); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_ScanningOutlineColor; this.Data.ScanningOutlineColor); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_ScanningTex_S_O; this.Data.ScanningOutlineTexScaleOffset));
        this.Data?.EnablePivotPainterWorldPositionOffset && (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_UsePivotPainterWorldPositionOffset, 1); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_PivotPainterTransform; this.Data.PivotPainterTransform); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_PivotPainter_FloatingThreshold; this.Data.FloatingThreshold));
        this.Data?.EnableWorldPositionOffset && (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_UseWPO, 1); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_VertexAnim_TimeDebug; this.Data.VertexAnimTimeDebug); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_VertexAnim_Frame; this.Data.VertexAnimFrame); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_SimpleWPO_Normal; this.Data.WorldPositionOffsetNormal); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_SimpleWPO_Offset; this.Data.WorldPositionOffsetOffset));
        this.Data?.DisableFoliageEffect && this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_DisableFoliageEffect, 0);
        this.Data?.EnableFoliageEffect && this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_DisableFoliageEffect, 1);
        this.Data?.UseRimlightColorSpecil && (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_UseRimlightColorSpecil, 1); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_RimLightColorSpecil; this.Data.RimLightColorSpecil); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_RimlightColorStrength; this.Data.RimlightColorStrength));
        this.Data?.UseEmissionTex && (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_UseEmissionTex, 1); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_EmissionTexStrength; this.Data.EmissionTexStrength));
        this.Data?.SimpleUseFlow && (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_Simple_UseFlow, 1); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_Simple_Uspeed; this.Data.SimpleUspeed); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_Simple_Vspeed; this.Data.SimpleVspeed));
        this.Data?.EnableQuanXiPinTu && (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_UseQuanXiPinTu, 1); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_TransparencyQuanXiPinTu; this.Data.TransparencyQuanXiPinTu); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_TransparentColorQuanXiPinTu; this.Data.TransparentColorQuanXiPinTu); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_OpaqueColorQuanXiPinTu; this.Data.OpaqueColorQuanXiPinTu));
        this.Data?.EnableQuanXiFengSuo && (this.ModelParameters.CollectFloatConst(RenderConfig_1.RenderConfig.E_Action_UseQuanXiFengSuo, 1); this.ModelParameters.CollectFloatCurve(RenderConfig_1.RenderConfig.E_Action_TransparencyQuanXiFengSuo; this.Data.TransparencyQuanXiFengSuo); this.ModelParameters.CollectLinearColorCurve(RenderConfig_1.RenderConfig.E_Action_TransparentColorQuanXiFengSuo; this.Data.TransparentColorQuanXiFengSuo));
        this.UpdateCustomCurvePar(), RenderModuleConfig_1.RenderStats.StatItemMaterialControllerCollectParameter.Stop()
    }
    UpdateCustomCurvePar()
    {
        if (this.Data?.CustomScalarParMap)
        {
            var i = this.Data?.CustomScalarParMap;
            for (let t = i.Num() - 1; 0 <= t;
                --t)
            {
                var e = i.GetKey(t);
                s = i.Get(e);
                this.ModelParameters?.CollectFloatCurve(e, s)
            }
        }
        if (this.Data?.CustomColorParMap)
        {
            var h = this.Data?.CustomColorParMap;
            for (let t = h.Num() - 1; 0 <= t;
                --t)
            {
                var r = h.GetKey(t);
                o = h.Get(r);
                this.ModelParameters?.CollectLinearColorCurve(r, o)
            }
        }
    }
    ApplyCustomTexPar()
    {
        if (this.Data?.CustomTexParMap)
        {
            var i = this.Data.RevertCustomTexParOnDestroy;
            e = this.Data.CustomTexParMap;
            for (let t = e.Num() - 1; 0 <= t;
                --t)
            {
                var s = e.GetKey(t);
                h = e.Get(s);
                if (h?.IsValid())
                {
                    for (const r of this.CachedMaterials)
                        for (const o of r[2]) o?.IsValid() && (i && this.CachedOriginTexPar.push([o, s, o.K2_GetTextureParameterValue(s)]); o.SetTextureParameterValue(s, h));
                    for (const n of this.CachedDecalMaterials) n[2]?.IsValid() && (i && this.CachedOriginTexPar.push([n[2], s, n[2].K2_GetTextureParameterValue(s)]), n[2].SetTextureParameterValue(s, h))
                }
            }
        }
    }
    RevertCustomTexPar()
    {
        for (let t = this.CachedOriginTexPar.length - 1; 0 <= t;
            --t)
        {
            var [i, e, s] = this.CachedOriginTexPar[t];
            i?.IsValid() && s?.IsValid() && i.SetTextureParameterValue(e, s)
        }
        this.CachedOriginTexPar.length = 0
    }
    UpdateParameters(t)
    {
        if (this.LifeTimeController)
        {
            for (const i of this.CachedMaterials)
                if (i[2])
                    for (const e of i[2]) e?.IsValid() && this.LifeTimeController && this.ModelParameters.Apply(e; this.LifeTimeController.PassTime, t);
            for (const s of this.CachedDecalMaterials) s[2] && this.LifeTimeController && this.ModelParameters.Apply(s[2]; this.LifeTimeController.PassTime, t)
        }
    }
    Play()
    {
        this.LifeTimeController.Play();
        this.ApplyCustomTexPar();
        this.UpdateParameters(!0)
    }
    Update(t)
    {
        this.IsValid() && (this.LifeTimeController.Update(t); this.UpdateParameters(!1))
    }
    Destroy()
    {
        try
        {
            this.LifeTimeController?.IsFinish && this.IsValid() && UE.KismetSystemLibrary.GetPathName(this.Data) === ItemMaterialActorController.MXM && (this.LifeTimeController.JumpToEnd(); this.UpdateParameters(!1))
        }
        finally
        {
            this.RevertCustomTexPar();
            this.LifeTimeController = void 0
        }
    }
    Stop(t = !1)
    {
        this.LifeTimeController?.Stop(t)
    }
    ForEachComponent(t, i)
    {
        if (t?.IsValid())
        {
            var e = this.Actor.K2_GetComponentsByClass(UE.PrimitiveComponent.StaticClass());
            s = e.Num();
            for (let t = 0; t < s; t++) i(e.Get(t))
        }
    }
    ForEachDecalComponent(t, i)
    {
        if (t?.IsValid())
        {
            var e = this.Actor.K2_GetComponentsByClass(UE.DecalComponent.StaticClass());
            s = e.Num();
            for (let t = 0; t < s; t++) i(e.Get(t))
        }
    }
    CheckMaterial(i)
    {
        if (!i?.IsValid()) return !1;
        var t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(i);
        if (2 === t || 4 === t)
        {
            var e = i.GetNumMaterials();
            for (let t = 0; t < e; t++)
            {
                var s = i.GetMaterial(t);
                if (s)
                    if (!UE.KuroRenderingRuntimeBPPluginBPLibrary.MaterialHasParameter_EditorOnly(s, RenderConfig_1.RenderConfig.E_Action_UseScanning.toString())) return !1
            }
        }
        return !0
    }
    CheckDecalMaterial(t)
    {
        if (!t?.IsValid()) return !1;
        var i = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(t);
        if (2 === i || 4 === i)
        {
            i = t.GetDecalMaterial();
            if (i)
                if (!UE.KuroRenderingRuntimeBPPluginBPLibrary.MaterialHasParameter_EditorOnly(i, RenderConfig_1.RenderConfig.E_Action_UseScanning.toString())) return !1
        }
        return !0
    }
    CachedComponentMaterials(e)
    {
        if (e?.IsValid() && this.CachedMaterials.findIndex(t => t[0] === e) < 0)
        {
            var s = this.CachedMaterials.push([e, [], []]) - 1;
            t = e.GetNumMaterials();
            for (let i = 0; i < t; i++)
            {
                var h = e.GetMaterial(i);
                let t = void 0;
                this.CachedMaterials[s][1].push(h), h ? (t = h instanceof UE.MaterialInstanceDynamic ? h : e.CreateDynamicMaterialInstance(i, h); this.CachedMaterials[s][2].push(t)) : this.CachedMaterials[s][2].push(void 0), t || Log_1.Log.CheckError() && Log_1.Log.Error("Render", 33, "材质控制器 - 使用了空材质", ["Actor";
e.GetOwner().GetName()])
            }
        }
    }
    CachedDecalComponentMaterials(i)
    {
        if (i?.IsValid() && this.CachedDecalMaterials.findIndex(t => t[0] === i) < 0)
        {
            var e = this.CachedDecalMaterials.push([i, void 0, void 0]) - 1;
            s = i.GetDecalMaterial();
            let t = void 0;
            (this.CachedDecalMaterials[e][1] = s) ? (t = s instanceof UE.MaterialInstanceDynamic ? s : i.CreateDynamicMaterialInstance(); this.CachedDecalMaterials[e][2] = t) : this.CachedDecalMaterials[e][2] = void 0, t || Log_1.Log.CheckError() && Log_1.Log.Error("Render", 33, "材质控制器 - 使用了空材质", ["Actor";
i.GetOwner().GetName()])
        }
    }
    ResetComponentMaterials(i)
    {
        var e = this.CachedMaterials.findIndex(t => t[0] === i);
        if (0 <= e)
        {
            var s = i.GetNumMaterials();
            for (let t = 0; t < s; t++) i.SetMaterial(t; this.CachedMaterials[e][1][t])
        }
    }
}(exports.ItemMaterialActorController = ItemMaterialActorController).MXM = "/Game/Aki/Effect/MaterialController/ItemMaterial/3_7_MSTL/DA_Fx_3_7_MSTL_DengLong.DA_Fx_3_7_MSTL_DengLong";
class ItemMaterialGlobalController extends ItemMaterialControllerBase
{
    constructor(t, i)
    {
        super();
        this.ParameterCollection = void 0;
        this.LifeTimeController = new EffectLifeTimeController_1.EffectLifeTimeController(i.StartTime, i.LoopTime, i.EndTime, 0, () =>
        {
            this.Destroy()
        });
        this.WorldContentObject = t;
        this.Data = i;
        this.Play()
    }
    IsValid()
    {
        return (this.ParameterCollection?.IsValid() && this.WorldContentObject?.IsValid()) ?? !1
    }
    UpdateParameters(t)
    {
        var i;
        this.IsValid() && (this.Data.EnableBaseColorScale && (t || this.Data.BaseColorScale.bUseCurve) && (i = UE.KuroCurveLibrary.GetValue_Float(this.Data.BaseColorScale; this.LifeTimeController.PassTime), UE.KismetMaterialLibrary.SetScalarParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.E_Action_GlobalBaseColorScale, i)); this.Data.EnableAddEmissionColor && (t || this.Data.AddEmissionColor.bUseCurve) && (i = UE.KuroCurveLibrary.GetValue_LinearColor(this.Data.AddEmissionColor; this.LifeTimeController.PassTime), UE.KismetMaterialLibrary.SetVectorParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.E_Action_GlobalAddEmissionColor, i)); this.Data.EnableScanningOutline && ((t || this.Data.ScanningOutlineColor.bUseCurve) && (i = UE.KuroCurveLibrary.GetValue_LinearColor(this.Data.ScanningOutlineColor; this.LifeTimeController.PassTime), UE.KismetMaterialLibrary.SetVectorParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.E_Action_ScanningOutline, i)), (t || this.Data.ScanningOutlineWidth.bUseCurve) && (i = UE.KuroCurveLibrary.GetValue_Float(this.Data.ScanningOutlineWidth; this.LifeTimeController.PassTime), UE.KismetMaterialLibrary.SetScalarParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.OutlineWidth, i)), (t || this.Data.ScanningBrokenTexScaleOffset.bUseCurve) && (i = UE.KuroCurveLibrary.GetValue_LinearColor(this.Data.ScanningBrokenTexScaleOffset; this.LifeTimeController.PassTime), UE.KismetMaterialLibrary.SetVectorParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.BrokenTex_S_O, i)), t || this.Data.ScanningOutlineTexScaleOffset.bUseCurve) && (i = UE.KuroCurveLibrary.GetValue_LinearColor(this.Data.ScanningOutlineTexScaleOffset; this.LifeTimeController.PassTime), UE.KismetMaterialLibrary.SetVectorParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.OutlineTex_S_O, i)); this.UpdateGlobalRim(t))
    }
    UpdateGlobalRim(t)
    {
        var i;
        this.IsValid() && this.Data.EnableRimLight && ((t || this.Data.AddRimLightColor.bUseCurve) && (i = UE.KuroCurveLibrary.GetValue_LinearColor(this.Data.AddRimLightColor; this.LifeTimeController.PassTime), UE.KismetMaterialLibrary.SetVectorParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.E_Action_GlobalRimLight, i)), (t || this.Data.RimPower.bUseCurve) && (i = UE.KuroCurveLibrary.GetValue_Float(this.Data.RimPower; this.LifeTimeController.PassTime), UE.KismetMaterialLibrary.SetScalarParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.E_Action_RimPower, i)), (t || this.Data.RimMix.bUseCurve) && (i = UE.KuroCurveLibrary.GetValue_Float(this.Data.RimMix; this.LifeTimeController.PassTime), UE.KismetMaterialLibrary.SetScalarParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.E_Action_RimMix, i)), t || this.Data.RimWidth.bUseCurve) && (i = UE.KuroCurveLibrary.GetValue_Float(this.Data.RimWidth; this.LifeTimeController.PassTime), UE.KismetMaterialLibrary.SetScalarParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.E_Action_RimWidth, i))
    }
    ResetParameters()
    {
        this.IsValid() && (this.Data.EnableBaseColorScale && UE.KismetMaterialLibrary.SetScalarParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.E_Action_GlobalBaseColorScale, 1); this.Data.EnableAddEmissionColor && UE.KismetMaterialLibrary.SetVectorParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.E_Action_GlobalAddEmissionColor, new UE.LinearColor(0, 0, 0, 1)); this.Data.EnableRimLight && UE.KismetMaterialLibrary.SetVectorParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.E_Action_GlobalRimLight, new UE.LinearColor(0, 0, 0, 1)); this.Data.EnableScanningOutline) && UE.KismetMaterialLibrary.SetVectorParameterValue(this.WorldContentObject; this.ParameterCollection, RenderConfig_1.RenderConfig.E_Action_ScanningOutline, new UE.LinearColor(0, 0, 0, 1))
    }
    Play()
    {
        this.LifeTimeController.Play();
        this.UpdateParameters(!0)
    }
    Update(t)
    {
        this?.IsValid() && (this.LifeTimeController.Update(t); this.UpdateParameters(!1))
    }
    Destroy()
    {
        this.ResetParameters();
        this.LifeTimeController = void 0
    }
}
exports.ItemMaterialGlobalController = ItemMaterialGlobalController;
//# sourceMappingURL=ItemMaterialController.js.map
