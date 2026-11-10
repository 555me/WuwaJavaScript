"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameSettingsManager = void 0;
const UE = require("ue");
Info_1 = require("../../Core/Common/Info");
LanguageSystem_1 = require("../../Core/Common/LanguageSystem");
Log_1 = require("../../Core/Common/Log");
CommonDefine_1 = require("../../Core/Define/CommonDefine");
BaseConfigController_1 = require("../../Launcher/BaseConfig/BaseConfigController");
VideoResUpdate_1 = require("../../Launcher/DiffPatch/Update/VideoResUpdate");
CloudGameManagerLauncher_1 = require("../../Launcher/Platform/CloudGameManagerLauncher");
Platform_1 = require("../../Launcher/Platform/Platform");
HotFixManager_1 = require("../../Launcher/Ui/HotFix/HotFixManager");
ResourceUpdateManager_1 = require("../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager");
LauncherDeviceTierLib_1 = require("../../Launcher/Util/LauncherDeviceTierLib");
LauncherGameSettingLib_1 = require("../../Launcher/Util/LauncherGameSettingLib");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
LocalStorage_1 = require("../Common/LocalStorage");
LocalStorageDefine_1 = require("../Common/LocalStorageDefine");
GlobalData_1 = require("../GlobalData");
OpenHarmonySdkController_1 = require("../KuroSdk/OpenHarmonySdkController");
CloudGameManager_1 = require("../Manager/CloudGameManager");
ConfigManager_1 = require("../Manager/ConfigManager");
ModelManager_1 = require("../Manager/ModelManager");
GameSettingsDefine_1 = require("./GameSettingsDefine");
GameSettingsDeviceRender_1 = require("./GameSettingsDeviceRender");
GameSettingsInitValueSource_1 = require("./Misc/GameSettingsInitValueSource");
class GameSettingsManager
{
    static get ValidApplyConfigMap()
    {
        if (void 0 === this.Fsc)
        {
            this.Fsc = new Map;
            for (const i of ConfigManager_1.ConfigManager.MenuBaseConfig.GetMenuBaseConfig())
            {
                var [e, t] = this.CheckConfigValidByCheckList(i);
                e ? this.ZMc(i) || i.FunctionId in GameSettingsDefine_1.EFunction ? this.Fsc.has(i.FunctionId) ? Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 65, "可应用的选项出现冲突，请认真检查配置【CheckList】", ["出现冲突的functionId", i.FunctionId], ["已保存的设置id";
this.Fsc.get(i.FunctionId)?.Id], ["发生冲突的设置id", i.Id]) : this.Fsc.set(i.FunctionId, i) : Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 65, "存在未注册在EFunction中的功能（非按键），视作该功能不存在", ["cfg id", i.Id], ["cfg FunctionId", i.FunctionId]) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameSettings", 65, "非法设置项", ["cfg id", i.Id], ["cfg FunctionId", i.FunctionId], ["reason", t])
            }
        }
        return this.Fsc
    }
    static CheckConfigValidByCheckList(e)
    {
        var t, [i, a] = this.Vsc(e);
        return i ? ([i, t] = this.jsc(e.FunctionId), i ? ([i, e] = this.udc(e), i ? [!0, "NONE"] : [!1, "CheckDeviceExtra:" + e]) : [!1, "CheckDeviceVendor:" + t]) : [!1, "CheckPlatform:" + a]
    }
    static IsEditorImageQualityUnlocked()
    {
        return UE.KuroStaticLibrary.IsWithEditor() && Info_1.Info.IsPcPlatform() && 0 !== UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.Kuro.UnlockAllImageQuality")
    }
    static IsShowMobileVeryHighOption()
    {
        return 25 === GameSettingsDeviceRender_1.GameSettingsDeviceRender.DeviceType || 35 === GameSettingsDeviceRender_1.GameSettingsDeviceRender.DeviceType
    }
    static IsShowPcVeryHighOption()
    {
        if (GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsNvidiaLaptopGPU())
        {
            if (14 === GameSettingsDeviceRender_1.GameSettingsDeviceRender.DeviceType) return !0
        }
        else if (15 === GameSettingsDeviceRender_1.GameSettingsDeviceRender.DeviceType) return !0;
        return !1
    }
    static IsShowVeryHighOption()
    {
        return Info_1.Info.IsPcPlatform() ? this.IsShowPcVeryHighOption() : !!Info_1.Info.IsMobilePlatform() && this.IsShowMobileVeryHighOption()
    }
    static IsShowPcHighestOption()
    {
        if (!GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsFrameRate120DeviceForAllDevice()) return !1;
        if (GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsNvidiaLaptopGPU())
        {
            if (15 === GameSettingsDeviceRender_1.GameSettingsDeviceRender.DeviceType) return !0
        }
        else if (16 === GameSettingsDeviceRender_1.GameSettingsDeviceRender.DeviceType) return !0;
        return !!GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsNvidia5060AndAbove()
    }
    static IsPcHighestDevice()
    {
        return 16 === GameSettingsDeviceRender_1.GameSettingsDeviceRender.DeviceType && GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsFrameRate120DeviceForAllDevice()
    }
    static SetResourceQualityTierForTest(e)
    {
        Info_1.Info.IsBuildShipping || (this.GWM = e)
    }
    static OWM()
    {
        return Info_1.Info.IsBuildShipping || void 0 === this.GWM ? HotFixManager_1.HotFixManager.LocalResourceQualityTier : this.GWM
    }
    static GetMaxQualityLevelByResourceTier()
    {
        if (!this.IsEditorImageQualityUnlocked() && HotFixManager_1.HotFixManager.IsTierEnabled())
        {
            var e = this.OWM();
            if (Info_1.Info.IsPcPlatform()) switch (e)
            {
                case LauncherDeviceTierLib_1.ETier.SD:
                    return 2;
                case LauncherDeviceTierLib_1.ETier.HD:
                    return 3;
                case LauncherDeviceTierLib_1.ETier.UHD:
                    return 5;
                default:
                    return
            }
            if (Info_1.Info.IsMobilePlatform()) switch (e)
            {
                case LauncherDeviceTierLib_1.ETier.SD:
                    return 2;
                case LauncherDeviceTierLib_1.ETier.HD:
                    return 4;
                default:
                    return
            }
        }
    }
    static ClampQualityByResourceTier(e)
    {
        var t = this.GetMaxQualityLevelByResourceTier();
        return void 0 === t || e <= t ? e : (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 5, "[画质预设刷新] 推荐画质超过资源档位上限，夹降", ["quality", e], ["cap", t]), t)
    }
    static GetMaxImageDetailByResourceTier()
    {
        if (!this.IsEditorImageQualityUnlocked() && HotFixManager_1.HotFixManager.IsTierEnabled())
        {
            var e = this.OWM();
            if (Info_1.Info.IsPcPlatform()) switch (e)
            {
                case LauncherDeviceTierLib_1.ETier.SD:
                    return 1;
                case LauncherDeviceTierLib_1.ETier.HD:
                    return 2;
                default:
                    LauncherDeviceTierLib_1.ETier.UHD;
                    return
            }
            return Info_1.Info.IsMobilePlatform() ? e !== LauncherDeviceTierLib_1.ETier.SD ? void LauncherDeviceTierLib_1.ETier.HD : 1 : void 0
        }
    }
    static UHM(e)
    {
        var t, i;
        a = this.GetMaxImageDetailByResourceTier();
        void 0 === a || void 0 === (t = this.$sc.get(GameSettingsDefine_1.EFunction.IMAGEDETAIL)) || void 0 === (i = t.GetCachedValueBySourceType(e)) || i <= a || (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 5, "[画面细节] 推荐画质联动的画面细节超过资源档位上限，夹降", ["cached", i], ["cap", a]), t.RefreshCacheValue(a, e))
    }
    static udc(e)
    {
        e = e.Device;
        return "isShowHighest" === e ? [this.IsShowPcHighestOption(), "isShowHighest"] : "isShowVeryHigh" === e ? [!this.IsShowPcHighestOption() && this.IsShowVeryHighOption(), "isShowVeryHigh"] : "isBelowVeryHigh" === e ? [!this.IsShowPcHighestOption() && !this.IsShowVeryHighOption(), "isBelowVeryHigh"] : "isNotAndroidVeryHigh" === e ? [!(Info_1.Info.IsAndroidPlatform() && GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsAndroidHighestResolutionDevice()), "isNotAndroidVeryHigh"] : "isAndroidVeryHigh" === e ? [Info_1.Info.IsAndroidPlatform() && GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsAndroidHighestResolutionDevice(), "isAndroidVeryHigh"] : "isLowMemory" === e ? [UE.KuroStaticLibrary.IsLowMemoryDevice(), "isLowMemory"] : "isNotLowMemory" === e ? [!UE.KuroStaticLibrary.IsLowMemoryDevice(), "isNotLowMemory"] : "isNot120Frame" === e ? [!GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsFrameRate120DeviceForAllDevice(), "isNot120Frame"] : "is120Frame" === e ? [GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsFrameRate120DeviceForAllDevice(), "is120Frame"] : "isCloudGame" === e ? [Platform_1.Platform.IsCloudGame(), "isCloudGame"] : "isNotCloudGame" === e ? [!Platform_1.Platform.IsCloudGame(), "isNotCloudGame"] : "isNotColudGameNotOpenHarmony" === e ? [!Platform_1.Platform.IsCloudGame() && !Platform_1.Platform.IsOpenHarmonyPlatform(), "isNotColudGameAndOpenHarmony"] : "isOpenHarmony" === e ? [Platform_1.Platform.IsOpenHarmonyPlatform(), "isOpenHarmony"] : "isNotOpenHarmony" === e ? [!Platform_1.Platform.IsOpenHarmonyPlatform(), "isNotOpenHarmony"] : "isAutoAdjustImageQuality" === e ? [Platform_1.Platform.IsPcPlatform() || Platform_1.Platform.IsAndroidPlatform() || Platform_1.Platform.IsOpenHarmonyPlatform(), "isAutoAdjustImageQuality"] : "isMac" === e ? [Info_1.Info.IsMacPlatform(), "isMac"] : "isNotMac" === e ? [!Info_1.Info.IsMacPlatform(), "isNotMac"] : "isNotMobile" === e ? [!Info_1.Info.IsMobilePlatform(), "isNotMobile"] : "isMetalSupport" === e ? [GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsMetalFxDevice(), "isMetalSupport"] : "isRedMagicLow" === e ? [GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsRedMagicLow(), "isRedMagicLow"] : "isRedMagicHigh" === e ? [GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsRedMagicHigh(), "isRedMagicHigh"] : "isNotRedMagic" === e ? [!GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsRedMagic(), "isNotRedMagic"] : "isNotGrayscale" === e ? [ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit(), "isNotGrayscale"] : "isNotClearPack" === e ? [VideoResUpdate_1.VideoResUpdate.IsVideoClearGrayBoxHit(), "isNotClearPack"] : "is50Series" === e ? [GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsRTX50(), "is50Series"] : "isNot50Series" === e ? [!GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsRTX50(), "isNot50Series"] : "isWindows" === e ? [Info_1.Info.IsWindowsPlatform() && !Platform_1.Platform.IsCloudGame(), "isWindows"] : "isNotWindows" === e ? [!Info_1.Info.IsWindowsPlatform() || Platform_1.Platform.IsCloudGame(), "isNotWindows"] : "WindowsAndMobile" === e ? [Info_1.Info.IsWindowsPlatform() && !Platform_1.Platform.IsCloudGame() || Info_1.Info.IsMobilePlatform(), "WindowsAndMobile"] : "isEnergySavingFrameGen" === e ? [GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsEnergySavingFrameInterpolationSupported(), "isEnergySavingFrameGen"] : "isNotEnergySavingFrameGen" === e ? [!GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsEnergySavingFrameInterpolationSupported(), "isNotEnergySavingFrameGen"] : "isNotIOS" === e ? [!Info_1.Info.IsIosPlatform(), "isNotIOS"] : "isSubPackageHigh" === e ? [HotFixManager_1.HotFixManager.IsTierEnabled() && HotFixManager_1.HotFixManager.IsMobileHighEndDevice(), "isSubPackageHigh"] : "HarmonyOSSuperResolution" === e ? [OpenHarmonySdkController_1.OpenHarmonySdkController.CanUse() && GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsMaleoonSuperResolutionSupported(), "HarmonyOSSuperResolution"] : "HarmonyOSRayTracingNormal" === e ? [OpenHarmonySdkController_1.OpenHarmonySdkController.CanUse() && GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsMaleoonRayTracingNormalSupported(), "HarmonyOSRayTracingNormal"] : "HarmonyOSRayTracingSuper" === e ? [OpenHarmonySdkController_1.OpenHarmonySdkController.CanUse() && GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsMaleoonRayTracingSuperSupported(), "HarmonyOSRayTracingSuper"] : [!0, "DEFAULT"]
    }
    static jsc(e)
    {
        var t = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsDlssGpuDevice() && GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsDlssSupported();
        i = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsFsrDevice();
        a = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsPWSDKDevice();
        n = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsDlss3GpuDevice() && GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsDlssSupported();
        r = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsVulkanDevice();
        s = 0 < GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetD3D12Type();
        o = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsXess2Supported();
        g = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsXeFGSupported();
        _ = UE.KuroFFXFSR3BlueprintLibrary.IsGlobalSwitchOn();
        S = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsFsr3Supported();
        m = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsFFXFISupported();
        c = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsFsr3FallbackToFsr();
        f = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsShowRayTracingSetting();
        u = 0 < this.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.RayTracing);
        G = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetLumenGISupported() && f && u;
        D = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetLumenReflectionsSupported() && f && u;
        d = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRayTracingShadowsSupported() && f && u;
        v = UE.KismetRenderingLibrary.IsSupportedAFME();
        switch (e)
        {
            case GameSettingsDefine_1.EFunction.NVIDIADLSS:
                return [t, "EFunction.NVIDIADLSS"];
            case GameSettingsDefine_1.EFunction.NVIDIADLSSFG:
                return [n && s, "EFunction.NVIDIADLSSFG"];
            case GameSettingsDefine_1.EFunction.NVIDIADLSSQUALITY:
                return [t, "EFunction.NVIDIADLSSQUALITY"];
            case GameSettingsDefine_1.EFunction.NVIDIADLSSSHARPNESS:
                return [t, "EFunction.NVIDIADLSSSHARPNESS"];
            case GameSettingsDefine_1.EFunction.NVIDIAREFLEX:
                return [t, "EFunction.NVIDIAREFLEX"];
            case GameSettingsDefine_1.EFunction.FSR:
                return [i || c, "EFunction.FSR"];
            case GameSettingsDefine_1.EFunction.IRX:
                return [a, "EFunction.IRX"];
            case GameSettingsDefine_1.EFunction.METALFX:
                return [GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsMetalFxDevice(), "EFunction.METALFX"];
            case GameSettingsDefine_1.EFunction.XESS:
                return [!1, "EFunction.XESS"];
            case GameSettingsDefine_1.EFunction.XESS_QUALITY:
                return [!1, "EFunction.XESS_QUALITY"];
            case GameSettingsDefine_1.EFunction.XESS2:
            case GameSettingsDefine_1.EFunction.XESS2_QUALITY:
                return [o, "EFunction.XESS2"];
            case GameSettingsDefine_1.EFunction.XESS2_FG:
                return [o && g, "EFunction.XESS2_FG"];
            case GameSettingsDefine_1.EFunction.FSR3:
            case GameSettingsDefine_1.EFunction.FSR3_QUALITY:
                return [S && s && _, "EFunction.FSR3"];
            case GameSettingsDefine_1.EFunction.FSR3_FG:
                return [m && s && _, "EFunction.FSR3_FG"];
            case GameSettingsDefine_1.EFunction.SCENEAO:
                return [!Info_1.Info.IsMobilePlatform() || GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsAndroidPlatformAOValid() || GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsIOSPlatformAOValid() || GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsOpenHarmonyPlatformAOValid(), "EFunction.SCENEAO"];
            case GameSettingsDefine_1.EFunction.VOLUMEFOG:
                return [!Info_1.Info.IsMacPlatform(), "EFunction.VOLUMEFOG"];
            case GameSettingsDefine_1.EFunction.DOLBYATOMS:
                return [UE.KuroAudioStatics.IsDolbyAtmosGameSupported(), "EFunction.DOLBYATOMS"];
            case GameSettingsDefine_1.EFunction.RayTracing:
                return [f, "EFunction.RayTracing"];
            case GameSettingsDefine_1.EFunction.RayTracedGI:
                return [G, "EFunction.RayTracedGI"];
            case GameSettingsDefine_1.EFunction.RayTracedReflection:
                return [D, "EFunction.RayTracedReflection"];
            case GameSettingsDefine_1.EFunction.RayTracedShadow:
                return [d, "EFunction.RayTracedShadow"];
            case GameSettingsDefine_1.EFunction.AdrenoFME:
                return [v, "EFunction.AdrenoFME"];
            case GameSettingsDefine_1.EFunction.Vulkan:
                return [r, "EFunction.Vulkan"];
            default:
                return [!0, "DEFAULT"]
        }
    }
    static Vsc(e)
    {
        switch (e.Platform)
        {
            case 1:
                return [Info_1.Info.IsPcOrGamepadPlatform() && !Platform_1.Platform.IsCloudGame(), "EMenuConfigPlatform.PC_OR_PS"];
            case 2:
                return [Info_1.Info.IsMobilePlatform() || Info_1.Info.IsOpenHarmonyPlatform() || Platform_1.Platform.IsCloudGame(), "EMenuConfigPlatform.MOBILE"];
            case 3:
                return [Info_1.Info.IsAndroidPlatform() || Info_1.Info.IsOpenHarmonyPlatform(), "EMenuConfigPlatform.ANDROID"];
            case 4:
                return [Info_1.Info.IsIosPlatform(), "EMenuConfigPlatform.IOS"];
            case 5:
                return [Info_1.Info.IsPs5Platform(), "EMenuConfigPlatform.PlayStation"];
            case 6:
                return [Info_1.Info.IsPcPlatform(), "EMenuConfigPlatform.PC_ONLY"];
            case 8:
                return [Info_1.Info.IsWinGDKPlatform(), "EMenuConfigPlatform.WinGDK_ONLY"];
            case 7:
                return [Info_1.Info.IsXboxPlatform(), "EMenuConfigPlatform.XBOX_ONLY"];
            case 0:
                return [!0, "EMenuConfigPlatform.NORMAL"];
            case 99:
                return [!0, "EMenuConfigPlatform.NONE"];
            default:
                return [!1, "DEFAULT"]
        }
    }
    static ZMc(e)
    {
        return 99 !== e.Platform && e.MainType === GameSettingsDefine_1.MAIN_TYPE_OF_KEY_SETTING && 2 !== e.Platform && e.FunctionId !== GameSettingsDefine_1.EFunction.KeyboardLockEnemyMode && e.FunctionId !== GameSettingsDefine_1.EFunction.GamepadLockEnemyMode
    }
    static Hsc(e, t)
    {
        this.$sc.get(GameSettingsDefine_1.EFunction.IMAGEQUALITY)?.CacheValue(e.QualityType, t);
        for (var [i, a] of GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetOtherChangedValue(e))
        {
            var n, r, s;
            i !== GameSettingsDefine_1.EFunction.RayTracing && (i === GameSettingsDefine_1.EFunction.SUPERRESOLUTION ? Info_1.Info.IsWindowsPlatform() && (n = GameSettingsDefine_1.EFunction.SUPERRESOLUTION; r = GameSettingsDefine_1.EFunction.SUPERRESOLUTION; s = a, [n, r, s] = GameSettingsDeviceRender_1.GameSettingsDeviceRender.MapSuperResolutionRecommendValue(n, r, s); this.$sc.get(n)?.CacheValue(1, t); this.$sc.get(r)?.CacheValue(s, t)) : this.$sc.get(i)?.CacheValue(a, t))
        }
    }
    static Wsc(e)
    {
        var t;
        i = GameSettingsDefine_1.function2GameSettings[e].GetCallbackOrGlobalKey;
        i = LocalStorage_1.LocalStorage.GetGlobal(i);
        void 0 !== i && i < 50 && (t = Math.floor(22.22 + .555 * i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Menu", 65, "[ViewSensitivity]转化视角灵敏度", ["functionId", e], ["value", i], ["newValue", t]); this.$sc.get(e)?.CacheValue(t, 3))
    }
    static Qsc(e, t, i)
    {
        e = e.get(t);
        void 0 !== e && this.$sc.get(t)?.CacheValue(e, i)
    }
    static Ksc()
    {
        this.Xsc();
        this.Ysc();
        this.zsc();
        this.Jsc();
        this.MGc();
        this.Pr1();
        this.q5u();
        this.Nfg();
        this.WSC();
        this.TfC();
        this.VYM();
        this.v4S();
        this.ybM();
        this.CacheOverrideForRecommendImageQualityRelated()
    }
    static v4S()
    {
        var e;
        t = this.GetMaxQualityLevelByResourceTier();
        void 0 === t || void 0 === (e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.ImageQuality) ?? GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDefaultDeviceRenderFeature()?.QualityType) || e <= t || (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 5, "[画质预设刷新] 画质超过资源档位上限，夹降", ["cachedQuality", e], ["cap", t]), void 0 === (e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDeviceRenderFeature(t)) ? Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 5, "[画质预设刷新] 档位上限画质对应的渲染Feature不存在", ["cap", t]) : this.Hsc(e, 3))
    }
    static ybM()
    {
        var e, t;
        i = this.GetMaxImageDetailByResourceTier();
        void 0 === i || void 0 === (e = this.$sc.get(GameSettingsDefine_1.EFunction.IMAGEDETAIL)) || void 0 === (t = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.ImageDetail) ?? GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDefaultDeviceRenderFeature()?.ImageDetail) || t <= i || (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 5, "[画面细节] 超过资源档位上限，夹降", ["cached", t], ["cap", i]), e.CacheValue(i, 3))
    }
    static Xsc()
    {
        LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsConvertAllViewSensitivity, !1) || (Info_1.Info.IsPcPlatform() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Menu", 65, " [ViewSensitivity]转化Pc视角灵敏度"); this.Wsc(GameSettingsDefine_1.EFunction.HorizontalViewSensitivity); this.Wsc(GameSettingsDefine_1.EFunction.VerticalViewSensitivity); this.Wsc(GameSettingsDefine_1.EFunction.AimHorizontalViewSensitivity); this.Wsc(GameSettingsDefine_1.EFunction.AimVerticalViewSensitivity)), Info_1.Info.IsMobilePlatform() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Menu", 65, "[ViewSensitivity]转化Mobile视角灵敏度"); this.Wsc(GameSettingsDefine_1.EFunction.MobileHorizontalViewSensitivity); this.Wsc(GameSettingsDefine_1.EFunction.MobileVerticalViewSensitivity); this.Wsc(GameSettingsDefine_1.EFunction.MobileAimHorizontalViewSensitivity); this.Wsc(GameSettingsDefine_1.EFunction.MobileAimVerticalViewSensitivity)), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsConvertAllViewSensitivity, !0))
    }
    static Ysc()
    {
        var e = UE.KismetSystemLibrary.GetCommandLine();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Menu", 65, "根据命令行判断是否为全屏模式", ["commandLine", e]), e.includes("-windowed") && this.$sc.get(GameSettingsDefine_1.EFunction.DISPLAYMODE)?.CacheValue(1, 3)
    }
    static zsc()
    {
        var e;
        Platform_1.Platform.IsCloudGame() && (void 0 === (e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDefaultDeviceRenderFeature()) ? Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 65, "云游戏时不能获得渲染Feature预设值") : this.Hsc(e, 0), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.NGX.DLSS.Enable 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.NGX.DLSS.Quality -1"), CloudGameManagerLauncher_1.CloudGameManagerLauncher.IsPreLaunch) && (0 !== CloudGameManager_1.CloudGameManager.ScreenWidth && ((e = UE.GameUserSettings.GetGameUserSettings()).SetScreenResolution(new UE.IntPoint(CloudGameManager_1.CloudGameManager.ScreenWidth, CloudGameManager_1.CloudGameManager.ScreenHeight)), e.ApplySettings(!0)), Log_1.Log.CheckInfo()) && Log_1.Log.Info("CloudGame", 16, "初始化游戏设置 - 云游戏预启动分辨率设置", ["CloudGameManager.ScreenWidth", CloudGameManager_1.CloudGameManager.ScreenWidth], ["CloudGameManager.ScreenHeight", CloudGameManager_1.CloudGameManager.ScreenHeight])
    }
    static ApplyCloudGameResolution()
    {
        var e;
        CloudGameManagerLauncher_1.CloudGameManagerLauncher.IsPreLaunch && (0 !== CloudGameManager_1.CloudGameManager.ScreenWidth && ((e = UE.GameUserSettings.GetGameUserSettings()).SetScreenResolution(new UE.IntPoint(CloudGameManager_1.CloudGameManager.ScreenWidth, CloudGameManager_1.CloudGameManager.ScreenHeight)), e.ApplySettings(!0)), Log_1.Log.CheckInfo()) && Log_1.Log.Info("CloudGame", 16, "初始化游戏设置 - 云游戏预启动分辨率设置", ["CloudGameManager.ScreenWidth", CloudGameManager_1.CloudGameManager.ScreenWidth], ["CloudGameManager.ScreenHeight", CloudGameManager_1.CloudGameManager.ScreenHeight])
    }
    static Jsc()
    {
        var e = this.ValidApplyConfigMap.get(GameSettingsDefine_1.EFunction.NVIDIADLSSQUALITY);
        t = this.$sc.get(GameSettingsDefine_1.EFunction.NVIDIADLSSQUALITY);
        void 0 === e || void 0 === t || (e = e.OptionsDefault, LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.HasRefreshNvidiaDlssQuality)) || (t.CacheValue(e, 3), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.HasRefreshNvidiaDlssQuality, !0))
    }
    static MGc()
    {
        var e = this.ValidApplyConfigMap.get(GameSettingsDefine_1.EFunction.NVIDIADLSSFG);
        t = this.$sc.get(GameSettingsDefine_1.EFunction.NVIDIADLSSFG);
        void 0 !== e && void 0 !== t && (e = e.OptionsDefault, GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsDlss3HardwareSchedulingDisabled() ? t.CacheValue(e, 3) : 0 === this.GetCurrentValue(GameSettingsDefine_1.EFunction.NVIDIADLSS, !1) && t.CacheValue(0, 3))
    }
    static Zsc()
    {
        var e, t;
        ModelManager_1.ModelManager.RecommendQualityModel.IsNeedApply && (t = this.$sc.get(GameSettingsDefine_1.EFunction.IMAGEQUALITY); e = this.ClampQualityByResourceTier(ModelManager_1.ModelManager.RecommendQualityModel.NeedApplyQuality), t?.CacheValue(e, 1), void 0 !== (t = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDeviceRenderFeature(e)) && (this.Hsc(t, 1); this.UHM(1)); ModelManager_1.ModelManager.RecommendQualityModel.IsNeedApply = !1)
    }
    static CacheOverrideForRecommendImageQualityRelated()
    {
        let e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsUsingQualityPreset);
        var t, i;
        !1 === e ? Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "[画质预设刷新] 本地保存了不使用画质预设") : void 0 === (i = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.ImageQuality)) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameSettings", 96, "[画质预设刷新] 本地未保存画质") : (void 0 === e && (t = GameSettingsManager.CheckIsMatchQualityRecommend(i; e =>
        {
            var t = GameSettingsDefine_1.function2GameSettings[e].GetCallbackOrGlobalKey;
            if ("number" == typeof t) return LocalStorage_1.LocalStorage.GetGlobal(t);
            Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 96, "[画质预设刷新] 画质预设判断逻辑不适用当前配置", ["functionId", e])
        }), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "[画质预设刷新] 本地未保存是否使用画质预设，比较本地画质与推荐画质是否匹配", ["isMatchRecommendQuality", t]); this.SetIsUsingQualityPreset(t); e = t), e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "[画质预设刷新] 应用推荐画质"); t = this.ClampQualityByResourceTier(i), void 0 === (i = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDeviceRenderFeature(t)) ? Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 96, "[画质预设刷新] 推荐画质对应的渲染Feature不存在", ["cachedQuality", t]) : (this.Hsc(i, 3); this.UHM(3))))
    }
    static SetIsUsingQualityPreset(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "[画质预设刷新] 设置是否使用画质预设", ["isUsingQualityPreset", e]), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsUsingQualityPreset, e)
    }
    static o9f()
    {
        return !1
    }
    static Mud()
    {
        var e;
        t = this.$sc.get(GameSettingsDefine_1.EFunction.Vulkan);
        void 0 !== t && void 0 !== (e = this.GetCurrentValue(GameSettingsDefine_1.EFunction.Vulkan, !1)) && t.CacheValue(e, 3)
    }
    static Pr1()
    {
        var e = this.ValidApplyConfigMap.get(GameSettingsDefine_1.EFunction.BRIGHTNESS);
        t = this.$sc.get(GameSettingsDefine_1.EFunction.BRIGHTNESS);
        void 0 === e || void 0 === t || (e = e.OptionsDefault, LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.HasResetBrightness)) || (t.CacheValue(e, 3), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.HasResetBrightness, !0))
    }
    static q5u()
    {
        var e;
        UE.KuroStaticLibrary.IsLowMemoryDevice() && void 0 !== (e = this.$sc.get(GameSettingsDefine_1.EFunction.NPCDENSITY)) && e.CacheValue(0, 3)
    }
    static Nfg()
    {
        var e;
        UE.KuroGISystem.CheckWindowsSupportHDR() || void 0 !== (e = this.$sc.get(GameSettingsDefine_1.EFunction.HDR)) && e.CacheValue(0, 3)
    }
    static WSC()
    {
        var e = this.$sc.get(GameSettingsDefine_1.EFunction.MotorIsDynamicJoystick);
        t = this.$sc.get(GameSettingsDefine_1.EFunction.MotorMobileButtonLayout);
        i = this.$sc.get(GameSettingsDefine_1.EFunction.JoystickMode);
        void 0 !== e && void 0 !== t && void 0 !== i && 1 !== LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.MotorMobileButtonLayout) && void 0 !== (t = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.JoystickMode)) && e.CacheValue(t, 3)
    }
    static TfC()
    {
        var e, t;
        Info_1.Info.IsMobilePlatform() && (e = this.ValidApplyConfigMap.get(GameSettingsDefine_1.EFunction.SHADOWQUALITY); t = this.$sc.get(GameSettingsDefine_1.EFunction.SHADOWQUALITY), void 0 === e || void 0 === t || LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.HasResetMobileShadowQuality) || (e.OptionsValue.includes(2) && e.OptionsValue.includes(3) ? (3 === LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.ShadowQuality) && t.CacheValue(2, 3), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.HasResetMobileShadowQuality, !0)) : Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 96, "移动端阴影质量重置逻辑不适用当前配置")))
    }
    static VYM()
    {
        if (Platform_1.Platform.IsAndroidPlatform() && this.$sc.has(GameSettingsDefine_1.EFunction.Vulkan))
        {
            let e = UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.Kuro.VulkanSettingRefreshRevision");
            t = 0 < UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.Android.DefaultVulkanSetting") ? 1 : 0;
            i = "ini";
            var a;
            n = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetDeviceProfileProfileName();
            r = BaseConfigController_1.BaseConfigController.GetCdnReturnConfigInfo()?.VulkanSettings;
            s = (r && Object.prototype.hasOwnProperty.call(r, n) && (a = (s = e => "number" == typeof e ? e : "string" == typeof e && e === e.trim() && /^[+-]?[0-9]+$/.test(e) ? Number(e) : void 0)((r = r[n])?.DefaultValue); s = s(r?.Revision), (0 === a || 1 === a) && "number" == typeof s && Number.isInteger(s) && 0 < s && s <= 2147483647 ? s > e && (e = s; t = a; i = "server") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameSettings", 65, "Vulkan服务器配置无效，使用INI配置", ["profileName", n], ["defaultValue", r?.DefaultValue], ["revision", r?.Revision])), LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.VulkanRefreshRevision) ?? 0);
            s >= e || (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 65, "Vulkan设置按版本号刷新为默认值", ["source", i], ["profileName", n], ["revision", s], ["targetRevision", e], ["defaultValue", t]); this.ForceSaveValue(GameSettingsDefine_1.EFunction.Vulkan, t), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.VulkanRefreshRevision, e))
        }
    }
    static eac()
    {
        for (var [t, i] of this.$sc)
        {
            var a = GameSettingsDefine_1.function2GameSettings[t].GetCallbackOrGlobalKey;
            if ("number" == typeof a)
            {
                a = LocalStorage_1.LocalStorage.GetGlobal(a);
                t = this.ValidApplyConfigMap.get(t);
                if (void 0 !== a)
                {
                    let e = !0;
                    (e = 2 === t?.SetType ? t.OptionsValue.includes(a) : e) && i.CacheValue(a, 4)
                }
            }
        }
    }
    static RefreshLoginOverrideCache()
    {
        for (var [t, i] of this.$sc)
        {
            var a = GameSettingsDefine_1.function2GameSettings[t].GetCallbackOrGlobalKey;
            if ("number" == typeof a)
            {
                a = LocalStorage_1.LocalStorage.GetGlobal(a);
                t = this.ValidApplyConfigMap.get(t);
                if (void 0 !== a)
                {
                    let e = !0;
                    (e = 2 === t?.SetType ? t.OptionsValue.includes(a) : e) && i.RefreshCacheValue(a, 2)
                }
            }
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "已刷新LoginOverride")
    }
    static OverrideLoginCacheValue(e, t)
    {
        e = this.$sc.get(e);
        e && e.RefreshCacheValue(t, 2)
    }
    static tac()
    {
        var e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.TextLanguage);
        void 0 !== e && this.$sc.get(GameSettingsDefine_1.EFunction.TEXTLANGUAGE)?.CacheValue(e, 5), void 0 !== (e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.VoiceLanguage)) && this.$sc.get(GameSettingsDefine_1.EFunction.VOICELANGUAGE)?.CacheValue(e, 5)
    }
    static iac()
    {
        var e = LauncherGameSettingLib_1.LauncherGameSettingLib.LoadPlayMenuInfo();
        void 0 !== e && (this.Qsc(e, GameSettingsDefine_1.EFunction.MASTERVOLUMEFUNCTION, 6); this.Qsc(e, GameSettingsDefine_1.EFunction.VOICEVOLUMEFUNCTION, 6); this.Qsc(e, GameSettingsDefine_1.EFunction.MUSICVOLUMEFUNCTION, 6); this.Qsc(e, GameSettingsDefine_1.EFunction.SFXVOLUMEFUNCTION, 6); this.Qsc(e, GameSettingsDefine_1.EFunction.AMBVOLUMEFUNCTION, 6); this.Qsc(e, GameSettingsDefine_1.EFunction.UIVOLUMEFUNCTION, 6), void 0 !== (e = this.GetCurrentValue(GameSettingsDefine_1.EFunction.HIGHESTFPS))) && 10 < e && this.$sc.get(GameSettingsDefine_1.EFunction.HIGHESTFPS)?.CacheValue(GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetFrameIndexByList(e), 6)
    }
    static rac()
    {
        var e, t;
        i = new Map;
        a = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.GameQualitySetting);
        a = (void 0 !== a && (i.set(GameSettingsDefine_1.EFunction.IMAGEQUALITY, a.KeyQualityLevel), i.set(GameSettingsDefine_1.EFunction.DISPLAYMODE, a.KeyPcWindowMode), i.set(GameSettingsDefine_1.EFunction.BRIGHTNESS, a.KeyBrightness), i.set(GameSettingsDefine_1.EFunction.FSR, a.KeyFsrEnable), i.set(GameSettingsDefine_1.EFunction.XESS, a.KeyXessEnable ?? 1), i.set(GameSettingsDefine_1.EFunction.XESS_QUALITY, a.KeyXessQuality ?? 2), i.set(GameSettingsDefine_1.EFunction.METALFX, a.KeyMetalFxEnable), i.set(GameSettingsDefine_1.EFunction.IRX, a.KeyIrxEnable ?? 1), i.set(GameSettingsDefine_1.EFunction.HorizontalViewSensitivity, a.HorizontalViewSensitivity), i.set(GameSettingsDefine_1.EFunction.VerticalViewSensitivity, a.VerticalViewSensitivity), i.set(GameSettingsDefine_1.EFunction.AimHorizontalViewSensitivity, a.AimHorizontalViewSensitivity), i.set(GameSettingsDefine_1.EFunction.AimVerticalViewSensitivity, a.AimVerticalViewSensitivity), i.set(GameSettingsDefine_1.EFunction.MobileHorizontalViewSensitivity, a.MobileHorizontalViewSensitivity), i.set(GameSettingsDefine_1.EFunction.MobileVerticalViewSensitivity, a.MobileVerticalViewSensitivity), i.set(GameSettingsDefine_1.EFunction.MobileAimHorizontalViewSensitivity, a.MobileAimHorizontalViewSensitivity), i.set(GameSettingsDefine_1.EFunction.MobileAimVerticalViewSensitivity, a.MobileAimVerticalViewSensitivity), i.set(GameSettingsDefine_1.EFunction.CommonSpringArmLength, a.CommonSpringArmLength), i.set(GameSettingsDefine_1.EFunction.FightSpringArmLength, a.FightSpringArmLength), i.set(GameSettingsDefine_1.EFunction.ResetFocusEnable, a.IsResetFocusEnable), i.set(GameSettingsDefine_1.EFunction.IsSidestepCameraEnable, a.IsSidestepCameraEnable), i.set(GameSettingsDefine_1.EFunction.IsSoftLockCameraEnable, a.IsSoftLockCameraEnable), i.set(GameSettingsDefine_1.EFunction.JoystickShakeStrength, a.JoystickShakeStrength), i.set(GameSettingsDefine_1.EFunction.JoystickShakeType, a.JoystickShakeType), i.set(GameSettingsDefine_1.EFunction.JoystickMode, a.JoystickMode), i.set(GameSettingsDefine_1.EFunction.SkillButtonMode, a.IsAutoSwitchSkillButtonMode), i.set(GameSettingsDefine_1.EFunction.AimAssist, a.AimAssistEnable), i.set(GameSettingsDefine_1.EFunction.HorizontalViewRevert, a.HorizontalViewRevert), i.set(GameSettingsDefine_1.EFunction.VerticalViewRevert, a.VerticalViewRevert), i.set(GameSettingsDefine_1.EFunction.WalkOrRunRate, a.WalkOrRunRate), i.set(GameSettingsDefine_1.EFunction.CameraShakeStrength, LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.CameraShakeStrength))), LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.MenuData));
        void 0 !== a && (i.set(GameSettingsDefine_1.EFunction.CameraShakeStrength, a.get(GameSettingsDefine_1.EFunction.CameraShakeStrength)), i.set(GameSettingsDefine_1.EFunction.MASTERVOLUMEFUNCTION, a.get(GameSettingsDefine_1.EFunction.MASTERVOLUMEFUNCTION)), i.set(GameSettingsDefine_1.EFunction.VOICEVOLUMEFUNCTION, a.get(GameSettingsDefine_1.EFunction.VOICEVOLUMEFUNCTION)), i.set(GameSettingsDefine_1.EFunction.MUSICVOLUMEFUNCTION, a.get(GameSettingsDefine_1.EFunction.MUSICVOLUMEFUNCTION)), i.set(GameSettingsDefine_1.EFunction.SFXVOLUMEFUNCTION, a.get(GameSettingsDefine_1.EFunction.SFXVOLUMEFUNCTION)), i.set(GameSettingsDefine_1.EFunction.AMBVOLUMEFUNCTION, a.get(GameSettingsDefine_1.EFunction.AMBVOLUMEFUNCTION)), i.set(GameSettingsDefine_1.EFunction.UIVOLUMEFUNCTION, a.get(GameSettingsDefine_1.EFunction.UIVOLUMEFUNCTION)), i.set(GameSettingsDefine_1.EFunction.RESOLUTION, a.get(GameSettingsDefine_1.EFunction.RESOLUTION)), i.set(GameSettingsDefine_1.EFunction.TEXTLANGUAGE, a.get(GameSettingsDefine_1.EFunction.TEXTLANGUAGE)), i.set(GameSettingsDefine_1.EFunction.VOICELANGUAGE, a.get(GameSettingsDefine_1.EFunction.VOICELANGUAGE)), i.set(GameSettingsDefine_1.EFunction.ADVICESETTING, a.get(GameSettingsDefine_1.EFunction.ADVICESETTING)), i.set(GameSettingsDefine_1.EFunction.GENDERSETTING, a.get(GameSettingsDefine_1.EFunction.GENDERSETTING)));
        for ([e, t] of i) void 0 !== t && this.$sc.get(e)?.CacheValue(t, 7)
    }
    static oac()
    {
        var e = LauncherGameSettingLib_1.LauncherGameSettingLib.LoadPlayMenuInfo();
        void 0 !== e && (this.Qsc(e, GameSettingsDefine_1.EFunction.CameraShakeStrength, 8); this.Qsc(e, GameSettingsDefine_1.EFunction.MASTERVOLUMEFUNCTION, 8); this.Qsc(e, GameSettingsDefine_1.EFunction.VOICEVOLUMEFUNCTION, 8); this.Qsc(e, GameSettingsDefine_1.EFunction.MUSICVOLUMEFUNCTION, 8); this.Qsc(e, GameSettingsDefine_1.EFunction.SFXVOLUMEFUNCTION, 8); this.Qsc(e, GameSettingsDefine_1.EFunction.AMBVOLUMEFUNCTION, 8); this.Qsc(e, GameSettingsDefine_1.EFunction.UIVOLUMEFUNCTION, 8); this.Qsc(e, GameSettingsDefine_1.EFunction.RESOLUTION, 8); this.Qsc(e, GameSettingsDefine_1.EFunction.TEXTLANGUAGE, 8); this.Qsc(e, GameSettingsDefine_1.EFunction.VOICELANGUAGE, 8); this.Qsc(e, GameSettingsDefine_1.EFunction.ADVICESETTING, 8); this.Qsc(e, GameSettingsDefine_1.EFunction.GENDERSETTING, 8))
    }
    static nac()
    {
        var e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDefaultDeviceRenderFeature();
        void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 65, "当前机型没有设置默认画质", ["当前机型", GameSettingsDeviceRender_1.GameSettingsDeviceRender.DeviceType]) : this.Hsc(e, 10)
    }
    static LJd()
    {
        void 0 !== GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDefaultDeviceRenderFeature() && this.$sc.get(GameSettingsDefine_1.EFunction.RayTracing)?.CacheValue(0, 9)
    }
    static sac()
    {
        this.$sc.get(GameSettingsDefine_1.EFunction.KeyboardLockEnemyMode)?.CacheValue(1, 11);
        this.$sc.get(GameSettingsDefine_1.EFunction.GamepadLockEnemyMode)?.CacheValue(1, 11);
        this.$sc.get(GameSettingsDefine_1.EFunction.VegetationDither)?.CacheValue(GameSettingsDeviceRender_1.GameSettingsDeviceRender.ShouldOverrideVegetationDitherDefaultValue() ? 0 : this.ValidApplyConfigMap.get(GameSettingsDefine_1.EFunction.VegetationDither)?.OptionsDefault ?? 0, 11)
    }
    static aac()
    {
        var e = UE.GameUserSettings.GetGameUserSettings();
        t = void 0 === e ? GameSettingsDefine_1.WINDOWS_RESOLUTION_INDEX : GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetResolutionIndexByList(e.GetScreenResolution());
        t = (this.$sc.get(GameSettingsDefine_1.EFunction.RESOLUTION)?.CacheValue(t, 13), e?.GetFullscreenMode());
        if (void 0 !== t) switch (t)
        {
            case 0:
            case 1:
                this.$sc.get(GameSettingsDefine_1.EFunction.DISPLAYMODE)?.CacheValue(0, 13);
                break;
            case 2:
                this.$sc.get(GameSettingsDefine_1.EFunction.DISPLAYMODE)?.CacheValue(1, 13)
        }
        LanguageSystem_1.LanguageSystem.FirstTimeSetLanguage(GlobalData_1.GlobalData.World);
        e = this.hac(LanguageSystem_1.LanguageSystem.PackageLanguage);
        t = this.lac(e);
        this.$sc.get(GameSettingsDefine_1.EFunction.TEXTLANGUAGE)?.CacheValue(e, 13);
        this.$sc.get(GameSettingsDefine_1.EFunction.VOICELANGUAGE)?.CacheValue(t, 13);
        e = UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.Android.VulkanSetting");
        this.$sc.get(GameSettingsDefine_1.EFunction.Vulkan)?.CacheValue(0 < (0 <= e ? e : UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.Android.DefaultVulkanSetting")) ? 1 : 0, 13)
    }
    static _ac()
    {
        for (var [t, i] of this.ValidApplyConfigMap)
        {
            let e = void 0;
            switch (i.SetType)
            {
                case 1:
                    e = i.SliderDefault;
                    break;
                case 2:
                case 4:
                case 5:
                    e = i.OptionsDefault
            }
            void 0 !== e && this.$sc.get(t)?.CacheValue(e, 12)
        }
    }
    static hac(e)
    {
        var t = LanguageSystem_1.LanguageSystem.GetLanguageDefineByCode(e);
        return t ? t.LanguageType : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Menu", 10, "LanguageSystem 未定义此语种", ["非法值", e]); this.hac(CommonDefine_1.ENGLISH_ISO639_1))
    }
    static lac(e)
    {
        return LanguageSystem_1.LanguageSystem.GetSpeechTypeByLanguageType(e)
    }
    static IsValid(e; t = !0)
    {
        return !(!t && void 0 === this.Fsc) && this.ValidApplyConfigMap.has(e)
    }
    static Initialize()
    {
        this.$sc.clear();
        for (var [e, t] of this.ValidApplyConfigMap) this.ZMc(t) || this.$sc.set(e, new GameSettingsInitValueSource_1.GameSettingsInitValueSource(e));
        this.Ksc();
        this.eac();
        this.tac();
        this.iac();
        this.rac();
        this.oac();
        this.LJd();
        this.nac();
        this.sac();
        this.aac();
        this._ac();
        this.IsValid(GameSettingsDefine_1.EFunction.DISPLAYMODE) && this.IsValid(GameSettingsDefine_1.EFunction.RESOLUTION) && (void 0 !== (i = this.GetInitValue(GameSettingsDefine_1.EFunction.DISPLAYMODE, !1)) && this.uac(GameSettingsDefine_1.EFunction.DISPLAYMODE, i, 2), void 0 !== (a = this.GetInitValue(GameSettingsDefine_1.EFunction.RESOLUTION))) && 1 === i && this.uac(GameSettingsDefine_1.EFunction.RESOLUTION, a, 2);
        var i = this.GetInitValue(GameSettingsDefine_1.EFunction.TEXTLANGUAGE);
        a = (this.IsValid(GameSettingsDefine_1.EFunction.TEXTLANGUAGE) && void 0 !== i && this.uac(GameSettingsDefine_1.EFunction.TEXTLANGUAGE, i, 2); this.GetInitValue(GameSettingsDefine_1.EFunction.VOICELANGUAGE));
        this.IsValid(GameSettingsDefine_1.EFunction.VOICELANGUAGE) && void 0 !== a && this.uac(GameSettingsDefine_1.EFunction.VOICELANGUAGE, a, 2);
        this.IsValid(GameSettingsDefine_1.EFunction.Vulkan) && !LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.VulkanChangeFlag) && this.o9f() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 65, "通过灰度测试的设备，强制开启Vulkan"); this.ForceSaveValue(GameSettingsDefine_1.EFunction.Vulkan, 1); this._X1(GameSettingsDefine_1.EFunction.Vulkan, 1, 2)), Info_1.Info.IsPcPlatform() && !GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsShowRayTracingSetting() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 65, "不满足光追条件，强制关闭光追"); this.ForceSaveValue(GameSettingsDefine_1.EFunction.RayTracing, 0); this.ForceSaveValue(GameSettingsDefine_1.EFunction.RayTracedReflection, 0); this.ForceSaveValue(GameSettingsDefine_1.EFunction.RayTracedGI, 0); this.ForceSaveValue(GameSettingsDefine_1.EFunction.RayTracedShadow, 0); this._X1(GameSettingsDefine_1.EFunction.RayTracing, 0, 2); this._X1(GameSettingsDefine_1.EFunction.RayTracedReflection, 0, 2); this._X1(GameSettingsDefine_1.EFunction.RayTracedGI, 0, 2); this._X1(GameSettingsDefine_1.EFunction.RayTracedShadow, 0, 2))
    }
    static HandleInitDataOnOpenLoading()
    {
        this.Zsc();
        this.Mud();
        for (var [e] of this.$sc)
        {
            var t = this.GetInitValue(e);
            void 0 !== t && this.dac(e, t)
        }
        for (var [i] of this.$sc)
        {
            var a = this.GetInitValue(i);
            void 0 !== a && this.HandleValueChange(i, a, 3)
        }
    }
    static Clear()
    {
        this.Fsc = void 0
    }
    static GetCurrentValue(e; t = !0; i = !0)
    {
        if (this.IsValid(e, i))
        {
            var i = GameSettingsDefine_1.function2GameSettings[e];
            if (void 0 !== i) return "function" == typeof (i = i.GetCallbackOrGlobalKey) ? i() : void 0 !== (i = LocalStorage_1.LocalStorage.GetGlobal(i)) ? i : void(t && Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 65, "【GetCurrent】当前选项未被保存在LocalStorage中", ["functionId", e]));
            Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 65, "【GetCurrent】当前选项未能获取IGameSettings句柄", ["functionId", e])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameSettings", 65, "在【GetCurrent】一个不符合条件的值", ["functionId", e])
    }
    static GetCurrentValueSafely(e; t = 0; i = !0)
    {
        i = this.GetCurrentValue(e, !1, i);
        return void 0 !== i ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 65, "【GetCurrentValueSafely】使用【Current】", ["functionId", e], ["value", i]), i) : void 0 !== (i = this.GetInitValue(e, !1)) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 65, "【GetCurrentValueSafely】使用【Init】", ["functionId", e], ["value", i]), i) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameSettings", 65, "【GetCurrentValueSafely】当前选项不能正确获取数据来源, 使用【缺省值】", ["functionId", e], ["defaultValue", t]), t)
    }
    static GetInitValue(e; t = !0)
    {
        var i = this.$sc.get(e);
        if (void 0 !== i) return i.ValidInitValue;
        t && Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 65, "【GetInitValue】当前选项不能正确获取数据来源", ["functionId", e])
    }
    static uac(e, t, i)
    {
        var a;
        return this.IsValid(e) ? void 0 === (a = GameSettingsDefine_1.function2GameSettings[e].ApplyCallback) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 65, "[ApplyValue]该设置项不必应用", ["functionId", e]), !0) : a(t, i) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameSettings", 65, "在【应用】一个不符合条件的值", ["functionId", e]), !1)
    }
    static _X1(e, t, i)
    {
        var a = GameSettingsDefine_1.function2GameSettings[e].ApplyCallback;
        return void 0 === a ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 65, "[ForceApplyValue]该设置项不必应用", ["functionId", e]), !0) : a(t, i)
    }
    static dac(e, t)
    {
        var i;
        return this.IsValid(e) ? "function" == typeof (i = GameSettingsDefine_1.function2GameSettings[e].GetCallbackOrGlobalKey) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameSettings", 65, "getter不必【Save】LocalStorage", ["functionId", e]), !1) : (LocalStorage_1.LocalStorage.SetGlobal(i, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 65, "设置项【Save】成功", ["functionId", e], ["value", t]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameSettings", 65, "在【Save】一个不符合条件的值", ["functionId", e]), !1)
    }
    static ForceSaveValue(e, t)
    {
        var i = GameSettingsDefine_1.function2GameSettings[e].GetCallbackOrGlobalKey;
        return "function" == typeof i ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameSettings", 65, "getter不必【Force Save】LocalStorage", ["functionId", e]), !1) : (LocalStorage_1.LocalStorage.SetGlobal(i, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 65, "设置项【Force Save】成功", ["functionId", e], ["value", t]), !0)
    }
    static ucS(e)
    {
        let t = GameSettingsDefine_1.EFunction.TEXTLANGUAGE;
        if (e === GameSettingsDefine_1.EFunction.TEXTLANGUAGE) t = GameSettingsDefine_1.EFunction.VOICELANGUAGE;
        else if (e !== GameSettingsDefine_1.EFunction.VOICELANGUAGE) return;
        var i;
        this.IsValid(t) && void 0 === this.GetCurrentValue(t, !1) && (void 0 === (i = this.GetInitValue(t, !1)) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameSettings", 96, "登录界面态：配对语言项无法取得初始值", ["pairedFunctionId", t]) : (this.dac(t, i), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "登录界面态：补齐配对语言项落盘", ["functionId", e], ["pairedFunctionId", t], ["pairedValue", i])))
    }
    static HandleValueChange(e, t, i)
    {
        var a = 1 === i && !this.IsGameSettingsAppliedOnOpenLoading;
        n = (a && (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "【HandleValueChange】登录界面态：覆盖 InitValueSourceCache", ["functionId", e], ["value", t]); this.OverrideLoginCacheValue(e, t)); this.uac(e, t, i));
        n ? (this.dac(e, t), a && this.ucS(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshMenuSetting, e), GameSettingsDefine_1.function2GameSettings[e].HandleDoneCallback?.(t, i), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 65, "设置项【Handle】成功", ["functionId", e], ["value", t], ["reason", i])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameSettings", 65, "【HandleValueChange】设置项应用失败", ["functionId", e])
    }
    static ReApply(e; t = 0, i)
    {
        var a = this.GetCurrentValueSafely(e);
        return this.uac(e, a, t)
    }
    static DumpValue(e)
    {
        return GameSettingsDefine_1.function2GameSettings[e].DumpCallback()
    }
    static GetAudioCodeById(e)
    {
        var t = LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(e);
        return t ? t.AudioCode : (Log_1.Log.CheckError() && Log_1.Log.Error("Menu", 31, "LanguageSystem 未定义此语种", ["非法值", e]), CommonDefine_1.ENGLISH_ISO639_1)
    }
    static GetLanguageCodeById(e)
    {
        var t = LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(e);
        return t ? t.LanguageCode : (Log_1.Log.CheckError() && Log_1.Log.Error("Menu", 10, "LanguageSystem 未定义此语种", ["非法值", e]), CommonDefine_1.ENGLISH_ISO639_1)
    }
    static CheckIsMatchQualityRecommend(e, t)
    {
        var i, a;
        n = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDeviceRenderFeature(e);
        if (void 0 === n) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameSettings", 96, "[画质预设刷新] 当前机型未配置该画质等级，按未匹配预设处理", ["quality", e], ["deviceType", GameSettingsDeviceRender_1.GameSettingsDeviceRender.DeviceType]), !1;
        for ([i, a] of GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetOtherChangedValue(n))
            if ((i !== GameSettingsDefine_1.EFunction.MOBILERESOLUTION || Info_1.Info.IsMobilePlatform()) && (i !== GameSettingsDefine_1.EFunction.PCVSYNC || Info_1.Info.IsPcOrGamepadPlatform()) && !(i === GameSettingsDefine_1.EFunction.VOLUMEFOG && Info_1.Info.IsMacPlatform() || i === GameSettingsDefine_1.EFunction.NPCDENSITY && UE.KuroStaticLibrary.IsLowMemoryDevice() || i === GameSettingsDefine_1.EFunction.RayTracing || i === GameSettingsDefine_1.EFunction.AnisoLevel))
                if (i === GameSettingsDefine_1.EFunction.SUPERRESOLUTION)
                {
                    if (Info_1.Info.IsWindowsPlatform())
                    {
                        var r = GameSettingsDefine_1.EFunction.SUPERRESOLUTION;
                        s = GameSettingsDefine_1.EFunction.SUPERRESOLUTION;
                        o = a;
                        g = ([r, s, o] = GameSettingsDeviceRender_1.GameSettingsDeviceRender.MapSuperResolutionRecommendValue(r, s, o), t(r) ?? 0);
                        if (0 === g) return Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "画质相关项被手动修改过：未开启超级分辨率", ["superResolutionId", r]), !1;
                        g = t(s) ?? 0;
                        if (o !== g) return Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "画质相关项被手动修改过：超级分辨率质量档位", ["superResolutionId", r], ["qualityId", s], ["target value", o], ["current value", g]), !1
                    }
                }
        else
        {
            r = t(i);
            if (void 0 !== r && a !== r) return Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "画质相关项被手动修改过", ["functionId", i], ["target value", a]), !1
        }
        return !0
    }
    static HasImageQualityOrSubSettingLoginOverride()
    {
        if (this.$sc.get(GameSettingsDefine_1.EFunction.IMAGEQUALITY)?.HasCachedSource(2)) return !0;
        var e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetRecommendQualityLv();
        if (void 0 !== e)
        {
            e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDeviceRenderFeature(e);
            if (void 0 !== e)
            {
                e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetOtherChangedValue(e);
                if (void 0 !== e)
                    for (var [t] of e)
                        if (this.$sc.get(t)?.HasCachedSource(2)) return !0
            }
        }
        return !1
    }
}(exports.GameSettingsManager = GameSettingsManager).$sc = new Map;
GameSettingsManager.IsGameSettingsAppliedOnOpenLoading = !1;
GameSettingsManager.Fsc = void 0;
GameSettingsManager.GWM = void 0;
//# sourceMappingURL=GameSettingsManager.js.map
