"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiModelUtil = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
ModelUtil_1 = require("../../../Core/Utils/ModelUtil");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EffectSystem_1 = require("../../Effect/EffectSystem");
Global_1 = require("../../Global");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterNameDefines_1 = require("../../NewWorld/Character/Common/CharacterNameDefines");
UiLayer_1 = require("../../Ui/UiLayer");
EffectUtil_1 = require("../../Utils/EffectUtil");
RoleUtils_1 = require("../RoleUi/RoleUtils");
WorldMapUtil_1 = require("../WorldMap/WorldMapUtil");
class UiModelUtil
{
    static PlayEffectOnRootByPath(e, t)
    {
        var a = e.CheckGetComponent(4);
        e = e.CheckGetComponent(1)?.MainMeshComponent;
        e ? a?.PlayEffectOnRoot(t, e, CharacterNameDefines_1.CharacterNameDefines.ROOT, !0) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 44, "MainMeshComponent为空")
    }
    static PlayEffectOnRoot(e, t)
    {
        t = EffectUtil_1.EffectUtil.GetEffectPath(t);
        this.PlayEffectOnRootByPath(e, t)
    }
    static PlayEffectOnRootWithCallback(e, t, a)
    {
        var r = e.CheckGetComponent(4);
        e = e.CheckGetComponent(1);
        t = EffectUtil_1.EffectUtil.GetEffectPath(t);
        e = e?.MainMeshComponent;
        e ? r && (r = r.PlayEffectByPath(t, e, CharacterNameDefines_1.CharacterNameDefines.ROOT, !0, !1, Vector_1.Vector.ZeroVectorDouble, Rotator_1.Rotator.ZeroRotator, Vector_1.Vector.OneVectorDouble, !0), EffectSystem_1.EffectSystem.AddFinishCallback(r, a)) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 44, "MainMeshComponent为空")
    }
    static PlayEffectAtRootComponentByPath(e, t)
    {
        var a = e.CheckGetComponent(4);
        e = e.CheckGetComponent(1)?.Actor?.RootComponent;
        e ? a?.PlayEffectOnRoot(t, e, FNameUtil_1.FNameUtil.EMPTY, !0) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 44, "Actor为空")
    }
    static PlayEffectAtRootComponent(e, t)
    {
        t = EffectUtil_1.EffectUtil.GetEffectPath(t);
        this.PlayEffectAtRootComponentByPath(e, t)
    }
    static SetRenderingMaterial(e, t)
    {
        return e.CheckGetComponent(5)?.SetRenderingMaterial(t) ?? 0
    }
    static RemoveRenderingMaterial(e, t)
    {
        e.CheckGetComponent(5)?.RemoveRenderingMaterial(t)
    }
    static SetVisible(e, t)
    {
        return e.CheckGetComponent(0)?.SetVisible(t) ?? !1
    }
    static SetWeaponLevelMaterialBreachLevel(e, t)
    {
        e.CheckGetComponent(27)?.SetBreachLevel(t)
    }
    static TryApplyWeaponLevelMaterial(e)
    {
        e.CheckGetComponent(27)?.TryApply()
    }
    static GetActorLguiPos(e; t = Vector_1.Vector.ZeroVectorProxy)
    {
        var e = e.D_K2_GetActorLocation().op_Addition(t.ToUeVector());
        t = UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler();
        a = (0, puerts_1.$ref)(void 0);
        e = (UE.GameplayStatics.D_ProjectWorldToScreen(Global_1.Global.CharacterController, e, a, !0), t.ConvertPositionFromViewportToLGUICanvas((0, puerts_1.$unref)(a)));
        t = WorldMapUtil_1.WorldMapUtil.GetViewportSizeByPool();
        return t.Set(e.X - t.X / 2, e.Y - t.Y / 2), t.ToUeVector2D()
    }
    static SetTransformByTag(e, t)
    {
        e.CheckGetComponent(1)?.SetTransformByTag("MonsterCase")
    }
    static SelectDangoActor(e, t)
    {
        e.Model.CheckGetComponent(34)?.ReplaceSelectMaterial(t)
    }
    static DangoFadeIn(e; t = "RoleFadeInCurve", a)
    {
        var e = e.Model.CheckGetComponent(8);
        r = CommonParamById_1.configCommonParamById.GetIntConfig("RoleFadeInDuration");
        e?.Fade(1, 0, r, t, a)
    }
    static DangoFadeOut(e; t = "RoleFadeOutCurve", a)
    {
        var e = e.Model.CheckGetComponent(8);
        r = CommonParamById_1.configCommonParamById.GetIntConfig("RoleFadeOutDuration");
        e?.Fade(0, 1, r, t, a)
    }
    static ModelFadeIn(e; t = "RoleFadeInCurve", a)
    {
        var r;
        e && (e = e.CheckGetComponent(8); r = CommonParamById_1.configCommonParamById.GetIntConfig("RoleFadeInDuration"), e?.Fade(1, 0, r, t, a))
    }
    static ModelFadeOut(e; t = "RoleFadeOutCurve", a)
    {
        var r;
        e && (e = e.CheckGetComponent(8); r = CommonParamById_1.configCommonParamById.GetIntConfig("RoleFadeOutDuration"), e?.Fade(0, 1, r, t, a))
    }
    static SetDitherEffect(e, t)
    {
        e.CheckGetComponent(0)?.SetDitherEffect(t)
    }
    static StopFade(e)
    {
        e.CheckGetComponent(8)?.StopFade()
    }
    static GetRoleMorphConfigMap(e, t)
    {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleMorphConfigList(e, t);
        if (e && 0 !== e.length)
        {
            var a, r;
            o = new Map;
            for (const i of e) 0 !== i.Morph && 0 !== i.UiMeshId && (a = {
                MainMeshPath: (a = ModelUtil_1.ModelUtil.GetModelConfig(i.UiMeshId)).网格体.ToAssetPathName(),
                AnimPath: i.UiScenePerformanceABP,
                ChildMeshPathList: this.l51(i.UiMeshId),
                DecorationMeshConfigArray: a.UiModelDecorationArray,
                RoleBody: i.RoleBody
            }, o.set(i.Morph, a));
            return 0 < o.size && (e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(t)) && (t = e.GetUiMeshId(); t = {
                MainMeshPath: (r = ModelUtil_1.ModelUtil.GetModelConfig(t)).网格体.ToAssetPathName(),
                AnimPath: e.GetRoleSkinConfig().UiScenePerformanceABP,
                ChildMeshPathList: this.l51(t),
                RoleBody: e.GetRoleSkinConfig().RoleBody,
                DecorationMeshConfigArray: r.UiModelDecorationArray
            }, o.set(0, t)), o
        }
    }
    static l51(e)
    {
        var t = ModelUtil_1.ModelUtil.GetModelConfig(e).UI用子网格体;
        if (t)
        {
            var a = t.Num();
            if (0 < a)
            {
                var r = new Array(a);
                for (let e = 0; e < a; e++) r[e] = t.Get(e).SkeletalMesh.ToAssetPathName();
                return r
            }
        }
    }
    static CheckPathListAndAdd(e, t)
    {
        if (t && 0 < t.length)
            for (const a of t) StringUtils_1.StringUtils.IsEmpty(a) || e.push(a)
    }
    static PlayRoleMontage(e, t; a = !1; r = !1; o = !1)
    {
        e.CheckGetComponent(18)?.SetState(t, a, r, o)
    }
    static GetSelfAndOwnerComponents(e, t; a = !1)
    {
        var r = [];
        o = UiModelUtil.GetUiModelComponent(e, t);
        return o && r.push(o), a && (o = e.GetAttachRootParentActor())?.IsValid() && (a = UiModelUtil.GetUiModelComponent(o, t)) && r.push(a), r
    }
    static GetUiModelComponent(e, t)
    {
        return UiModelUtil.IsUiSceneRoleActor(e) ? e.Model?.CheckGetComponent(t) : UiModelUtil.IsSkeletalObserver(e) ? e.Model?.GetComponent(t) : void 0
    }
    static IsUiSceneRoleActor(e)
    {
        return e.IsA(UE.TsUiSceneRoleActor_C.StaticClass())
    }
    static IsSkeletalObserver(e)
    {
        return e.IsA(UE.TsSkeletalObserver_C.StaticClass())
    }
    static BuildOrnamentModelContext(e, t)
    {
        var a = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(t);
        return {
            ModelId: RoleUtils_1.RoleUtils.GetSkinOrnamentModelId(e, t),
            HideInUi: a.HideInUi,
            OrnamentUiBuff: [...a.OrnamentUiBuff],
            EquipTags: [...a.UiModelEquipTags]
        }
    }
    static GetSkinWearingOrnamentContexts(e, t)
    {
        e = ModelManager_1.ModelManager.RoleOrnamentModel.GetRoleSkinAllWearingOrnaments(e, t);
        if (0 === e.length) return [];
        var a = [];
        for (const r of e) a.push(UiModelUtil.BuildOrnamentModelContext(t, r));
        return a
    }
    static RefreshRoleOrnaments(e, t; a = !1)
    {
        e.CheckGetComponent(24)?.RefreshModels(t, a)
    }
    static LoadRoleModelWithOrnaments(e, t, a, r; o = !1, i)
    {
        var n = e.CheckGetComponent(24);
        r && n?.SetPendingContexts(r), e.CheckGetComponent(15)?.LoadModelByRoleDataId(t, a, o, i), n?.HasPendingContexts() && n.RefreshModels(n.ConsumePendingContexts())
    }
}
exports.UiModelUtil = UiModelUtil;
//# sourceMappingURL=UiModelUtil.js.map
