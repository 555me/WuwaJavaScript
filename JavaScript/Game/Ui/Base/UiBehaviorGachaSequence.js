"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiBehaviorGachaSequence = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    CameraController_1 = require("../../Camera/CameraController"),
    GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    GachaScanView_1 = require("../../Module/Gacha/GachaResultView/GachaScanView"),
    PersonalDefine_1 = require("../../Module/Personal/Model/PersonalDefine"),
    PersonalUtil_1 = require("../../Module/Personal/Model/PersonalUtil"),
    RenderModuleController_1 = require("../../Render/Manager/RenderModuleController"),
    UiLayer_1 = require("../UiLayer");
class UiBehaviorGachaSequence {
    constructor() {
        this.C4_ = !1, this.NHu = 0, this.RoleShowSequence = void 0, this.Hha = void 0, this.Kma = void 0, this
            .Qma = void 0, this.cVi = new Map, this.Fpd = new Map
    }
    OnAfterUiStart() {
        this.C4_ = 0 === UE.KismetSystemLibrary.GetConsoleVariableIntValue(
            "r.SkyBlending.AllowSettingLerpPerFrame"), this.C4_ && UE.KuroSequencePerformanceManager
            .SimpleExecuteCommand("r.SkyBlending.AllowSettingLerpPerFrame 1"), Info_1.Info.IsMacPlatform() && UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.AllowHardwareOcclusion 0"),
            Info_1.Info.IsLowMemoryDevice && (this.NHu = UE.KismetSystemLibrary.GetConsoleVariableIntValue(
                "r.DepthOfFieldQuality"), 0 !== this.NHu) && UE.KuroSequencePerformanceManager.SimpleExecuteCommand(
                "r.DepthOfFieldQuality 0"), ControllerHolder_1.ControllerHolder.MenuController.CloseAllFilter()
    }
    BindUpdateInteractBp(e) {
        this.Hha = e, this.Hha.SetTickableWhenPaused(!0)
    }
    BindSceneSequenceCamera(e) {
        this.Qma = e
    }
    BindEmptySequenceCamera(e) {
        this.Kma = e
    }
    async PreloadLevelSequenceList(e) {
        var r = [];
        for (const a of e) 0 < a && !this.cVi.has(a) && r.push(this.PreLoadLevelSequence(a));
        await Promise.all(r)
    }
    async PreLoadLevelSequence(e) {
        e <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("GachaSequencePlayer", 58, "Invalid roleId", ["roleId",
                e]) : this.cVi.has(e) ? Log_1.Log.CheckError() && Log_1.Log.Error("GachaSequencePlayer", 58,
                "LevelSequenceActor already cached", ["roleId", e]) : await PersonalUtil_1.PersonalUtil
            .PreloadRoleSequence(e, this.cVi, this.Fpd)
    }
    PlayRoleSequence(r) {
        if (r && !(r <= 0)) {
            const a = this.cVi.get(r);
            a ? this.RoleShowSequence ? (UiLayer_1.UiLayer.SetShowMaskLayer("PersonalRootView", !0), AudioSystem_1
                .AudioSystem.PostEvent(PersonalDefine_1.STOP_AUDIO_EVENT_NAME, void 0, {
                    CallbackMask: 1,
                    CallbackHandler: e => {
                        0 === e && (this.RoleShowSequence?.Pause(), this.RoleShowSequence
                            ?.GoToEndAndStop(0), TimerSystem_1.GameplayTimerSystem.Next(() => {
                                this.jQc(r, a), UiLayer_1.UiLayer.SetShowMaskLayer(
                                    "PersonalRootView", !1)
                            }))
                    }
                })) : this.jQc(r, a) : Log_1.Log.CheckError() && Log_1.Log.Error("GachaSequencePlayer", 58,
                "UiBehaviorGachaSequence 未找到SequenceActor", ["roleId", r])
        }
    }
    jQc(e, r) {
        if (this.Qma) {
            var a = ConfigManager_1.ConfigManager.GachaConfig.GetGachaTextureInfo(e);
            if (a) {
                GameSettingsDeviceRender_1.GameSettingsDeviceRender.TemporaryDisableFrameGeneration("PlaySequence");
                var i = r.GetSequence(),
                    i = (UE.KuroSequencePerformanceManager.CloseKuroPerformanceMode(), UE
                        .KuroSequencePerformanceManager.OpenKuroPerformanceMode(i), CameraController_1
                        .CameraController.SetViewTarget(this.Qma, "UiBehaviorGachaSequence"), r
                        .bOverrideInstanceData = !0, r.SetTickableWhenPaused(!ModelManager_1.ModelManager
                            .GameModeModel.IsMulti), r.AddBindingByTag(GachaScanView_1.SCENE_CAMERA_TAG, this.Qma, !
                            1, !0), r.DefaultInstanceData);
                const o = UE.KismetMathLibrary.Conv_TransformDoubleToTransform(RenderModuleController_1
                    .RenderModuleController.GetKuroCurrentUiSceneTransform());
                if (i.TransformOrigin = o, 0 < a.BindPoint?.length) i.TransformOriginActor = UE
                    .KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(a.BindPoint),
                        1);
                else {
                    a = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(
                        "KuroUiSceneRoot"), 1);
                    const o = UE.KismetMathLibrary.Conv_TransformDoubleToTransform(a.D_GetTransform());
                    i.TransformOrigin = o
                }
                a = ConfigManager_1.ConfigManager.GachaConfig.GetRoleInfoById(e), i = (this.Hha
                    ?.UpdateGachaShowItem(e, a.QualityId), this.RoleShowSequence = r.SequencePlayer, this
                    .RoleShowSequence.GetStartTime()
                    .Time);
                this.RoleShowSequence.SetPlaybackPosition(new UE.MovieSceneSequencePlaybackParams(i, 0, "", 0, 1)),
                    this.RoleShowSequence.PlayTo(new UE.MovieSceneSequencePlaybackParams(i, 0, "A", 2, 0))
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("GachaSequencePlayer", 58, "未设置SceneSequenceCamera")
    }
    PlayEmptySequence() {
        this.Kma ? (this.StopCurrentSequence(), this.Hha?.UpdateGachaShowItem(3, 4), CameraController_1
                .CameraController.SetViewTarget(this.Kma, "RoleNewJoinView.SceneEmptyCamera")) : Log_1.Log
            .CheckError() && Log_1.Log.Error("GachaSequencePlayer", 58, "未设置SceneEmptyCamera")
    }
    StopCurrentSequence() {
        this.RoleShowSequence && (this.RoleShowSequence.Pause(), this.RoleShowSequence.GoToEndAndStop(0),
            AudioSystem_1.AudioSystem.PostEvent(PersonalDefine_1.STOP_AUDIO_EVENT_NAME))
    }
    SetSequencePlayBackSetting(e, r) {
        var a = this.cVi.get(e);
        a ? a.PlaybackSettings = r : Log_1.Log.CheckError() && Log_1.Log.Error("GachaSequencePlayer", 58,
            "UiBehaviorGachaSequence 未找到SequenceActor", ["roleId", e])
    }
    ReleaseLevelSequenceActor(e) {
        var r, a = this.cVi.get(e);
        a && ((r = a?.GetSequence()) && UE.KuroSequenceRuntimeFunctionLibrary.HandleSeqTexStreaming(r, !1, !0), UE
            .KuroActorManager.DestroyActor(a), this.cVi.delete(e), this.Fpd.has(e)) && (ControllerHolder_1
            .ControllerHolder.MeshStreamController.RemoveMeshStreamTask(this.Fpd.get(e)), this.Fpd.delete(e))
    }
    OnBeforeDestroy() {
        this.StopCurrentSequence(), this.Hha?.EndGachaScene();
        for (const r of this.cVi.values()) {
            var e = r?.GetSequence();
            e && UE.KuroSequenceRuntimeFunctionLibrary.HandleSeqTexStreaming(e, !1, !0), UE.KuroActorManager
                .DestroyActor(r)
        }
        this.cVi.clear();
        for (const a of this.Fpd.values()) ControllerHolder_1.ControllerHolder.MeshStreamController
            .RemoveMeshStreamTask(a);
        this.Fpd.clear(), GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelTemporaryDisableFrameGeneration(
                "PlaySequence"), UE.KuroSequencePerformanceManager.CloseKuroPerformanceMode(), this.C4_ && UE
            .KuroSequencePerformanceManager.SimpleExecuteCommand("r.SkyBlending.AllowSettingLerpPerFrame 0"), Info_1
            .Info.IsMacPlatform() && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.AllowHardwareOcclusion 1"), Info_1.Info.IsLowMemoryDevice && 0 !== this.NHu && UE
            .KuroSequencePerformanceManager.SimpleExecuteCommand("r.DepthOfFieldQuality " + this.NHu),
            ControllerHolder_1.ControllerHolder.MenuController.OpenAllFilter()
    }
}
exports.UiBehaviorGachaSequence = UiBehaviorGachaSequence;
//# sourceMappingURL=UiBehaviorGachaSequence.js.map
