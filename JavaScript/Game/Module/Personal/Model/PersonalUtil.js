"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PersonalUtil = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    CameraController_1 = require("../../../Camera/CameraController"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RenderModuleController_1 = require("../../../Render/Manager/RenderModuleController"),
    GachaScanView_1 = require("../../Gacha/GachaResultView/GachaScanView"),
    MeshStreamTaskContext_1 = require("../../MeshStream/MeshStreamTaskContext");
class PersonalUtil {
    static async PreloadRoleSequence(e, a, o) {
        if (!a.has(e)) {
            var n = ConfigManager_1.ConfigManager.GachaConfig.GetGachaTextureInfo(e);
            if (n)
                if (ConfigManager_1.ConfigManager.GachaConfig.GetGachaSequenceConfigById(n.ShowSequence)) {
                    const u = new CustomPromise_1.CustomPromise;
                    let r = void 0;
                    var n = ModelManager_1.ModelManager.GachaModel.GetGachaSequencePath(e),
                        n = (ResourceSystem_1.ResourceSystem.LoadAsync(n, UE.LevelSequence, e => {
                            UE.KuroSequenceRuntimeFunctionLibrary.HandleSeqTexStreaming(e, !0, !0), r = e, u
                                .SetResult(!0)
                        }, 102, "Ui.GachaUi"), await u.Promise, ActorSystem_1.ActorSystem.Spawn(UE
                            .LevelSequenceActor.StaticClass(), new UE.TransformDouble, void 0)),
                        a = (n.SetSequence(r), UE.KuroSequenceRuntimeFunctionLibrary.SetSequenceInUiScene(r, !0), a
                            .set(e, n), new UE.MovieSceneSequencePlaybackSettings),
                        t = (a.bRestoreState = !0, a.bPauseAtEnd = !0, n.PlaybackSettings = a, UE.NewArray(UE
                            .SkeletalMesh));
                    const C = new CustomPromise_1.CustomPromise;
                    var i = n.GetBindingByTagInTemplate(GachaScanView_1.SCENE_ROLE_TAG, !0);
                    for (let e = 0; e < i.Num(); e++) {
                        var l = i.Get(e);
                        if (l) {
                            var s = l.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
                            for (let e = 0; e < s.Num(); e++) {
                                var c = s.Get(e);
                                c.SetTickableWhenPaused(!0), t.Add(c.SkeletalMesh)
                            }
                            l instanceof UE.BP_BaseRole_Seq_V2_C && l.SetTickableWhenPaused(!0), l instanceof UE
                                .BP_NpcCombinedMesh_C && (l.SetTickableWhenPaused(!0), l.SetSkelTickableWhenPaused(!
                                    0))
                        }
                    }
                    t.Num() <= 0 || ((a = new MeshStreamTaskContext_1.MeshStreamTaskContext)
                        .SkeletalMeshes = t, a.OnTaskFinish = () => {
                            C.SetResult()
                        }, n = ControllerHolder_1.ControllerHolder.MeshStreamController.AddMeshStreamTask(a), o
                        .set(e, n), await C.Promise)
                }
        }
    }
    static PlayRoleGachaSequence(e) {
        var r = e.SceneSequenceCamera,
            a = e.UpdateInteractBp,
            o = e.RoleConfigId,
            e = e.SequenceActor,
            n = ConfigManager_1.ConfigManager.GachaConfig.GetGachaTextureInfo(o);
        if (n) {
            var t = e.GetSequence(),
                t = (UE.KuroSequencePerformanceManager.OpenKuroPerformanceMode(t), CameraController_1
                    .CameraController.SetViewTarget(r, "RoleNewJoinView.SceneSequenceCamera"), e
                    .bOverrideInstanceData = !0, e.SetTickableWhenPaused(!ModelManager_1.ModelManager.GameModeModel
                        .IsMulti), e.AddBindingByTag(GachaScanView_1.SCENE_CAMERA_TAG, r, !1, !0), e
                    .DefaultInstanceData);
            const i = UE.KismetMathLibrary.Conv_TransformDoubleToTransform(RenderModuleController_1
                .RenderModuleController.GetKuroCurrentUiSceneTransform());
            if (t.TransformOrigin = i, 0 < n.BindPoint?.length) t.TransformOriginActor = UE
                .KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(n.BindPoint), 1);
            else {
                r = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(
                    "KuroUiSceneRoot"), 1);
                const i = UE.KismetMathLibrary.Conv_TransformDoubleToTransform(r.D_GetTransform());
                t.TransformOrigin = i
            }
            n = ConfigManager_1.ConfigManager.GachaConfig.GetRoleInfoById(o), r = (a.UpdateGachaShowItem(o, n
                    .QualityId), e.SequencePlayer), t = r.GetStartTime()
                .Time;
            r.SetPlaybackPosition(new UE.MovieSceneSequencePlaybackParams(t, 0, "", 0, 1)), r.PlayTo(new UE
                .MovieSceneSequencePlaybackParams(t, 0, "A", 2, 0))
        }
    }
}
exports.PersonalUtil = PersonalUtil;
//# sourceMappingURL=PersonalUtil.js.map
