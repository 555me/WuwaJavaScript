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
UiModelDefine_1 = require("./Define/UiModelDefine");
UiEffectAnsContext_1 = require("./UiModelComponent/Common/UiModelAns/UiAnimNotifyStateContext/UiEffectAnsContext");
class UiModelUtil
{
    static PlayEffectOnRootByPath(e, t)
    {
        var r = e.CheckGetComponent(4);
        e = e.CheckGetComponent(1)?.MainMeshComponent;
        e ? r?.PlayEffectOnRoot(t, e, CharacterNameDefines_1.CharacterNameDefines.ROOT, !0) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 44, "MainMeshComponent为空")
    }
    static PlayEffectOnRoot(e, t)
    {
        t = EffectUtil_1.EffectUtil.GetEffectPath(t);
        this.PlayEffectOnRootByPath(e, t)
    }
    static PlayEffectOnRootWithCallback(e, t, r)
    {
        var a = e.CheckGetComponent(4);
        e = e.CheckGetComponent(1);
        t = EffectUtil_1.EffectUtil.GetEffectPath(t);
        e = e?.MainMeshComponent;
        e ? a && (a = a.PlayEffectByPath(t, e, CharacterNameDefines_1.CharacterNameDefines.ROOT, !0, !1, Vector_1.Vector.ZeroVectorDouble, Rotator_1.Rotator.ZeroRotator, Vector_1.Vector.OneVectorDouble, !0), EffectSystem_1.EffectSystem.AddFinishCallback(a, r)) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 44, "MainMeshComponent为空")
    }
    static PlayEffectAtRootComponentByPath(e, t)
    {
        var r = e.CheckGetComponent(4);
        e = e.CheckGetComponent(1)?.Actor?.RootComponent;
        e ? r?.PlayEffectOnRoot(t, e, FNameUtil_1.FNameUtil.EMPTY, !0) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 44, "Actor为空")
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
        r = (0, puerts_1.$ref)(void 0);
        e = (UE.GameplayStatics.D_ProjectWorldToScreen(Global_1.Global.CharacterController, e, r, !0), t.ConvertPositionFromViewportToLGUICanvas((0, puerts_1.$unref)(r)));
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
    static DangoFadeIn(e; t = "RoleFadeInCurve", r)
    {
        var e = e.Model.CheckGetComponent(8);
        a = CommonParamById_1.configCommonParamById.GetIntConfig("RoleFadeInDuration");
        e?.Fade(1, 0, a, t, r)
    }
    static DangoFadeOut(e; t = "RoleFadeOutCurve", r)
    {
        var e = e.Model.CheckGetComponent(8);
        a = CommonParamById_1.configCommonParamById.GetIntConfig("RoleFadeOutDuration");
        e?.Fade(0, 1, a, t, r)
    }
    static ModelFadeIn(e; t = "RoleFadeInCurve", r)
    {
        var a;
        e && (e = e.CheckGetComponent(8); a = CommonParamById_1.configCommonParamById.GetIntConfig("RoleFadeInDuration"), e?.Fade(1, 0, a, t, r))
    }
    static ModelFadeOut(e; t = "RoleFadeOutCurve", r)
    {
        var a;
        e && (e = e.CheckGetComponent(8); a = CommonParamById_1.configCommonParamById.GetIntConfig("RoleFadeOutDuration"), e?.Fade(0, 1, a, t, r))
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
            var r, a;
            i = new Map;
            for (const o of e) 0 !== o.Morph && 0 !== o.UiMeshId && (r = {
                MainMeshPath: (r = ModelUtil_1.ModelUtil.GetModelConfig(o.UiMeshId)).网格体.ToAssetPathName(),
                AnimPath: o.UiScenePerformanceABP,
                ChildMeshPathList: this.l51(o.UiMeshId),
                DecorationMeshConfigArray: r.UiModelDecorationArray,
                RoleBody: o.RoleBody
            }, i.set(o.Morph, r));
            return 0 < i.size && (e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(t)) && (t = e.GetUiMeshId(); t = {
                MainMeshPath: (a = ModelUtil_1.ModelUtil.GetModelConfig(t)).网格体.ToAssetPathName(),
                AnimPath: e.GetRoleSkinConfig().UiScenePerformanceABP,
                ChildMeshPathList: this.l51(t),
                RoleBody: e.GetRoleSkinConfig().RoleBody,
                DecorationMeshConfigArray: a.UiModelDecorationArray
            }, i.set(0, t)), i
        }
    }
    static l51(e)
    {
        var t = ModelUtil_1.ModelUtil.GetModelConfig(e).UI用子网格体;
        if (t)
        {
            var r = t.Num();
            if (0 < r)
            {
                var a = new Array(r);
                for (let e = 0; e < r; e++) a[e] = t.Get(e).SkeletalMesh.ToAssetPathName();
                return a
            }
        }
    }
    static CheckPathListAndAdd(e, t)
    {
        if (t && 0 < t.length)
            for (const r of t) StringUtils_1.StringUtils.IsEmpty(r) || e.push(r)
    }
    static PlayRoleMontage(e, t; r = !1; a = !1; i = !1)
    {
        e.CheckGetComponent(18)?.SetState(t, r, a, i)
    }
    static GetSelfAndOwnerComponents(e, t; r = !1)
    {
        var a = [];
        i = UiModelUtil.GetUiModelComponent(e, t);
        return i && a.push(i), r && (i = e.GetAttachRootParentActor())?.IsValid() && (r = UiModelUtil.GetUiModelComponent(i, t)) && a.push(r), a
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
        var r = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(t);
        return {
            ModelId: RoleUtils_1.RoleUtils.GetSkinOrnamentModelId(e, t),
            HideInUi: r.HideInUi,
            OrnamentUiBuff: [...r.OrnamentUiBuff],
            EquipTags: [...r.UiModelEquipTags]
        }
    }
    static GetSkinWearingOrnamentContexts(e, t)
    {
        e = ModelManager_1.ModelManager.RoleOrnamentModel.GetRoleSkinAllWearingOrnaments(e, t);
        if (0 === e.length) return [];
        var r = [];
        for (const a of e) r.push(UiModelUtil.BuildOrnamentModelContext(t, a));
        return r
    }
    static RefreshRoleOrnaments(e, t; r = !1)
    {
        e.CheckGetComponent(24)?.RefreshModels(t, r)
    }
    static LoadRoleModelWithOrnaments(e, t, r, a; i = !1, o)
    {
        var n = e.CheckGetComponent(24);
        a && n?.SetPendingContexts(a), e.CheckGetComponent(15)?.LoadModelByRoleDataId(t, r, i, o), n?.HasPendingContexts() && n.RefreshModels(n.ConsumePendingContexts())
    }
    static NeedPreHideAnsEffectOnEnd(e)
    {
        if (e instanceof UiEffectAnsContext_1.UiEffectAnsContext)
            for (const t of UiModelDefine_1.preHideOnAnsEndEffects)
                if (e.EffectPath.includes(t)) return !0;
        return !1
    }
}
exports.UiModelUtil = UiModelUtil;
//# sourceMappingURL=UiModelUtil.js.map
