"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameSettingsUtils = exports.EFFXFIApplyMode = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    AudioDefine_1 = require("../../Core/Audio/AudioDefine"),
    AudioSystem_1 = require("../../Core/Audio/AudioSystem"),
    Info_1 = require("../../Core/Common/Info"),
    LanguageSystem_1 = require("../../Core/Common/LanguageSystem"),
    Log_1 = require("../../Core/Common/Log"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    EventCSharpBridge_1 = require("../Common/Event/EventCSharpBridge"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    LocalStorage_1 = require("../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../Common/LocalStorageDefine"),
    Global_1 = require("../Global"),
    GlobalData_1 = require("../GlobalData"),
    InputSettingsManager_1 = require("../InputSettings/InputSettingsManager"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    DamageUiManager_1 = require("../Module/DamageUi/DamageUiManager"),
    CharacterSkinDamageComponent_1 = require("../NewWorld/Character/Common/Component/CharacterSkinDamageComponent"),
    RoleGaitStatic_1 = require("../NewWorld/Character/Role/Component/Define/RoleGaitStatic"),
    PerfSightController_1 = require("../PerfSight/PerfSightController"),
    RenderConfig_1 = require("../Render/Config/RenderConfig"),
    RenderDataManager_1 = require("../Render/Data/RenderDataManager"),
    GameSettingsController_1 = require("./GameSettingsController"),
    GameSettingsDefine_1 = require("./GameSettingsDefine"),
    GameSettingsDeviceRender_1 = require("./GameSettingsDeviceRender"),
    GameSettingsManager_1 = require("./GameSettingsManager");
var EFFXFIApplyMode;
! function (e) {
    e[e.Default = 0] = "Default", e[e.Seq = 1] = "Seq", e[e.SeqC = 2] = "SeqC", e[e.Loading = 3] = "Loading", e[e
        .UIView = 4] = "UIView"
}(EFFXFIApplyMode = exports.EFFXFIApplyMode || (exports.EFFXFIApplyMode = {}));
class GameSettingsUtils {
    static ApplyVolume(e, a) {
        return UE.AkGameplayStatics.SetRTPCValue(void 0, e, 0, void 0, FNameUtil_1.FNameUtil.GetDynamicFName(a)), !0
    }
    static ApplyImageQualityOnly(e) {
        if (0 < UE.KuroRenderingRuntimeBPPluginBPLibrary.GetCVarFloat("r.Kuro.Movie.EnableCGMovieRendering"))
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 11, "当前在movie 渲染模式下不应用配置"), !1;
        PerfSightController_1.PerfSightController.IsEnable && (UE.PerfSightHelper.PostEvent(800, e.toString()), UE
            .PerfSightHelper.PostEvent(814, GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetD3D12Type()
                .toString()), UE.PerfSightHelper.PostEvent(815, GameSettingsDeviceRender_1
                .GameSettingsDeviceRender.CPUFrequency.toString()), UE.PerfSightHelper.PostEvent(816,
                GameSettingsDeviceRender_1.GameSettingsDeviceRender.CPUCoresIncludingHyperthreads.toString()),
            UE.PerfSightHelper.PostEvent(825, GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsVulkanRHI()
                .toString()));
        cpp_1.FCrashSightProxy.SetCustomData("DX12", GameSettingsDeviceRender_1.GameSettingsDeviceRender
            .GetD3D12Type()
            .toString()), cpp_1.FCrashSightProxy.SetCustomData("Vulkan", GameSettingsDeviceRender_1
            .GameSettingsDeviceRender.IsVulkanRHI()
            .toString());
        var a, t, r, i = UE.GameUserSettings.GetGameUserSettings();
        return i ? (a = Info_1.Info.IsPcOrGamepadPlatform(), t = Info_1.Info.IsMobilePlatform(), r = Info_1.Info
            .IsPs5Platform() || Info_1.Info.IsXboxPlatform() && !Info_1.Info.IsWinGDKPlatform(), a ? (r ? (3 ===
                    e ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "sg.KuroRenderQuality 1") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                        .GlobalData.World, "sg.KuroRenderQuality 0"), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "GameSettings", 59, "优先应用的画质等级[done]@[PS5]", ["ps5 quality level", e])) : (i
                    .SetGameQualitySettingLevel(e), Info_1.Info.IsMacPlatform() && (2 < e ? UE
                        .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                            "r.ScreenPercentage 70") : 2 === e ? UE.KismetSystemLibrary.ExecuteConsoleCommand(
                            GlobalData_1.GlobalData.World, "r.ScreenPercentage 65") : 1 === e ? UE
                        .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                            "r.ScreenPercentage 60") : 0 === e && UE.KismetSystemLibrary.ExecuteConsoleCommand(
                            GlobalData_1.GlobalData.World, "r.ScreenPercentage 55")), Log_1.Log.CheckInfo() &&
                    Log_1.Log.Info("GameSettings", 64, "优先应用的画质等级[done]@[Pc或手柄平台]", ["quality level", e])), i
                .ApplySettings(!0)) : t && (i.SetMobileGameQualitySettingLevel(e), Log_1.Log.CheckInfo()) &&
            Log_1.Log.Info("GameSettings", 64, "优先应用的画质等级[done]@[移动端平台]", ["quality level", e]), UE
            .KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, RenderDataManager_1
                .RenderDataManager.Get()
                .GetGlobalShaderParameters(), new UE.FName("KuroMaterialQualityLevel"), e), this.yxC = UE
            .KismetSystemLibrary.GetConsoleVariableFloatValue("r.Kuro.Foliage.GrassCullDistanceMax"), this.SxC =
            UE.KismetSystemLibrary.GetConsoleVariableFloatValue("r.Kuro.Foliage.MobileGrassCullDistanceMax"),
            this.MxC = UE.KismetSystemLibrary.GetConsoleVariableFloatValue("foliage.LODDistanceScale"), !0) : (
            Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 64, "GetGameUserSettings失败", [
                "qualityLevel", e
            ]), !1)
    }
    static SetIsCustomImageQuality(e) {
        LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsCustomImageQuality, e)
    }
    static ApplyShadowQuality(e) {
        return UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "sg.ShadowQuality " + e),
            GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.SCENEAO),
            PerfSightController_1.PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(808, e.toString()), !
            0
    }
    static ApplyDisplayMode(e) {
        var a = [1, 2],
            e = a[MathUtils_1.MathUtils.Clamp(e, 0, a.length - 1)],
            a = UE.GameUserSettings.GetGameUserSettings();
        return a.SetFullscreenMode(e), a.ApplySettings(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .SetDisplayMode), !0
    }
    static ApplyResolution(a) {
        var a = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetResolutionByList(a),
            e = UE.GameUserSettings.GetGameUserSettings();
        if (e.SetScreenResolution(a), e.ApplySettings(!0), PerfSightController_1.PerfSightController.IsEnable) {
            let e = 1;
            4e3 < a.X ? e = 4 : 3e3 < a.X ? e = 3 : 2e3 < a.X && (e = 2), UE.PerfSightHelper.PostEvent(803, e
                .toString())
        }
        return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetResolution), !0
    }
    static ApplyBrightness(e) {
        let a = 2.2;
        return a = e < 0 ? MathUtils_1.MathUtils.Lerp(1.5, 2.2, e + 1) : MathUtils_1.MathUtils.Lerp(2.2, 3.5, e), UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.TonemapperGamma " + a), UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.LUT.Regenerate 1"), UE
            .KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, RenderDataManager_1
                .RenderDataManager.Get()
                .GetUiShowBrightnessMaterialParameterCollection(), RenderConfig_1.RenderConfig.UIShowBrightness, a),
            !0
    }
    static ApplyHighestFps(e) {
        var a = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetFrameByList(e);
        return GameSettingsDeviceRender_1.GameSettingsDeviceRender.ApplyFrameRate(a), Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("GameSettings", 64, "[FPSDebug]ApplyHighestFps", ["value", e], ["FPS", a]), !0
    }
    static ApplyNiagaraQuality(e) {
        var a, t = UE.GameUserSettings.GetGameUserSettings();
        return Info_1.Info.IsPcOrGamepadPlatform() ? (a = e + 1, UE.KismetSystemLibrary.ExecuteConsoleCommand(
                GlobalData_1.GlobalData.World, "fx.Niagara.QualityLevel " + a)) : (a = GameSettingsDeviceRender_1
                .GameSettingsDeviceRender.IsIosAndAndroidHighDevice(), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                    GlobalData_1.GlobalData.World, "r.DisableDistortion " + (0 < e && a ? 0 : 1)), UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "fx.Niagara.QualityLevel " + (0 < e ? 1 : 0))), t.ApplySettings(!0), PerfSightController_1
            .PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(807, e.toString()), !0
    }
    static ApplyImageDetail(a) {
        if (PerfSightController_1.PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(805, a.toString()),
            Info_1.Info.IsPcOrGamepadPlatform()) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameSettings", 64, "ApplyImageDetail[pc和主机]", ["传入value", a],
                    ["pcToonOutlineDrawDistanceFar", 4e3], ["pcToonOutlineDrawDistanceNear", 2e3]), UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.Kuro.ToonOutlineDrawDistancePc " + (1 < a ? 4e3 : 2e3));
            let e;
            var t = UE.KuroStaticLibrary.GetVideoMemoryGB();
            e = t <= 2 ? a < 2 ? 0 : a - 1 : 0 === a ? 0 : a + 1, UE.StreamableRenderAsset
                .SetKuroStreamingQualityLevel(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 92,
                    "SetKuroStreamingQualityLevel", ["videoMemoryGB", t], ["streamingQualityLevel", e])
        } else {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameSettings", 64, "ApplyImageDetail[移动端]", ["传入value", a], [
                "mobileToonOutlineDrawDistanceFar", 500
            ], ["mobileToonOutlineDrawDistanceNear", 500]), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                GlobalData_1.GlobalData.World, "r.Kuro.ToonOutlineDrawDistanceMobile 500");
            var t = MathUtils_1.MathUtils.Clamp(a, 0, 2),
                t = (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "foliage.DensityType " + t), GameSettingsDeviceRender_1.GameSettingsDeviceRender
                    .IsAndroidPlatformScreenBetter()),
                e = (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.Mobile.SceneObjMobileSSR " + (2 < a && t ? 1 : 0)), GameSettingsDeviceRender_1
                    .GameSettingsDeviceRender.IsAndroidPlatformNotLow()),
                e = (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.Mobile.TreeRimLight " + (2 < a && e ? 1 : 0)), GlobalData_1.GlobalData.World.GetWorld()
                    .K2_GetWorldSettings()),
                r = MathUtils_1.MathUtils.Clamp(a, 0, 2) + 1,
                e = (e?.bEnableWorldPartition && (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 59,
                        "UpdateFoliageDataLayer", ["foliageDataLayerValue", r]), UE
                    .KuroRenderingRuntimeBPPluginBPLibrary.UpdateFoliageDataLayer(GlobalData_1.GlobalData.World,
                        r)), t && GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsAndroidAdreno());
            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.AutoExposure " + (
                    2 < a && e ? 1 : 0)), UE.StreamableRenderAsset.SetKuroStreamingQualityLevel(a), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("GameSettings", 92, "SetKuroStreamingQualityLevel", [
                    "streamingQualityLevel", a
                ])
        }
        return !0
    }
    static ApplyAntiAliasing(e) {
        return Info_1.Info.IsPcOrGamepadPlatform(), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                .GlobalData.World, "r.DefaultFeature.AntiAliasing " + (0 === e ? 0 : 2)), PerfSightController_1
            .PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(802, e.toString()), !0
    }
    static ApplySceneAo(e) {
        if (Info_1.Info.IsPcOrGamepadPlatform()) {
            var a = 0 < e ? -1 : 0;
            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.AmbientOcclusionLevels " + a), RenderDataManager_1.RenderDataManager.Get()
                .SetGrassAo(e), 1 < e ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.DistanceFieldAO 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData
                    .World, "r.DistanceFieldAOQuality " + e)) : UE.KismetSystemLibrary.ExecuteConsoleCommand(
                    GlobalData_1.GlobalData.World, "r.DistanceFieldAO 0"), PerfSightController_1.PerfSightController
                .IsEnable && UE.PerfSightHelper.PostEvent(810, e.toString())
        } else {
            var a = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsAndroidPlatformAOValid() ||
                GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsIOSPlatformAOValid(),
                t = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                    .SHADOWQUALITY);
            if (void 0 === t) return Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 64,
                "【移动端】设定场景AO时，不能获得阴影质量保存值"), !1;
            t = 0 < t && a ? e : 0;
            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Mobile.SSAO " + t), UE
                .KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, RenderDataManager_1
                    .RenderDataManager.Get()
                    .GetGlobalShaderParameters(), new UE.FName("EnableMobileScreenAO"), t), RenderDataManager_1
                .RenderDataManager.Get()
                .SetGrassAo(t), PerfSightController_1.PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(
                    810, t.toString())
        }
        return !0
    }
    static ApplyNpcDensity(e) {
        let a = e;
        e = GameSettingsController_1.GameSettingsController.KuroRenderQualityLocalIndex;
        return e >= GameSettingsDefine_1.HEAVY_SCENEVULUME_INDEX_START && e <= GameSettingsDefine_1
            .HEAVY_SCENEVULUME_INDEX_END && a > GameSettingsDefine_1.NPC_DENSITY_PC_THRESHOLD && (a =
                GameSettingsDefine_1.NPC_DENSITY_PC_THRESHOLD, Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                "GameSettings", 59, "KuroLocalRenderSettingIndex Change npcDensity 2"), UE.KuroStaticLibrary
            .IsLowMemoryDevice() && a > GameSettingsDefine_1.NPC_DENSITY_THRESHOLD && (a = GameSettingsDefine_1
                .NPC_DENSITY_THRESHOLD), ControllerHolder_1.ControllerHolder.CreatureController.RefreshDensityLevel(
                a), PerfSightController_1.PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(806, a
                .toString()), !0
    }
    static ApplyNvidiaSuperSamplingEnable(e, a) {
        return !Info_1.Info.IsPs5Platform() && !!GameSettingsDeviceRender_1.GameSettingsDeviceRender
            .IsDlssGpuDevice() && (GameSettingsDeviceRender_1.GameSettingsDeviceRender
            .IsNvidiaDlessPluginLoaded() && (1 === e ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                            .GlobalData.World, "r.NGX.DLSS.Enable 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                            GlobalData_1.GlobalData.World, "r.TemporalAASamples 8"), UE.KismetSystemLibrary
                        .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.TemporalAAFilterSize 1"), UE
                        .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                            "r.FidelityFX.FSR.SecondaryUpscale 0"), GameSettingsManager_1.GameSettingsManager
                        .ReApply(GameSettingsDefine_1.EFunction.NVIDIADLSSFG, 0, !1), GameSettingsManager_1
                        .GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.NVIDIAREFLEX, 0, !1)) : (UE
                        .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                            "r.NGX.DLSS.Enable 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                            .GlobalData.World, "r.TemporalAASamples 4"), this.ApplyNvidiaSuperSamplingFrameGenerate(
                            0)), 3 !== a && GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1
                        .EFunction.PCVSYNC, a, !1), 1 === GameSettingsDeviceRender_1.GameSettingsDeviceRender
                    .InCacheSceneColorMode && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData
                        .World, "r.CacheSceneColor.Start"), PerfSightController_1.PerfSightController.IsEnable) &&
                UE.PerfSightHelper.PostEvent(804, e.toString()), !0)
    }
    static ApplyNvidiaSuperSamplingFrameGenerate(e) {
        return !!GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsDlss3GpuDevice() && (
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsNvidiaStreamlinePluginLoaded() && (
                GameSettingsDeviceRender_1.GameSettingsDeviceRender.EnableDLSSG(e), PerfSightController_1
                .PerfSightController.IsEnable) && UE.PerfSightHelper.PostEvent(820, e.toString()), !0)
    }
    static ApplyPcVsync(e) {
        var a = UE.GameUserSettings.GetGameUserSettings();
        return a.SetVSyncEnabled(1 === e), a.ApplySettings(!0), !0
    }
    static ApplyNvidiaSuperSamplingMode(e) {
        return !!GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsDlssGpuDevice() && (
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsNvidiaDlssPluginLoaded() && UE.DLSSLibrary
            .GetDLSSMode() !== e && (UE.DLSSLibrary.SetDLSSMode(e), PerfSightController_1.PerfSightController
                .IsEnable) && UE.PerfSightHelper.PostEvent(812, e.toString()), !0)
    }
    static ApplyNvidiaSuperSamplingQuality(e) {
        var a, t;
        return !(!GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsDlssGpuDevice() || (t =
            GameSettingsController_1.GameSettingsController.KuroRenderQualityLocalIndex, this.kYc === e &&
            this.OYc === t) || (this.OYc = t, this.kYc = e, GameSettingsDeviceRender_1
            .GameSettingsDeviceRender.IsNvidiaDlssPluginLoaded() && (99 === e ? t >= GameSettingsDefine_1
                .HEAVY_SCENEVULUME_INDEX_START && t <= GameSettingsDefine_1.HEAVY_SCENEVULUME_INDEX_END ? (
                    a = (t = UE.GameUserSettings.GetGameUserSettings()
                        .GetScreenResolution())
                    .X, t = t.Y, 3e3 < a || 3e3 < t ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(
                            GlobalData_1.GlobalData.World, "r.NGX.DLSS.Quality.Auto 0"), UE
                        .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                            "r.NGX.DLSS.Quality -2"), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "GameSettings", 59, "KuroLocalRenderSettingIndex Change DLSS.Quality -2")) : (UE
                        .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                            "r.NGX.DLSS.Quality.Auto 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                            GlobalData_1.GlobalData.World, "r.NGX.DLSS.Quality -1"), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("GameSettings", 59,
                            "KuroLocalRenderSettingIndex Change DLSS.Quality -1"))) : UE.KismetSystemLibrary
                .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.NGX.DLSS.Quality.Auto 1") : (UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.NGX.DLSS.Quality.Auto 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                        GlobalData_1.GlobalData.World, "r.NGX.DLSS.Quality " + e)), PerfSightController_1
                .PerfSightController.IsEnable) && UE.PerfSightHelper.PostEvent(812, e.toString()), 0))
    }
    static ApplyNvidiaSuperSamplingSharpness(e) {
        return !!GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsDlssGpuDevice() && (
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsNvidiaDlssPluginLoaded() && UE.DLSSLibrary
            .SetDLSSSharpness(e), !0)
    }
    static ApplyNvidiaReflex(e) {
        return !0
    }
    static ApplyHdrEnable(e) {
        return UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
            "r.HDR.EnableHDROutput " + e), !0
    }
    static ApplyFsrEnable(e) {
        return !GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsDlssGpuDevice() && !GameSettingsDeviceRender_1
            .GameSettingsDeviceRender.IsMetalFxDevice() && (Info_1.Info.IsGamepadPlatform() ? (UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.TemporalAASamples 4"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                    .GlobalData.World, "r.FidelityFX.FSR.PrimaryUpscale 1"), UE.KismetSystemLibrary
                .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.ScreenPercentage 77"), UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.MipMapLODBias -0.3765"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                    .GlobalData.World, "r.TemporalAACurrentFrameWeight 0.09")) : (Info_1.Info.IsPcPlatform() ? (
                    UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.NGX.DLSS.Enable 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                        .GlobalData.World, "r.TemporalAASamples 4"), 1 === e ? (UE.KismetSystemLibrary
                        .ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                            "r.FidelityFX.FSR.PrimaryUpscale 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                            GlobalData_1.GlobalData.World, "r.ScreenPercentage 77"), UE.KismetSystemLibrary
                        .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MipMapLODBias -0.3765"), UE
                        .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                            "r.TemporalAACurrentFrameWeight 0.09")) : (UE.KismetSystemLibrary
                        .ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                            "r.FidelityFX.FSR.PrimaryUpscale 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                            GlobalData_1.GlobalData.World, "r.ScreenPercentage 100"), UE.KismetSystemLibrary
                        .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MipMapLODBias 0.0"), UE
                        .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                            "r.TemporalAACurrentFrameWeight 0.25"))) : 1 === e ? (UE.KismetSystemLibrary
                    .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.FidelityFX.FSR.RCAS.Enabled 1"), UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.TemporalAA.ClampTolerant 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                        GlobalData_1.GlobalData.World, "r.TemporalAA.SharpenLimitDepth 10")) : (UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.FidelityFX.FSR.RCAS.Enabled 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                        GlobalData_1.GlobalData.World, "r.TemporalAA.ClampTolerant 2"), UE.KismetSystemLibrary
                    .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.TemporalAA.SharpenLimitDepth -1")),
                PerfSightController_1.PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(813, e
                    .toString())), !0)
    }
    static ApplyXessEnable(e) {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Game", 40, "ApplyXessEnable", ["XessEnable", e]), UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.XeSS.Enabled " + e),
            PerfSightController_1.PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(804, e.toString()), !
            0
    }
    static ApplyXessQuality(e) {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Game", 40, "ApplyXessQuality", ["XessQuality", e]), UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.XeSS.Quality " + e), !0
    }
    static ApplyXess2Enable(e) {
        e = 0 !== e;
        return e !== this.bWd && (this.bWd = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Game", 0,
                "ApplyXess2Enable", ["XessEnabled", this.bWd]), GameSettingsDeviceRender_1
            .GameSettingsDeviceRender.EnableXeSS(this.bWd)), !0
    }
    static ApplyXess2Fg(e) {
        var a = 0 !== e;
        return a !== this.RWd && (this.RWd = a, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Game", 0, "ApplyXess2Fg",
            ["XefgEnabled", this.RWd]), GameSettingsDeviceRender_1.GameSettingsDeviceRender.EnableXeFG(this
            .RWd)), PerfSightController_1.PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(827, e
            .toString()), !0
    }
    static ApplyXess2Quality(e) {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Render", 91, "ApplyXess2Quality", ["Xess2Quality", e +
            2]), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.XeSS.Quality " + (
                e + 2)), !0
    }
    static ApplyFsr3Enable(e) {
        return !!UE.KuroFFXFSR3BlueprintLibrary.IsGlobalSwitchOn() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Render", 91, "ApplyFsr3Enable", ["r.FidelityFX.FSR3.Enabled", e]), UE.KismetSystemLibrary
            .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.FidelityFX.FSR3.Enabled " + e), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Render", 91, "ApplyFsr3Enable", ["r.TemporalAA.Upsampling", e]),
            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.TemporalAA.Upsampling " + e), !0)
    }
    static ApplyFsr3Fg(e, a) {
        return !!UE.KuroFFXFSR3BlueprintLibrary.IsGlobalSwitchOn() && !!GameSettingsDeviceRender_1
            .GameSettingsDeviceRender.IsFFXFISupported() && (this.Cjd = a, this.pjd[a] = e, this.g6d = !(0 === e),
                this.IsInTemporaryFFXFIApplyState() && !this.IsTemporaryFFXFIApplyMode(a) ? Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Render", 91, "ApplyFsr3Fg", [
                    "IsInTemporaryFFXFIApplyState, failed to apply DefaultMode ", e
                ]) : (GameSettingsDeviceRender_1.GameSettingsDeviceRender.ApplyUnlimitedFrameRate(this.g6d), Log_1
                    .Log.CheckDebug() && Log_1.Log.Debug("Render", 91, "ApplyFsr3Fg", ["Fsr3FgApplyMode",
                        EFFXFIApplyMode[a]
                    ]), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.FidelityFX.FI.Enabled " + e), PerfSightController_1.PerfSightController.IsEnable && UE
                    .PerfSightHelper.PostEvent(826, e.toString())), !0)
    }
    static IsFsr3FgEnable() {
        return this.g6d
    }
    static GetFsr3FgApplyMode() {
        return this.Cjd
    }
    static GetFsr3FgSwitchState(e) {
        return this.pjd[e]
    }
    static IsTemporaryFFXFIApplyMode(e) {
        return e !== EFFXFIApplyMode.Default
    }
    static IsInTemporaryFFXFIApplyState() {
        return this.Ujd
    }
    static EnterTemporaryFFXFIApplyState() {
        this.Ujd = !0
    }
    static LeaveTemporaryFFXFIApplyState() {
        this.Ujd = !1
    }
    static ApplyFsr3Quality(e) {
        return !!UE.KuroFFXFSR3BlueprintLibrary.IsGlobalSwitchOn() && (e = 2 - e, Log_1.Log.CheckDebug() && Log_1
            .Log.Debug("Render", 91, "ApplyFsr3Quality", ["r.FidelityFX.FSR3.QualityMode", e]), UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.FidelityFX.FSR3.QualityMode " + e), !0)
    }
    static ApplyMetalFxEnable(e) {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Game", 40, "ApplyMetalFxEnable", ["MetalFxEnable", e]), UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MetalFxUpscale " + e), UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.TemporalAA.SharpenLimitDepth " + (1 === e ? 20 : -1)), PerfSightController_1.PerfSightController
            .IsEnable && UE.PerfSightHelper.PostEvent(818, e.toString()), !0
    }
    static ApplyBloomEnable(e) {
        return UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.Kuro.KuroBloomEnable " + e), PerfSightController_1.PerfSightController.IsEnable && UE
            .PerfSightHelper.PostEvent(811, e.toString()), !0
    }
    static ApplyIrxEnable(e) {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Game", 40, "ApplyIrxEnable", ["IrxEnable", e]), 1 === e ?
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.TurnOnIRX() : GameSettingsDeviceRender_1
            .GameSettingsDeviceRender.TurnOffIRX(), !0
    }
    static ApplySceneLightQuality(e) {
        var a;
        return Info_1.Info.IsMobilePlatform() ? GameSettingsDeviceRender_1.GameSettingsDeviceRender
            .IsIosAndAndroidHighDevice() ? (a = [1, 2, 3, 4, 4], UE.KismetSystemLibrary.ExecuteConsoleCommand(
                GlobalData_1.GlobalData.World, "r.Kuro.GlobalLightQuality " + a[e])) : (a = [1, 2, 3, 3, 3], UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.Kuro.GlobalLightQuality " + a[e])) : (a = [4, 4, 4, 4, 5, 5], e = MathUtils_1.MathUtils
                .Clamp(e, 0, a.length - 1), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData
                    .World, "r.Kuro.GlobalLightQuality " + a[e])), !0
    }
    static ApplyVolumeFog(e) {
        var a;
        return !!GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsEnableVolumeFog() && (Info_1.Info
            .IsPcOrGamepadPlatform() && (a = 0 < e ? 1 : 0, UE.KismetSystemLibrary.ExecuteConsoleCommand(
                    GlobalData_1.GlobalData.World, "r.volumetricfog " + a), UE.KismetSystemLibrary
                .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.VRS.VolumeCloudQuality " + e),
                PerfSightController_1.PerfSightController.IsEnable) && UE.PerfSightHelper.PostEvent(809, e
                .toString()), !0)
    }
    static ApplyVolumeLight(e) {
        var a;
        return Info_1.Info.IsPcOrGamepadPlatform() && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
            .GlobalData.World, "r.lightShaftQuality " + e), Info_1.Info.IsMobilePlatform() && (a =
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsIosAndAndroidHighDevice(), UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MobileLightShaft " + (
                a ? e : 0))), !0
    }
    static ApplyMotionBlur(e) {
        return UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MotionBlur.Amount " +
            e * (ModelManager_1.ModelManager?.CameraModel?.MainModel.MotionBlurModifier ?? .2)), !0
    }
    static ApplyMobileResolution(e) {
        if (!Info_1.Info.IsMobilePlatform()) return !1;
        2 === Info_1.Info.PlatformType && (0 === e ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                    .GlobalData.World, "r.TemporalAA.SharpenLimitDepth 50") : UE.KismetSystemLibrary
                .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.TemporalAA.SharpenLimitDepth -1"),
                GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsAndroidPlatformScreenBetter() && UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.TemporalAA.Sharpness 0.5"), GameSettingsDeviceRender_1.GameSettingsDeviceRender
                .IsAndroidPlatformScreenBad()) && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                .GlobalData.World, "r.TemporalAA.Sharpness 0.1"), 1 === GameSettingsDeviceRender_1
            .GameSettingsDeviceRender.InCacheSceneColorMode && UE.KismetSystemLibrary.ExecuteConsoleCommand(
                GlobalData_1.GlobalData.World, "r.CacheSceneColor.Start");
        let a = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetMobileResolutionByIndex(e);
        var t = UE.KismetSystemLibrary.GetConsoleVariableFloatValue("r.MobileContentScaleFactor"),
            r = UE.KismetSystemLibrary.GetConsoleVariableFloatValue("r.SecondaryScreenPercentage.GameViewport");
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Game", 16, "分辨率参数获取", ["r.MobileContentScaleFactor", t]);
        let i = 1;
        var l = cpp_1.KuroScreen.GetPhysicalScreenResolutionV2()
            .X,
            n = cpp_1.KuroScreen.GetPhysicalScreenResolutionV2()
            .Y;
        return GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsAndroidHighResolutionDevice() && 0 < n && (l <
                n && n < 1280 * t ? i = 1280 * t / n : n < l && n < 720 * t && (i = 720 * t / n), l = Math.min(r *
                    i, 100), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.SecondaryScreenPercentage.GameViewport " + l), Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                "Game", 40, "分辨率校正", ["deviceScaleCorrect", i], ["secondaryScreenPercentage", r], [
                    "newSecondaryScreenPercentage", l
                ]), GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDefaultScreenResolution()
            .Y < 750 && r < 70 && (a = Math.min(1.5 * a, 100)), PerfSightController_1.PerfSightController
            .IsEnable && UE.PerfSightHelper.PostEvent(803, e.toString()), UE.KismetSystemLibrary
            .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.ScreenPercentage " + a), Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("Game", 16, "分辨率参数设置", ["r.ScreenPercentage", a]), !0
    }
    static ApplySuperResolution(e) {
        return !1
    }
    static ApplyHorizontalViewSensitivity(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.SetCameraBaseYawSensitivity(e)
    }
    static ApplyVerticalViewSensitivity(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.SetCameraBasePitchSensitivity(e)
    }
    static ApplyAimHorizontalViewSensitivity(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.SetCameraAimingYawSensitivity(e)
    }
    static ApplyAimVerticalViewSensitivity(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.SetCameraAimingPitchSensitivity(e)
    }
    static ApplyCameraShakeStrength(e) {
        let a = 0;
        if (Info_1.Info.IsMobilePlatform()) a = e;
        else switch (e) {
            case 0:
                a = ModelManager_1.ModelManager.MenuModel.LowShake;
                break;
            case 1:
                a = ModelManager_1.ModelManager.MenuModel.MiddleShake;
                break;
            case 2:
                a = ModelManager_1.ModelManager.MenuModel.HighShake
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameSettings", 64, "相机抖动强度真实值", ["setting value", e], [
            "strength", a
        ]), ModelManager_1.ModelManager.CameraModel.MainModel.SetCameraShakeModify(a)
    }
    static ApplyTextLanguage(e) {
        var a, t = GameSettingsManager_1.GameSettingsManager.GetLanguageCodeById(e);
        return !!t && (a = LanguageSystem_1.LanguageSystem.PackageLanguage, LanguageSystem_1.LanguageSystem
            .PackageLanguage = t, ControllerHolder_1.ControllerHolder.KuroSdkController.PostKuroSdkEvent(16),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TextLanguageChange, a, t),
            EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsSyncLanguageChange, e), !0)
    }
    static ApplyTextLanguageOnGameStart(e) {
        e = GameSettingsManager_1.GameSettingsManager.GetLanguageCodeById(e);
        return void 0 !== e && (LanguageSystem_1.LanguageSystem.PackageLanguage = e, !0)
    }
    static ApplyLanguageAudio(e) {
        e = GameSettingsManager_1.GameSettingsManager.GetAudioCodeById(e);
        return !!e && (LanguageSystem_1.LanguageSystem.SetPackageAudio(e, GlobalData_1.GlobalData.World),
            ModelManager_1.ModelManager.RoleLangCustomModel?.ApplyPlayerVoiceAll(e), !0)
    }
    static ApplyMobileHorizontalViewSensitivity(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.SetCameraBaseYawSensitivity(e)
    }
    static ApplyMobileVerticalViewSensitivity(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.SetCameraBasePitchSensitivity(e)
    }
    static ApplyMobileAimHorizontalViewSensitivity(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.SetCameraAimingYawSensitivity(e)
    }
    static ApplyMobileAimVerticalViewSensitivity(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.SetCameraAimingPitchSensitivity(e)
    }
    static ApplyCommonSpringArmLength(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.CameraSettingNormalAdditionArmLength = e
    }
    static ApplyFightSpringArmLength(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.CameraSettingFightAdditionArmLength = e
    }
    static ApplyResetFocusEnable(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.IsEnableResetFocus = 1 === e
    }
    static ApplyIsSidestepCameraEnable(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.IsEnableSidestepCamera = 1 === e
    }
    static ApplyIsSoftLockCameraEnable(e) {
        ModelManager_1.ModelManager.CameraModel.MainModel.SetSettingSoftLockState(1 === e)
    }
    static ApplyJoystickShakeStrength(e) {
        var a = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction
            .JoystickShakeType);
        return this.WNa(a, e), !0
    }
    static ApplyJoystickShakeType(e) {
        var a = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction
            .JoystickShakeStrength);
        return this.WNa(e, a), !0
    }
    static WNa(e, a) {
        UE.BasePlayerController.SetKuroForceFeedbackConfig(e, a)
    }
    static ApplyWalkOrRunRate(e) {
        RoleGaitStatic_1.RoleGaitStatic.SetWalkOrRunRateForRocker(e)
    }
    static ApplyJoystickMode(e) {
        ModelManager_1.ModelManager.BattleUiModel.SetIsDynamicJoystick(1 === e)
    }
    static ApplyAutoSwitchSkillButtonMode(e) {
        ModelManager_1.ModelManager.BattleUiModel.SetIsAutoSwitchSkillButtonMode(0 === e)
    }
    static ApplyAimAssistEnable(e) {
        ModelManager_1.ModelManager.CameraModel?.MainModel.SetAimAssistEnable(1 === e)
    }
    static ApplyKeyboardLockEnemyMode(e) {
        ControllerHolder_1.ControllerHolder.FormationDataController.SetKeyboardLockEnemyMode(e)
    }
    static ApplyHorizontalViewRevert(e) {
        var a = ConfigManager_1.ConfigManager.MenuBaseConfig?.GetAxisRevertConfigListByRevertType(0);
        a && this.Zia(1 === e, a)
    }
    static ApplyVerticalViewRevert(e) {
        var a = ConfigManager_1.ConfigManager.MenuBaseConfig?.GetAxisRevertConfigListByRevertType(1);
        a && this.Zia(1 === e, a)
    }
    static RefreshViewRevertState(e) {
        let a = 0,
            t = 0;
        2 === e && (a = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                .HorizontalViewRevert) ?? 0, t = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(
                GameSettingsDefine_1.EFunction.VerticalViewRevert) ?? 0), this.ApplyHorizontalViewRevert(a), this
            .ApplyVerticalViewRevert(t)
    }
    static Zia(a, e) {
        for (const p of e) {
            var t = p.AxisName,
                r = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(t);
            if (r) {
                var i = p.RevertInfo,
                    t = r.GetAllInputAxisKeyMap();
                if (t)
                    for (var [l, n] of t) {
                        var o, s, g = new Map;
                        for ([o, s] of i) {
                            var _ = n.get(o);
                            if (_) {
                                let e = 0;
                                _ = _.Scale;
                                0 === s && (e = a ? 0 < _ ? -_ : _ : 0 < _ ? _ : -_), 1 === s && (e = a ? 0 < _ ?
                                    _ : -_ : 0 < _ ? -_ : _), g.set(o, e)
                            }
                        }
                        g.size <= 0 || r.SetKeys(g, l)
                    }
            }
        }
    }
    static ApplyGamepadLockEnemyMode(e) {
        ControllerHolder_1.ControllerHolder.FormationDataController.SetGamepadLockEnemyMode(e)
    }
    static ApplyEnemyHitDisplayMode(e) {
        ModelManager_1.ModelManager.BulletModel.OpenHitMaterial = 1 === e
    }
    static ApplyPushEnableState(e, a) {
        0 === e ? ControllerHolder_1.ControllerHolder.KuroPushController.TurnOffPush() : ControllerHolder_1
            .ControllerHolder.KuroPushController.TurnOnPush(1 === a)
    }
    static ApplyAutoAdjustImageQuality(e) {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.SetIsAutoAdjustImageQuality(1 === e),
            PerfSightController_1.PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(824, e.toString())
    }
    static ApplyShowDamage(e) {
        DamageUiManager_1.DamageUiManager.SetDamageViewVisible(1 === e)
    }
    static ApplyDynamicBones(e) {
        ControllerHolder_1.ControllerHolder.CreatureController.SetKawaiiEnable(e)
    }
    static ApplyDolbyAtmos(e) {
        AudioSystem_1.AudioSystem.SetRtpcValue(AudioDefine_1.RTPC_DOLBY_ATMOS, e)
    }
    static ApplyUiPureMode(e) {
        return 1 === e ? (ControllerHolder_1.ControllerHolder.BattleUiControl.TryOpenPureMode(), !1) :
            ControllerHolder_1.ControllerHolder.BattleUiControl.TryClosePureMode()
    }
    static ApplyRayTracing(e) {
        0 < e && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
            "sg.RayTracingQuality " + e);
        var a = UE.BlueprintPathsLibrary.ProjectSavedDir() + "SaveGames/RTX.json",
            a = (UE.KuroStaticLibrary.FileExists(a) && UE.KuroStaticLibrary.DeleteFile(a), UE
                .KuroRenderingRuntimeBPPluginBPLibrary.SetRayTracingEnable(0 < e), 0 < e &&
                GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsDlss3GpuDevice());
        return UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MegaLights.Allowed " +
                (a ? 1 : 0)), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 73, "MegaLights 开关", [
                "rayTracing", e
            ], ["allowMegaLights", a]), PerfSightController_1.PerfSightController.IsEnable && UE.PerfSightHelper
            .PostEvent(821, e.toString()), !0
    }
    static ApplyRayTracedReflection(e) {
        return 0 < e ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
            "r.Lumen.Reflections.Allow 1"), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 73,
            "光追反射开启")) : (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
            "r.Lumen.Reflections.Allow 0"), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 73,
            "光追反射关闭")), PerfSightController_1.PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(822,
            e.toString()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdateRayTraceReflection, 0 <
            e), !0
    }
    static ApplyRayTracedGI(e) {
        return 0 < e ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
            "r.Lumen.DiffuseIndirect.Allow 1"), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 73,
            "光追全局光照开启")) : (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
            "r.Lumen.DiffuseIndirect.Allow 0"), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 73,
            "光追全局光照关闭")), PerfSightController_1.PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(
            823, e.toString()), !0
    }
    static ApplyRayTracedShadow(e) {
        return 0 < e ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.RayTracing.Shadows 1"), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 73,
            "光追阴影开启")) : (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.RayTracing.Shadows 0"), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 73,
            "光追阴影关闭")), !0
    }
    static ApplySaturationClient(e) {
        let a = 1;
        return e <= 50 && (a = MathUtils_1.MathUtils.Lerp(0, 1, 2 * e / 100)), 50 < e && (a = MathUtils_1.MathUtils
            .Lerp(1, 2, 2 * (e - 50) / 100)), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
            .GlobalData.World, "r.Client.Saturation " + a), !0
    }
    static ApplyContrastClient(e) {
        let a = 1;
        return e <= 50 && (a = MathUtils_1.MathUtils.Lerp(.5, 1, 2 * e / 100)), 50 < e && (a = MathUtils_1.MathUtils
            .Lerp(1, 2, 2 * (e - 50) / 100)), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
            .GlobalData.World, "r.Client.Contrast " + a), !0
    }
    static ApplySkinDamageMode(e) {
        CharacterSkinDamageComponent_1.CharacterSkinDamageComponent.EnableSkinDamage = 1 === e, EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnResetSkinDamageMode)
    }
    static ApplyAFMEOption(e) {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.EnableAFME(e), PerfSightController_1.PerfSightController
            .IsEnable && (1 === UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.KuroFI.Enable") ? UE
                .PerfSightHelper.PostEvent(829, e ? "1" : "0") : UE.PerfSightHelper.PostEvent(828, e ? "1" : "0"))
    }
    static ApplyAutoRun(e) {
        return void 0 !== ModelManager_1.ModelManager.BattleUiModel && void 0 !== ModelManager_1.ModelManager
            .BattleUiModel.FormationData && (ModelManager_1.ModelManager.BattleUiModel.FormationData
                .AutoMovingSettingEnable = 0 < e, !0)
    }
    static ApplyAutoSprint(e) {
        return void 0 !== ModelManager_1.ModelManager.BattleUiModel && void 0 !== ModelManager_1.ModelManager
            .BattleUiModel.FormationData && (ModelManager_1.ModelManager.BattleUiModel.FormationData
                .AutoSprintSettingEnable = 0 < e, !0)
    }
    static ApplyVulkan(e) {
        return UE.KuroRenderingRuntimeBPPluginBPLibrary.SetVulkanPromotion(0 < e), !0
    }
    static ApplyWaterInteract(e) {
        var a, t;
        return 0 === e ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.MarchingCubes.EnablePrePass 0") : ((a = new Set)
                .add("Windows_AMD_Graphics"), a.add("Windows_IntelARCB570"), a.add("Windows_IntelARCA770"), a.add(
                    "Windows_IntelARCMiddle"), a.add("Windows_Intel"), t = UE.KuroRenderingRuntimeBPPluginBPLibrary
                .GetDeviceProfileProfileName(), a.has(t) || UE.KismetSystemLibrary.ExecuteConsoleCommand(
                    GlobalData_1.GlobalData.World, "r.MarchingCubes.EnablePrePass 1")), ModelManager_1.ModelManager
            .SceneBattleInteractModel.Open = 0 < e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .SetEnvironmentInteraction, e), !0
    }
    static ApplyVegetationDither(e) {
        var a = new UE.FName("FoliageDitherState");
        return UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, RenderDataManager_1
            .RenderDataManager.Get()
            .GetGlobalShaderParameters(), a, 0 < e ? 1 : 0), !0
    }
    static ApplyVegetationDensity(e) {
        switch (e) {
            case 0:
                UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "foliage.DensityScale 0.6");
                break;
            case 1:
                UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "foliage.DensityScale 0.7");
                break;
            case 2:
                UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "foliage.DensityScale 0.8");
                break;
            case 3:
                UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "foliage.DensityScale 1")
        }
        return !0
    }
    static ApplyImageDisplayMode(e) {
        switch (e) {
            case 0:
                UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.Kuro.KuroEnableScreenFilter 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                        GlobalData_1.GlobalData.World, "r.Tonemapper.BrightnessAndTextureDisable 1"), UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.BlueLightFilter.Disable 1");
                break;
            case 1:
                ControllerHolder_1.ControllerHolder.FilterSettingController.IsFilterSettingChange() ? UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.Kuro.KuroEnableScreenFilter 1") : UE.KismetSystemLibrary.ExecuteConsoleCommand(
                        GlobalData_1.GlobalData.World, "r.Kuro.KuroEnableScreenFilter 0"), UE.KismetSystemLibrary
                    .ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.Tonemapper.BrightnessAndTextureDisable 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                        GlobalData_1.GlobalData.World, "r.BlueLightFilter.Disable 1");
                break;
            case 2:
                UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.Kuro.KuroEnableScreenFilter 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                        GlobalData_1.GlobalData.World, "r.Tonemapper.BrightnessAndTextureDisable 0"), UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.BlueLightFilter.Disable 0")
        }
        return !0
    }
    static ApplyEyeProtectionMode(e) {
        var a, t, r, i;
        return UE.KuroGISystem.ApplyEyeProtectionEnvironment(GlobalData_1.GlobalData.World, e), 2 === e && (a =
            GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction
                .EyeProtectionTemp), t = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(
                GameSettingsDefine_1.EFunction.EyeProtectionStrength), r = GameSettingsManager_1
            .GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.EyeProtectionBrightness),
            i = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction
                .EyeProtectionTexture), GameSettingsUtils.ApplyEyeProtectionTemp(a, e), GameSettingsUtils
            .ApplyEyeProtectionStrength(t, e), GameSettingsUtils.ApplyEyeProtectionBrightness(r, e),
            GameSettingsUtils.ApplyEyeProtectionTexture(i, e)), !0
    }
    static ApplyEyeProtectionTemp(e, a) {
        return UE.KuroGISystem.ApplyEyeProtectionTemperature(GlobalData_1.GlobalData.World, e, a), !0
    }
    static ApplyEyeProtectionStrength(e, a) {
        return UE.KuroGISystem.ApplyEyeProtectionStrength(GlobalData_1.GlobalData.World, e, a), !0
    }
    static ApplyEyeProtectionBrightness(e, a) {
        return UE.KuroGISystem.ApplyEyeProtectionBrightness(GlobalData_1.GlobalData.World, e, a), !0
    }
    static ApplyEyeProtectionTexture(e, a) {
        return UE.KuroGISystem.ApplyEyeProtectionTexture(GlobalData_1.GlobalData.World, e, a), !0
    }
    static ApplyAutoExposure(e) {
        return UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
            "r.Kuro.AutoExposurePlayerCustom " + e), !0
    }
    static ApplyAdjustiveGamePadTrigger(e) {
        UE.TriggerEffectBPLibrary.SetTriggerEffectState(Global_1.Global.CharacterController, 1 === e)
    }
    static MapGamepadDeadZoneUiToEngine(e) {
        return e / 100 * .9
    }
    static ApplyGamepadLeftStickDeadZone(e) {
        this.Q70(e, ["Gamepad_LeftX", "Gamepad_LeftY"])
    }
    static ApplyGamepadRightStickDeadZone(e) {
        this.Q70(e, ["Gamepad_RightX", "Gamepad_RightY"])
    }
    static ApplyGamepadLeftTriggerDeadZone(e) {
        this.Q70(e, ["Gamepad_LeftTriggerAxis"])
    }
    static ApplyGamepadRightTriggerDeadZone(e) {
        this.Q70(e, ["Gamepad_RightTriggerAxis"])
    }
    static Q70(e, a) {
        var t = this.MapGamepadDeadZoneUiToEngine(e);
        for (const r of a) UE.KuroStaticLibrary.SetInputKeyDeadZone(Global_1.Global.CharacterController, 0, new UE
            .Key(new UE.FName(r)), t)
    }
    static ApplyMotorAutoLongPressSpeedUp(e) {
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.AutoNitrogenSettingEnable = 1 === e
    }
    static ApplyMotorAutoAcceleratorSettingEnable(e) {
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.AutoAcceleratorSettingEnable = 1 === e
    }
    static ApplyMotorDriftAcceleratorSettingEnable(e) {
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.DriftAcceleratorSettingEnable = 1 === e
    }
    static ApplyMotorHudVisible(e) {
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.SetHudVisible(0 === e, "设置系统设置")
    }
    static ApplyMotorIsDynamicJoystick(e) {
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.SetIsDynamicJoystick(1 === e)
    }
    static ApplyUiBrightness(e) {
        var a = ModelManager_1.ModelManager.MenuModel?.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction
            .PeakBrightness);
        UE.KuroGISystem.ApplyHDRMetaData(GlobalData_1.GlobalData.World, e, a ?? 0)
    }
    static ApplyPeakBrightness(e) {
        var a = ModelManager_1.ModelManager.MenuModel?.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction
            .UiBrightness);
        UE.KuroGISystem.ApplyHDRMetaData(GlobalData_1.GlobalData.World, a ?? 0, e)
    }
    static ApplyAnisoLevel(e) {
        switch (e) {
            case 0:
                UE.KuroRenderingRuntimeBPPluginBPLibrary.SetAnisoLevel(1);
                break;
            case 1:
                UE.KuroRenderingRuntimeBPPluginBPLibrary.SetAnisoLevel(2);
                break;
            case 2:
                UE.KuroRenderingRuntimeBPPluginBPLibrary.SetAnisoLevel(4);
                break;
            case 3:
                UE.KuroRenderingRuntimeBPPluginBPLibrary.SetAnisoLevel(8);
                break;
            case 4:
                UE.KuroRenderingRuntimeBPPluginBPLibrary.SetAnisoLevel(16)
        }
    }
    static ApplyLoadingRangeScaleLevel(e) {
        var a, t, r = ModelManager_1.ModelManager.MenuModel.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction
            .IMAGEQUALITY);
        return void 0 !== r && !!(r = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDeviceRenderFeature(
            r)) && (a = ((r = r.LoadingRangeScale) - 100) / 2, a = MathUtils_1.MathUtils.Clamp(100 + a * e, 100,
                r) / 100, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "wp.Runtime.PlannedLoadingRangeScaleExtra " + a), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                    GlobalData_1.GlobalData.World, "wp.Runtime.LoadingRangeScaleExtra " + a), void 0 !== this.yxC &&
                void 0 !== this.SxC && void 0 !== this.MxC && (Info_1.Info.IsPcOrGamepadPlatform() ? (r = this.yxC *
                    a, UE.KuroStaticLibrary.SetConsoleVariableWithCurrentPriority_Float(
                        "r.Kuro.Foliage.GrassCullDistanceMax", r), t = this.MxC + .3 * e, UE.KuroStaticLibrary
                    .SetConsoleVariableWithCurrentPriority_Float("foliage.LODDistanceScale", t), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("GameSettings", 92, "ApplyLoadingRangeScaleLevel", [
                        "grassCullDistance", r
                    ], ["grassLODDistanceScale", t])) : (r = this.SxC * a, UE.KuroStaticLibrary
                    .SetConsoleVariableWithCurrentPriority_Float("r.Kuro.Foliage.MobileGrassCullDistanceMax",
                    r), t = this.MxC + .15 * e, UE.KuroStaticLibrary
                    .SetConsoleVariableWithCurrentPriority_Float("foliage.LODDistanceScale", t), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("GameSettings", 92, "ApplyLoadingRangeScaleLevel", [
                        "grassCullDistance", r
                    ], ["grassLODDistanceScale", t]))), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .LoadingRangeScaleChanged, a), !0)
    }
}(exports.GameSettingsUtils = GameSettingsUtils)
.kYc = void 0, GameSettingsUtils.OYc = void 0, GameSettingsUtils.bWd = !1, GameSettingsUtils.RWd = !1, GameSettingsUtils
    .g6d = !1, GameSettingsUtils.Cjd = EFFXFIApplyMode.Default, GameSettingsUtils.pjd = {
        [EFFXFIApplyMode.Default]: 0,
        [EFFXFIApplyMode.Seq]: 0,
        [EFFXFIApplyMode.Loading]: 0,
        [EFFXFIApplyMode.UIView]: 0
    }, GameSettingsUtils.Ujd = !1, GameSettingsUtils.yxC = void 0, GameSettingsUtils.SxC = void 0, GameSettingsUtils
    .MxC = void 0;
//# sourceMappingURL=GameSettingsUtils.js.map
