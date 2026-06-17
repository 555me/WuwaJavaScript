"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameSettingsDeviceRender = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../Core/Common/Info"),
    Log_1 = require("../../Core/Common/Log"),
    MultiTextLang_1 = require("../../Core/Define/ConfigQuery/MultiTextLang"),
    PerformanceLimitByViewName_1 = require("../../Core/Define/ConfigQuery/PerformanceLimitByViewName"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    Platform_1 = require("../../Launcher/Platform/Platform"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    GlobalData_1 = require("../GlobalData"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    PerfSightController_1 = require("../PerfSight/PerfSightController"),
    GameSettingsDefine_1 = require("./GameSettingsDefine"),
    GameSettingsDeviceRenderDefine_1 = require("./GameSettingsDeviceRenderDefine"),
    GameSettingsManager_1 = require("./GameSettingsManager"),
    GameSettingsUtils_1 = require("./GameSettingsUtils");
class GameSettingsDeviceRender {
    static get ksc() {
        if (void 0 === this.qsc) {
            var e = ConfigManager_1.ConfigManager.GameSettingsConfig.GetDeviceRenderFeatureConfigListByDeviceId(this
                .DeviceType);
            if (void 0 === e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 64,
                "当前机型未定义RenderFeature", ["deviceType", this.DeviceType]));
            this.qsc = new Map;
            for (const t of e) this.qsc.set(t.QualityType, t)
        }
        return this.qsc
    }
    static get oml() {
        if (void 0 === this.Osc) {
            var e = ConfigManager_1.ConfigManager.GameSettingsConfig.GetDeviceRenderFeatureConfigListByDeviceId(this
                .DeviceType);
            if (void 0 === e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 64,
                "当前机型未定义RenderFeature", ["deviceType", this.DeviceType]));
            for (const t of e)
                if (1 === t.DefaultQuality) {
                    this.Osc = t.QualityType;
                    break
                }
        }
        return this.Osc
    }
    static get GameQualitySettingLevel() {
        return GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction
            .IMAGEQUALITY, 2)
    }
    static get eMe() {
        return GameSettingsDeviceRender.IsRedMagicLow() ? GameSettingsDeviceRenderDefine_1
            .frameRateListAndroidForRedMagicLow : GameSettingsDeviceRender.IsRedMagicHigh() ?
            GameSettingsDeviceRenderDefine_1.frameRateListAndroidForRedMagicHigh : GameSettingsDeviceRenderDefine_1
            .frameRateListAndroid
    }
    static get PhysicalGBRam() {
        return this.ANa
    }
    static wwm(e, t) {
        return void 0 === this.Lwm && (this.Lwm = UE.KuroRenderingRuntimeBPPluginBPLibrary
            .GetDeviceProfileProfileName()), t ? e === this.Lwm : this.Lwm.includes(e)
    }
    static IsTargetBaseProfile(e, t) {
        return t ? e === this.UNa : this.UNa.includes(e)
    }
    static InitializeBaseInfo() {
        this.ANa = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetPhysicalGBRam(), this.DeviceVideoGbRam = 0 < UE
            .KuroStaticLibrary.GetVideoMemoryGB() ? UE.KuroStaticLibrary.GetVideoMemoryGB() + 1 : 0, this.DNa = UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetRHIVendorName(), this.RNa = UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetRHIDeviceName(), this.UNa = UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetDeviceProfileBaseProfileName(), this.DeviceScore = UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetDeviceProfileDeviceScore(), this.xNa = UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetRHIName(), this.PNa = UE.KuroRenderingRuntimeBPPluginBPLibrary
            .GetDeviceHardwareLevel(), this.DriverDate = UE.KuroRenderingRuntimeBPPluginBPLibrary
        .GetRHIDriverDate(), this.DriverVersion = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRHIDriverVersion(),
            this.AdapterDriverVersion = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetAdapterUserDriverVersion(), this
            .WindowsVersion = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWindowsVersion(), this.IsSSDDevice = UE
            .KuroRenderingRuntimeBPPluginBPLibrary.IsSSDDevice(), this.IsAdreno = this.wwm("Adreno", !1), this
            .IsXuanJie = this.wwm("Xiaomi_O1", !0), this.HU1 = UE.KuroRenderingRuntimeBPPluginBPLibrary
            .GetMobileDeviceModel(), this.Qud = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetMobileDeviceMake(), this
            .CPUFrequency = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetCPUFrequency(), this.CPUCores = UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetCPUCores(), this.CPUCoresIncludingHyperthreads = UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetCPUCoresIncludingHyperthreads(), this.CPUBrand = UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetCPUBrand(), this.IsSupportedAFME = UE.KismetRenderingLibrary
            .IsSupportedAFME(), this.LowMemoryDeviceMark = UE.KismetSystemLibrary.GetConsoleVariableIntValue(
                "memory.LowMemoryDeviceMark"), UE.KuroFFXFSR3BlueprintLibrary.IsSupported() && (UE
                .KuroFFXFSR3BlueprintLibrary.DumpAMDGPUInfos(), UE.KuroFFXFSR3BlueprintLibrary.SupportFI()) && (
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnStartLoadingState, GameSettingsDeviceRender
                    .TempDisableFFXFIWhenLoading), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnFinishLoadingState, GameSettingsDeviceRender.RecoverFFXFITempStateWhenLoading), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart, GameSettingsDeviceRender
                    .TempDisableFFXFIWhenSeqC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .PlotNetworkEnd, GameSettingsDeviceRender.RecoverFFXFITempStateFromSeqC)), Info_1.Info
            .IsMobilePlatform() && !this.IsVulkanRHI() && this.Qud.includes("Xiaomi") && (this.Kud = !0), Platform_1
            .Platform.IsMobilePlatform() ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData
                .World, "r.Mobile.UseClusteredDeferredShading -1") : UE.KismetSystemLibrary.ExecuteConsoleCommand(
                GlobalData_1.GlobalData.World, "r.Mobile.UseClusteredDeferredShading 2"), Platform_1.Platform
            .IsIOSPlatform() ? (this.DeviceType = 32, this.DeviceScore < 150 ? this.DeviceType = 31 : 250 < this
                .DeviceScore && this.DeviceScore < 360 ? this.DeviceType = 33 : 360 <= this.DeviceScore ? this
                .DeviceType = 34 : 650 <= this.DeviceScore && (this.DeviceType = 35), UE.KuroStaticLibrary
                .IsLowMemoryDevice() && (this.DeviceType = 31)) : Platform_1.Platform.IsAndroidPlatform() || 0 ===
            UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldFeatureLevel(GlobalData_1.GlobalData.World) ? (
                "Android_Lowest" === this.UNa ? this.DeviceType = 21 : "Android_Low" === this.UNa ? this
                .DeviceType = 22 : "Android_Mid" === this.UNa ? this.DeviceType = 23 : "Android_High" === this.UNa ?
                this.DeviceType = 24 : "Android_VeryHigh" === this.UNa ? this.DeviceType = 25 : this.DeviceType =
                22, this.IsHuaweiNewPhone() || this.IsMaliNewSocOrXclipseOrPowerVR() || this.wwm("Adreno840", !1) ||
                UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.HZBOcclusion 2")) :
            Platform_1.Platform.IsPs5Platform() ? this.DeviceType = 41 : Platform_1.Platform.IsMacPlatform() ?
            "Mac_Low" === this.UNa ? this.DeviceType = 11 : "Mac_Mid" === this.UNa || "Mac_High" === this.UNa ? this
            .DeviceType = 12 : "Mac_VeryHigh" === this.UNa ? (this.DeviceType = 13, this.DeviceScore = 550) : this
            .DeviceType = 13 : Platform_1.Platform.IsCloudGame() ? this.DeviceType = 51 : "Windows_Lowest" === this
            .UNa ? this.DeviceType = 11 : "Windows_Low" === this.UNa ? this.DeviceType = 12 : "Windows_Mid" === this
            .UNa ? this.DeviceType = 13 : "Windows_High" === this.UNa ? this.DeviceType = 14 :
            "Windows_VeryHigh" === this.UNa ? this.DeviceType = 15 : "Windows_Highest" === this.UNa ? this
            .DeviceType = 16 : "Windows" === this.UNa ? this.DeviceType = 14 : this.DeviceType = 13, this.iml(),
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 64, "初始化当前设备基本信息", ["VendorName", this.DNa], [
                    "CPUBrand", this.CPUBrand
                ], ["DeviceName", this.RNa], ["BaseProfileName", this.UNa], ["DriverDate", this.DriverDate], [
                    "DriverVersion", this.DriverVersion
                ], ["AdapterDriverVersion", this.AdapterDriverVersion], ["PhysicalGBRam", this.ANa], ["VideoGbRam",
                    this.DeviceVideoGbRam
                ], ["DeviceScore", this.DeviceScore], ["RHIName", this.xNa], ["WindowsVersion", this
                .WindowsVersion], ["IsSSDDevice", this.IsSSDDevice], ["HardwareLevel", this.PNa], ["DeviceType",
                    this.DeviceType
                ], ["QualityRange", this.rml], ["platform", Platform_1.Platform.Type], ["MobileDeviceModel", this
                    .HU1
                ], ["LowMemoryDeviceMark", this.LowMemoryDeviceMark])
    }
    static Initialize() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AfterGameQualitySettingsManagerInitialize)
    }
    static Clear() {
        this.CancelAllPerformanceLimit()
    }
    static IsDriverNeedUpdate() {
        var e = /(\d{1,2})-(\d{1,2})-(\d{4})/.exec(this.DriverDate);
        return 4 === e?.length && Number(e[3]) < 2023 || !UE.KuroRenderingRuntimeBPPluginBPLibrary.GetDriverValid()
    }
    static IsDriverNeedUpdateForRayTracing() {
        var e = /(\d{1,2})-(\d{1,2})-(\d{4})/.exec(this.DriverDate);
        return 4 === e?.length && Number(e[3]) < 2024 || 4 === e?.length && 2024 === Number(e[3]) && Number(e[1]) <
            6 || 4 === e?.length && 2024 === Number(e[3]) && 6 === Number(e[1]) && Number(e[2]) < 4
    }
    static IsDriverNeedUpdateForRayTracingAMD9000() {
        var e = /(\d{1,2})-(\d{1,2})-(\d{4})/.exec(this.DriverDate);
        return 4 === e?.length && Number(e[3]) < 2025 || 4 === e?.length && 2025 === Number(e[3]) && Number(e[1]) <
            10 || 4 === e?.length && 2025 === Number(e[3]) && 10 === Number(e[1]) && Number(e[2]) < 25
    }
    static IsDxr1_1NotSupported() {
        return 1 === UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRayTracingSupportedType()
    }
    static iml() {
        switch (this.DeviceType) {
            case 11:
            case 12:
                break;
            case 16:
                GameSettingsManager_1.GameSettingsManager.IsPcHighestDevice() ? this.rml = 5 : this.rml = 4;
                break;
            case 15:
            case 25:
            case 35:
                this.rml = 4;
                break;
            case 14:
                this.rml = 1;
                break;
            case 21:
            case 22:
            case 31:
            case 32:
                break;
            case 13:
            case 23:
            case 24:
            case 33:
            case 34:
            case 61:
                this.rml = 1;
                break;
            case 71:
                break;
            case 41:
                this.rml = 2;
                break;
            case 51:
                this.rml = 3;
                break;
            default:
                this.rml = 0
        }
    }
    static GetDeviceRenderFeature(e) {
        return this.ksc?.get(e)
    }
    static GetCurrentDeviceRenderFeature() {
        return this.ksc?.get(this.GameQualitySettingLevel)
    }
    static GetDefaultDeviceRenderFeature() {
        var e = this.ksc;
        if (void 0 !== e)
            for (var [, t] of e)
                if (1 === t.DefaultQuality) return t
    }
    static MapSuperResolutionRecommendValue(e, t, i) {
        let s = e,
            a = t,
            r = i;
        return this.IsDlssGpuDevice() ? (s = GameSettingsDefine_1.EFunction.NVIDIADLSS, a = GameSettingsDefine_1
                .EFunction.NVIDIADLSSQUALITY, r = 99) : this.IsXess2Supported() ? (s = GameSettingsDefine_1
                .EFunction.XESS2, a = GameSettingsDefine_1.EFunction.XESS2_QUALITY) : this.IsFsr3Supported() && !
            this.IsFsr3FallbackToFsr() ? (s = GameSettingsDefine_1.EFunction.FSR3, a = GameSettingsDefine_1
                .EFunction.FSR3_QUALITY) : (s = GameSettingsDefine_1.EFunction.FSR, a = GameSettingsDefine_1
                .EFunction.FSR, r = 1), [s, a, r]
    }
    static GetOtherChangedValue(e) {
        return this.Gsc.clear(), this.Gsc.set(GameSettingsDefine_1.EFunction.HIGHESTFPS, this.GetFrameIndexByList(e
                .FPS)), this.Gsc.set(GameSettingsDefine_1.EFunction.SHADOWQUALITY, e.ShadowQuality), this.Gsc.set(
                GameSettingsDefine_1.EFunction.NIAGARAQUALITY, e.FxQuality), this.Gsc.set(GameSettingsDefine_1
                .EFunction.IMAGEDETAIL, e.ImageDetail), this.Gsc.set(GameSettingsDefine_1.EFunction.ANTIALISING, e
                .AntiAliasing), this.Gsc.set(GameSettingsDefine_1.EFunction.SCENEAO, e.AO), this.Gsc.set(
                GameSettingsDefine_1.EFunction.VOLUMEFOG, e.VolumeFog), this.Gsc.set(GameSettingsDefine_1.EFunction
                .VOLUMELIGHT, e.VolumeLight), this.Gsc.set(GameSettingsDefine_1.EFunction.MOTIONBLUR, e.MotionBlur),
            this.Gsc.set(GameSettingsDefine_1.EFunction.PCVSYNC, e.VSync), this.Gsc.set(GameSettingsDefine_1
                .EFunction.MOBILERESOLUTION, e.ScreenPercentage), this.Gsc.set(GameSettingsDefine_1.EFunction
                .NPCDENSITY, e.NpcDensity), this.Gsc.set(GameSettingsDefine_1.EFunction.VegetationDensity, e
                .VegetationDensity), this.Gsc.set(GameSettingsDefine_1.EFunction.BLOOM, e.Bloom), this.Gsc.set(
                GameSettingsDefine_1.EFunction.SUPERRESOLUTION, e.SuperResolution), this.Gsc.set(
                GameSettingsDefine_1.EFunction.RayTracing, e.Raytracing), this.Gsc.set(GameSettingsDefine_1
                .EFunction.LOADINGRANGESCALELEVEL, 0), this.Gsc
    }
    static IsIosAndAndroidHighDevice() {
        return 23 === this.DeviceType || 24 === this.DeviceType || 25 === this.DeviceType || 33 === this
            .DeviceType || 34 === this.DeviceType || 35 === this.DeviceType || 61 === this.DeviceType
    }
    static IsAndroidPlatformNotLow() {
        return 22 === this.DeviceType || 23 === this.DeviceType || 24 === this.DeviceType || 25 === this.DeviceType
    }
    static IsAndroidPlatformScreenBetter() {
        return 23 === this.DeviceType || 24 === this.DeviceType || 25 === this.DeviceType
    }
    static IsAndroidPlatformScreenBad() {
        return 21 === this.DeviceType || 22 === this.DeviceType
    }
    static IsAndroidPlatformAOValid() {
        return !!Platform_1.Platform.IsAndroidPlatform() && !this.IsAndroidPlatformScreenBad()
    }
    static IsIOSPlatformAOValid() {
        return !!Platform_1.Platform.IsIOSPlatform() && 230 <= this.DeviceScore
    }
    static IsAndroidPlatformLowest() {
        return 21 === this.DeviceType
    }
    static IsAndroidAdreno() {
        return this.IsAdreno
    }
    static IsRedMagic() {
        return Platform_1.Platform.IsRedMagicDevice()
    }
    static IsRedMagicLow() {
        return Platform_1.Platform.IsRedMagicDeviceLow()
    }
    static IsRedMagicHigh() {
        return Platform_1.Platform.IsRedMagicDeviceHigh()
    }
    static GetD3D12Type() {
        return this.xNa.includes("D3D12") ? 1 : 0
    }
    static IsVulkanRHI() {
        return this.xNa.includes("Vulkan") ? 1 : 0
    }
    static IsQualcommGpu() {
        return this.RNa.includes("Qualcomm(R) Adreno(TM)")
    }
    static IsMaliNewSocOrXclipseOrPowerVR() {
        return !!(this.RNa.includes("G710") || this.RNa.includes("G715") || this.RNa.includes("G720") || this.RNa
            .includes("G610") || this.RNa.includes("G615") || this.RNa.includes("G620") || this.RNa.includes(
                "Xclipse") || this.RNa.includes("BXM-8-256"))
    }
    static IsHuaweiNewPhone() {
        return this.DNa ? !!this.RNa.includes("Maleoon") : (Log_1.Log.CheckError() && Log_1.Log.Error("Render", 40,
            "GameSettingsManager尚未初始化"), !1)
    }
    static IsUltraGpuDevice() {
        return this.DNa ? !("NVIDIA" !== this.DNa || !this.RNa.includes("RTX")) : (Log_1.Log.CheckError() && Log_1
            .Log.Error("Render", 40, "GameSettingsManager尚未初始化"), !1)
    }
    static IsNvidia4060() {
        return "NVIDIA" === this.DNa && this.RNa.includes("4060")
    }
    static IsNvidia5060AndAbove() {
        var e = /\bRTX\s*(50\d{2})\b/i.exec(this.RNa);
        return !!e && (e = parseInt(e[1], 10), "NVIDIA" === this.DNa) && 5060 <= e
    }
    static Is120FrameGPU() {
        return this.DNa ? ("AMD" === this.DNa || "NVIDIA" === this.DNa || "Intel" === this.DNa) && 1300 < this
            .DeviceScore || "Intel" === this.DNa && 0 === UE.KuroRenderingRuntimeBPPluginBPLibrary
            .GetRayTracingSupportedType() : (Log_1.Log.CheckError() && Log_1.Log.Error("Render", 40,
                "GameQualitySettingsManager尚未初始化"), !1)
    }
    static IsLaptopCPU_Old() {
        return !!(this.CPUBrand.includes("14900") || this.CPUBrand.includes("14790") || this.CPUBrand.includes(
                "14700") || this.CPUBrand.includes("14650") || this.CPUBrand.includes("14600") || this.CPUBrand
            .includes("14500") || this.CPUBrand.includes("14490") || this.CPUBrand.includes("14450") || this
            .CPUBrand.includes("14400") || this.CPUBrand.includes("13980") || this.CPUBrand.includes("13950") ||
            this.CPUBrand.includes("13905") || this.CPUBrand.includes("13900") || this.CPUBrand.includes(
                "13800") || this.CPUBrand.includes("13790") || this.CPUBrand.includes("13705") || this.CPUBrand
            .includes("13700") || this.CPUBrand.includes("13650") || this.CPUBrand.includes("13620") || this
            .CPUBrand.includes("13600") || this.CPUBrand.includes("13500") || this.CPUBrand.includes("13490") ||
            this.CPUBrand.includes("13450") || this.CPUBrand.includes("13400") || this.CPUBrand.includes(
                "12950") || this.CPUBrand.includes("12900") || this.CPUBrand.includes("12850") || this.CPUBrand
            .includes("12800") || this.CPUBrand.includes("12700") || this.CPUBrand.includes("12650") || this
            .CPUBrand.includes("12600") || this.CPUBrand.includes("12500") || this.CPUBrand.includes("11980") ||
            this.CPUBrand.includes("11950") || this.CPUBrand.includes("11900") || this.CPUBrand.includes(
                "11850") || this.CPUBrand.includes("11800") || this.CPUBrand.includes("11700") || this.CPUBrand
            .includes("10980") || this.CPUBrand.includes("10940") || this.CPUBrand.includes("10920") || this
            .CPUBrand.includes("10900") || this.CPUBrand.includes("10885") || this.CPUBrand.includes("10875") ||
            this.CPUBrand.includes("10870") || this.CPUBrand.includes("10850") || this.CPUBrand.includes(
                "10700") || this.CPUBrand.includes("9980") || this.CPUBrand.includes("9940") || this.CPUBrand
            .includes("9920") || this.CPUBrand.includes("9900") || this.CPUBrand.includes("9880") || this
            .CPUBrand.includes("9820") || this.CPUBrand.includes("9800") || this.CPUBrand.includes("9-7900") ||
            this.CPUBrand.includes("7-7820") || this.CPUBrand.includes("7-6900") || this.CPUBrand.includes(
                "9-185") || this.CPUBrand.includes("7-165") || this.CPUBrand.includes("7-155") || this.CPUBrand
            .includes("5-135") || this.CPUBrand.includes("5-125") || this.CPUBrand.includes("9-3495") || this
            .CPUBrand.includes("9-3475") || this.CPUBrand.includes("7-3465") || this.CPUBrand.includes(
            "7-3455") || this.CPUBrand.includes("7-3445") || this.CPUBrand.includes("5-3435") || this.CPUBrand
            .includes("5-3425") || this.CPUBrand.includes("7-1270") || this.CPUBrand.includes("7-1260") || this
            .CPUBrand.includes("5-1250") || this.CPUBrand.includes("5-1240") || this.CPUBrand.includes(
            "9700") || this.CPUBrand.includes("9600") || this.CPUBrand.includes("8945") || this.CPUBrand
            .includes("8845") || this.CPUBrand.includes("8840") || this.CPUBrand.includes("8700") || this
            .CPUBrand.includes("7980") || this.CPUBrand.includes("7970") || this.CPUBrand.includes("7960") ||
            this.CPUBrand.includes("7950") || this.CPUBrand.includes("7945") || this.CPUBrand.includes(
            "7940") || this.CPUBrand.includes("7900") || this.CPUBrand.includes("7845") || this.CPUBrand
            .includes("7840") || this.CPUBrand.includes("7800") || this.CPUBrand.includes("7745") || this
            .CPUBrand.includes("7735") || this.CPUBrand.includes("7700") || this.CPUBrand.includes("6980") ||
            this.CPUBrand.includes("6900") || this.CPUBrand.includes("6800") || this.CPUBrand.includes(
            "5980") || this.CPUBrand.includes("5975") || this.CPUBrand.includes("5965") || this.CPUBrand
            .includes("5955") || this.CPUBrand.includes("5950") || this.CPUBrand.includes("5945") || this
            .CPUBrand.includes("5900") || this.CPUBrand.includes("5800") || this.CPUBrand.includes("5700") ||
            this.CPUBrand.includes("4900") || this.CPUBrand.includes("4800") || this.CPUBrand.includes(
            "4700") || this.CPUBrand.includes("3975") || this.CPUBrand.includes("3970") || this.CPUBrand
            .includes("3960") || this.CPUBrand.includes("3955") || this.CPUBrand.includes("3950") || this
            .CPUBrand.includes("3945") || this.CPUBrand.includes("3900") || this.CPUBrand.includes("3800") ||
            this.CPUBrand.includes("3700") || this.CPUBrand.includes("2950") || this.CPUBrand.includes(
            "2920") || this.CPUBrand.includes("2700") || this.CPUBrand.includes("1950") || this.CPUBrand
            .includes("1920") || this.CPUBrand.includes("1900") || this.CPUBrand.includes("1800") || this
            .CPUBrand.includes("1700") || this.CPUBrand.includes("Intel(R) Core(TM) i5-11600K") || this.CPUBrand
            .includes("Intel(R) Core(TM) i5-12490F") || this.CPUBrand.includes(
            "Intel(R) Core(TM) Ultra 9 28") || this.CPUBrand.includes("Intel(R) Core(TM) Ultra 9 27") || this
            .CPUBrand.includes("Intel(R) Core(TM) Ultra 7 26") || this.CPUBrand.includes(
                "Intel(R) Core(TM) Ultra 7 25") || this.CPUBrand.includes("Intel(R) Core(TM) Ultra 5 24") ||
            this.CPUBrand.includes("Intel(R) Core(TM) Ultra 5 23") || this.CPUBrand.includes("AMD Ryzen 5 9") ||
            this.CPUBrand.includes("AMD Ryzen 7 9") || this.CPUBrand.includes("AMD Ryzen 9 9") || this.CPUBrand
            .includes("AMD Ryzen 5 8600") || this.CPUBrand.includes("AMD Ryzen 7 7435H"))
    }
    static IsLaptopCPU() {
        var e, t;
        return this.IsLaptopCPU_Old() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 92, "IsOldLaptopCPU"), !
                0) : (e = this.CPUBrand.toUpperCase())
            .includes("INTEL") ? (t = /\b\d+(K|F|KF|T)\b/, /\b\d+(HX|HK|H|P|U|Y|G1|G2|G3|G4|G5|G6|G7)\b/.test(e) &&
                !t.test(e)) : !!e.includes("AMD") && (t = /\b(H|HS|HX|U)\b/, /\b\d+(H|HS|HX|U)\b/.test(e) || t.test(
                e))
    }
    static IsNvidiaLaptopGPU() {
        return "NVIDIA" === this.DNa && this.RNa.includes("Laptop")
    }
    static IsFrameRate120DeviceForAllDevice() {
        return Info_1.Info.IsPcOrGamepadPlatform() && GameSettingsDeviceRender.WOu() || Info_1.Info
        .IsIosPlatform() && GameSettingsDeviceRender.QOu() || Info_1.Info.IsMacPlatform() &&
            GameSettingsDeviceRender.KOu()
    }
    static QOu() {
        return 1 === Info_1.Info.PlatformType && 500 < this.DeviceScore
    }
    static KOu() {
        return 4 === Info_1.Info.PlatformType && 500 < this.DeviceScore
    }
    static oCd() {
        return !(!this.CPUBrand.includes("AMD") || !this.CPUBrand.includes("X3D"))
    }
    static WOu() {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 68, "判断IsFrameRate120Device", ["this.CPUFrequency",
            this.CPUFrequency
        ], ["this.CPUCoresIncludingHyperthreads", this.CPUCoresIncludingHyperthreads], ["this.AMDX3DCPU",
            this.oCd()
        ], ["this.IsLaptopCPU", this.IsLaptopCPU()], ["this.Is120FrameGPU", this.Is120FrameGPU()]), !(!(3e3 <=
            this.CPUFrequency && 16 <= this.CPUCoresIncludingHyperthreads || this.oCd() || this
            .IsLaptopCPU()) || !this.Is120FrameGPU())
    }
    static IsAndroidHighestResolutionDevice() {
        return 280 <= this.DeviceScore
    }
    static IsAndroidHighResolutionDevice() {
        return 23 === this.DeviceType || 24 === this.DeviceType || 25 === this.DeviceType
    }
    static IsMetalFxDevice() {
        return UE.KuroRenderingRuntimeBPPluginBPLibrary.IsSupportsMetalFx()
    }
    static IsPWSDKDevice() {
        return !1
    }
    static IsIRXActive() {
        return !1
    }
    static TurnOffIRX() {}
    static TurnOnIRX() {}
    static IsNvidiaDlessPluginLoaded() {
        return 1 === UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.NGX.Enable")
    }
    static IsNvidiaStreamlinePluginLoaded() {
        return UE.KismetSystemLibrary.GetConsoleVariableBoolValue("r.Streamline.HasLoaded")
    }
    static IsNvidiaDlssPluginLoaded() {
        return 1 === UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.NGX.Enable")
    }
    static IsDlssGpuDevice() {
        return this.DNa ? !("NVIDIA" !== this.DNa || !this.RNa.includes("RTX")) : (Log_1.Log.CheckError() && Log_1
            .Log.Error("Render", 40, "GameSettingsManager尚未初始化"), !1)
    }
    static Rq1(e) {
        return (e = e && /RTX\s*(\d+)/i.exec(e)) && e[1] ? parseInt(e[1]) : void 0
    }
    static T$1(e) {
        return (e = e && /RX\s*(\d+)/i.exec(e)) && e[1] ? parseInt(e[1]) : void 0
    }
    static IsRayTracingGpuDevice() {
        if ("intel" === this.DNa.toLowerCase()) return (e = 0 === UE.KuroRenderingRuntimeBPPluginBPLibrary
            .GetRayTracingSupportedType()) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Render", 64,
            "Intel显卡，引擎底层检测不支持光追", ["deviceName", this.RNa]), e;
        if ("amd" === this.DNa.toLowerCase()) return void 0 === (e = this.T$1(this.RNa)) ? (Log_1.Log.CheckWarn() &&
                Log_1.Log.Warn("Render", 64, "非AMD RX系列，或者型号解析不出来，不能开启光追", ["deviceName", this.RNa]), !1) :
            MathUtils_1.MathUtils.InRangeArray(e, [6700, 6799]) || MathUtils_1.MathUtils.InRangeArray(e, [7600,
                7699
            ]) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Render", 64, "AMD RX 某些型号不支持光追", ["amdSeriesNumber",
                e
            ]), !1) : MathUtils_1.MathUtils.InRangeArray(e, [9e3, 9999]) && this
            .IsDriverNeedUpdateForRayTracingAMD9000() ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Render", 73,
                "AMD 9000 驱动不支持光追", ["amdSeriesNumber", e]), !1) : ((t = 0 === UE
                    .KuroRenderingRuntimeBPPluginBPLibrary.GetRayTracingSupportedType()) || Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("Render", 64, "AMD显卡满足型号要求，但引擎底层检测不支持光追", ["amdSeriesNumber",
                e]), t);
        if ("nvidia" === this.DNa.toLowerCase()) {
            if (this.RNa.toLowerCase()
                .includes("titan rtx")) return (e = 0 === UE.KuroRenderingRuntimeBPPluginBPLibrary
                .GetRayTracingSupportedType()) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Render", 64,
                "NVIDIA Titan RTX，引擎底层检测不支持光追"), e;
            var e, t = this.Rq1(this.RNa);
            if (void 0 === t) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Render", 64, "非RTX系列，或者型号解析不出来，不能开启光追", [
                "deviceName", this.RNa
            ]);
            else {
                if (2070 <= t && (t < 3e3 || 3060 <= t)) return (e = 0 === UE.KuroRenderingRuntimeBPPluginBPLibrary
                    .GetRayTracingSupportedType()) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Render", 64,
                    "NVIDIA显卡满足型号要求，但引擎底层检测不支持光追", ["nvSeriesNumber", t]), e;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Render", 64, "NVIDIA RTX 型号未达到光追白名单要求", ["nvSeriesNumber",
                    t
                ])
            }
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Render", 64, "不可识别的显卡类型，不能开启光追", ["vendorName", this.DNa], [
            "deviceName", this.RNa
        ]);
        return !1
    }
    static IsRTX50() {
        var e = this.Rq1(this.RNa);
        return void 0 !== e && 5e3 < e
    }
    static IsShowRayTracingSetting() {
        return this.IsRayTracingGpuDevice() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 64,
                "允许显示光追设置：当前设备为支持光追的设备"), !0) : 1 === UE.KuroRenderingRuntimeBPPluginBPLibrary
            .GetRayTracingSupportedType() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 64,
                "允许显示光追设置：设备不支持 DXR 1.1"), !0)
    }
    static IsDlss3HardwareSchedulingDisabled() {
        return this.DNa ? GameSettingsDeviceRender.IsNvidiaDlssPluginLoaded() && GameSettingsDeviceRender
            .IsNvidiaStreamlinePluginLoaded() ? 5 === UE.StreamlineLibraryDLSSG.QueryDLSSGSupport() : (Log_1.Log
                .CheckError() && Log_1.Log.Error("Render", 73, "DlSS or Streamline尚未加载"), !1) : (Log_1.Log
                .CheckError() && Log_1.Log.Error("Render", 40, "GameSettingsManager尚未初始化"), !1)
    }
    static IsDlssSupported() {
        return GameSettingsDeviceRender.IsNvidiaDlssPluginLoaded() && UE.DLSSLibrary.IsDLSSSupported()
    }
    static IsDlss3GpuDevice() {
        return this.DNa ? !("NVIDIA" !== this.DNa || !this.RNa.includes("RTX 40") && !this.RNa.includes("RTX 50")) :
            (Log_1.Log.CheckError() && Log_1.Log.Error("Render", 40, "GameSettingsManager尚未初始化"), !1)
    }
    static IsFsrDevice() {
        var e = GameSettingsDeviceRender.IsDlssGpuDevice(),
            t = GameSettingsDeviceRender.IsXess2Supported(),
            i = GameSettingsDeviceRender.IsMetalFxDevice(),
            s = GameSettingsDeviceRender.IsFsr3Supported() && UE.KuroFFXFSR3BlueprintLibrary.IsGlobalSwitchOn();
        return !(e || t || i || s)
    }
    static IsXess2Supported() {
        return UE.XeSSBlueprintLibrary.IsXeSSSupported()
    }
    static IsXeFGSupported() {
        return UE.XeFGBlueprintLibrary.IsXeFGSupported()
    }
    static IsFsr3Supported() {
        return UE.KuroFFXFSR3BlueprintLibrary.IsSupported() && UE.KuroFFXFSR3BlueprintLibrary.SupportFSR3()
    }
    static IsFFXFISupported() {
        return UE.KuroFFXFSR3BlueprintLibrary.IsSupported() && UE.KuroFFXFSR3BlueprintLibrary.SupportFI()
    }
    static IsFsr3FallbackToFsr() {
        return this.IsFsr3Supported() && !(0 < GameSettingsDeviceRender.GetD3D12Type())
    }
    static IsVulkanDevice() {
        var e = UE.KismetSystemLibrary.IsVulkanAutoDetectMode();
        let s = UE.KuroRenderingRuntimeBPPluginBPLibrary.SupportVulkan();
        if (e) {
            var a = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetMobileDeviceModel(),
                r = UE.KismetSystemLibrary.GetVulkanAllowedModels();
            let t = !1;
            for (let e = 0; e < r.Num(); ++e)
                if (r.Get(e)
                    .includes(a)) {
                    t = !0;
                    break
                } s = s || t;
            var n = UE.KismetSystemLibrary.GetVulkanBlockedModels();
            let i = !1;
            for (let e = 0; e < n.Num(); ++e)
                if (n.Get(e)
                    .includes(a)) {
                    i = !0;
                    break
                } s = s && !i
        } else {
            var h = UE.KismetSystemLibrary.GetVulkanAllowedModels(),
                o = UE.KismetSystemLibrary.GetVulkanBlockedModels(),
                c = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetMobileDeviceModel();
            if (0 !== c.length) {
                let t = !1;
                for (let e = 0; e < h.Num(); ++e)
                    if (h.Get(e)
                        .includes(c)) {
                        t = !0;
                        break
                    } let i = !1;
                for (let e = 0; e < o.Num(); ++e)
                    if (o.Get(e)
                        .includes(c)) {
                        i = !0;
                        break
                    } s = t && !i
            }
        }
        return s
    }
    static IsEnableVolumeFog() {
        return this.dMe
    }
    static CloseVolumeFog() {
        this.dMe = !1, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
            "r.volumetricfog 0")
    }
    static GetResolutionByList(e) {
        var t = this.GetResolutionList();
        return t[MathUtils_1.MathUtils.Clamp(e, 0, t.length - 1)]
    }
    static GetResolutionList() {
        var t = [];
        if (!t.length) {
            if (this.Vve = (0, puerts_1.$ref)(UE.NewArray(UE.IntPoint)), UE.KismetSystemLibrary
                .GetSupportedFullscreenResolutions(this.Vve)) {
                var i = (0, puerts_1.$unref)(this.Vve);
                for (let e = i.Num() - 1; 0 <= e; --e) {
                    var s = i.Get(e);
                    s && t.push(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Menu", 64, "", ["resolution", s])
                }
            }
            t.length ? t.sort((e, t) => e.X === t.X ? t.Y - e.Y : t.X - e.X) : (t.push(UE.GameUserSettings
                .GetGameUserSettings()
                .GetDesktopResolution()), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Menu", 40, "获取分辨率列表失败"))
        }
        return 0 < t.length && 3620 === t[0].X && 2036 === t[0].Y && t.shift(), t
    }
    static GetResolutionIndexByList(e) {
        var t = this.GetResolutionList();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 64, "获取分辨率索引时的列表", ["resolutionList", t], [
            "current resolution", e
        ]);
        let i = 0;
        for (const s of t) {
            if (s.op_Equality(e)) return i;
            ++i
        }
        return -1
    }
    static GetDefaultScreenResolution() {
        if (!this.jve) {
            var t = this.GetResolutionList();
            if (t.length) {
                let e = t[0];
                if (!this.IsUltraGpuDevice() && (e.X > GameSettingsDeviceRenderDefine_1.HD_SCREEN_WIDTH || e.Y >
                        GameSettingsDeviceRenderDefine_1.HD_SCREEN_HEIGHT))
                    for (const i of t)
                        if (i.X < GameSettingsDeviceRenderDefine_1.HD_SCREEN_WIDTH && i.Y <
                            GameSettingsDeviceRenderDefine_1.HD_SCREEN_HEIGHT) {
                            e = i;
                            break
                        } this.jve = e
            } else this.jve = UE.GameUserSettings.GetGameUserSettings()
                .GetDesktopResolution();
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Render", 40, `默认分辨率：${this.jve.X}x` + this.jve.Y)
        }
        return this.jve
    }
    static GetMobileResolutionByIndex(e) {
        return (1 === Info_1.Info.PlatformType ? [70, 80, 85, 100] : this.IsAndroidPlatformLowest() ? [60, 80, 85,
                90
            ] : this.IsAndroidHighestResolutionDevice() ? [66, 75, 83, 100] : 10 === Info_1.Info.PlatformType ?
            [60, 70, 80, 90] : [80, 90, 100, 100])[e]
    }
    static GetFrameIndexByList(e) {
        return 1 === Info_1.Info.PlatformType ? GameSettingsDeviceRenderDefine_1.frameRateListIos.includes(e) ?
            GameSettingsDeviceRenderDefine_1.frameRateListIos.indexOf(e) : (Log_1.Log.CheckError() && Log_1.Log
                .Error("GameSettings", 64, "[ios]当前帧数不在帧数列表中，返回0", ["frameRate", e], ["list",
                    GameSettingsDeviceRenderDefine_1.frameRateListIos
                ]), 0) : 2 === Info_1.Info.PlatformType ? GameSettingsDeviceRender.eMe.includes(e) ?
            GameSettingsDeviceRender.eMe.indexOf(e) : 40 <= e && e <= 45 && GameSettingsDeviceRender.eMe.includes(
                40) ? GameSettingsDeviceRender.eMe.indexOf(40) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                "GameSettings", 64, "[android]当前帧数不在帧数列表中，返回0", ["frameRate", e], ["list",
                    GameSettingsDeviceRender.eMe
                ]), 0) : 10 === Info_1.Info.PlatformType ? GameSettingsDeviceRenderDefine_1.frameRateListOpenHarmony
            .includes(e) ? GameSettingsDeviceRenderDefine_1.frameRateListOpenHarmony.indexOf(e) : (Log_1.Log
                .CheckError() && Log_1.Log.Error("GameSettings", 64, "[openharmony]当前帧数不在帧数列表中，返回0", ["frameRate",
                    e], ["list", GameSettingsDeviceRenderDefine_1.frameRateListOpenHarmony]), 0) :
            GameSettingsDeviceRenderDefine_1.frameRateListPc.includes(e) ? GameSettingsDeviceRenderDefine_1
            .frameRateListPc.indexOf(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 64,
                "[pc]当前帧数不在帧数列表中，返回0", ["frameRate", e], ["list", GameSettingsDeviceRender.eMe]), 0)
    }
    static GetFrameByList(e) {
        if (1 === Info_1.Info.PlatformType) {
            const t = MathUtils_1.MathUtils.Clamp(e, 0, GameSettingsDeviceRenderDefine_1.frameRateListIos.length -
                1);
            return GameSettingsDeviceRenderDefine_1.frameRateListIos[t]
        }
        if (2 === Info_1.Info.PlatformType) {
            const t = MathUtils_1.MathUtils.Clamp(e, 0, GameSettingsDeviceRender.eMe.length - 1);
            return GameSettingsDeviceRender.eMe[t]
        }
        if (10 === Info_1.Info.PlatformType) {
            const t = MathUtils_1.MathUtils.Clamp(e, 0, GameSettingsDeviceRenderDefine_1.frameRateListOpenHarmony
                .length - 1);
            return GameSettingsDeviceRenderDefine_1.frameRateListOpenHarmony[t]
        }
        const t = MathUtils_1.MathUtils.Clamp(e, 0, GameSettingsDeviceRenderDefine_1.frameRateListPc.length - 1);
        return GameSettingsDeviceRenderDefine_1.frameRateListPc[t]
    }
    static ApplyDLSSG(e) {
        try {
            0 === e ? (UE.StreamlineLibraryDLSSG.SetDLSSGMode(0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Game",
                    47, "EnableDLSSG 0")) : this.Xn_ && (this.IsRTX50() ? 1 === e ? UE.StreamlineLibraryDLSSG
                    .SetDLSSGMode(17) : 2 === e ? UE.StreamlineLibraryDLSSG.SetDLSSGMode(23) : 3 === e && UE
                    .StreamlineLibraryDLSSG.SetDLSSGMode(31) : UE.StreamlineLibraryDLSSG.SetDLSSGMode(251), Log_1
                    .Log.CheckInfo()) && Log_1.Log.Info("Game", 47, "EnableDLSSG", ["Mode", this.GAd]), this
                .ApplyUnlimitedFrameRate(0 != e)
        } catch (e) {
            e instanceof Error ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Game", 47, "Module Streamline not found",
                ["error", e.message]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Game", 47,
                "Module Streamline not found", ["error", "Unknown"])
        }
    }
    static EnableDLSSG(e) {
        this.Xn_ = 0 !== e, this.GAd = e, GameSettingsDeviceRender.Ptv(this.Xn_), 0 === e ? (UE
            .StreamlineLibraryReflex.SetReflexMode(0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Game", 47,
                "SetReflexMode 0")) : (UE.StreamlineLibraryReflex.SetReflexMode(3), Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Game", 47, "SetReflexMode 3")), GameSettingsDeviceRender.ApplyUnlimitedFrameRate(
            this.Xn_)
    }
    static IsEnableDLSSG() {
        return this.Xn_
    }
    static Ptv(e) {
        e = e ? 1 : 0;
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
            "r.Streamline.DLSSG.RetainResourcesWhenOff " + e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Game",
            47, "SetDLSSGRetainResourcesWhenOff", ["Value", e])
    }
    static TemporaryDisableDLSSG(e) {
        GameSettingsDeviceRender.IsDlss3GpuDevice() && GameSettingsDeviceRender.IsNvidiaStreamlinePluginLoaded() &&
            (this.cZ_.set(e, 1), 0 < this.cZ_.size && GameSettingsDeviceRender.ApplyDLSSG(0), Log_1.Log
        .CheckInfo()) && Log_1.Log.Info("Functional", 47, "disable DLSSG temploary", ["key", e], ["num", this.cZ_
                .size
            ])
    }
    static CancelTemporaryDisableDLSSG(e) {
        GameSettingsDeviceRender.IsDlss3GpuDevice() && GameSettingsDeviceRender.IsNvidiaStreamlinePluginLoaded() &&
            (this.cZ_.delete(e), 0 === this.cZ_.size && GameSettingsDeviceRender.IsEnableDLSSG() &&
                GameSettingsDeviceRender.ApplyDLSSG(this.GAd), Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                "Functional", 47, "recover DLSSG", ["key", e], ["num", this.cZ_.size])
    }
    static EnableAFME(e) {
        this.NQ1 = 0 !== e, this.ApplyAFME()
    }
    static ApplyAFME() {
        !(0 < this.VQ1.size) && this.NQ1 ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData
            .World, "r.FEstimation.Option 0"), this.Nxu = !0) : (UE.KismetSystemLibrary.ExecuteConsoleCommand(
            GlobalData_1.GlobalData.World, "r.FEstimation.Option 1"), this.Nxu = !1), this.ApplyFrameRate(this
            .BNa)
    }
    static TemporaryDisableAFME(e) {
        var t;
        this.IsSupportedAFME && (t = 0 === this.VQ1.size, this.VQ1.set(e, 1), t && this.ApplyAFME(), Log_1.Log
            .CheckInfo()) && Log_1.Log.Info("Functional", 40, "disable AFME temploary", ["key", e], ["num", this
            .VQ1.size
        ], ["ApplyAFME", t])
    }
    static CancelTemporaryDisableAFME(e) {
        var t;
        this.IsSupportedAFME && 0 < this.VQ1.size && (this.VQ1.delete(e), (t = 0 === this.VQ1.size) && this
            .ApplyAFME(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Functional", 40, "recover AFME", ["key", e],
            ["num", this.VQ1.size], ["ApplyAFME", t])
    }
    static ToggleFFXFIStateTemporarily(t, i) {
        if (this.IsFFXFISupported()) {
            var s = GameSettingsUtils_1.GameSettingsUtils.GetFsr3FgApplyMode(),
                a = GameSettingsUtils_1.GameSettingsUtils.GetFsr3FgSwitchState(GameSettingsUtils_1.EFFXFIApplyMode
                    .Default),
                r = 0 !== a;
            GameSettingsUtils_1.GameSettingsUtils.IsTemporaryFFXFIApplyMode(t) && (i ? GameSettingsUtils_1
                .GameSettingsUtils.LeaveTemporaryFFXFIApplyState() : GameSettingsUtils_1.GameSettingsUtils
                .EnterTemporaryFFXFIApplyState());
            let e = !0;
            !GameSettingsUtils_1.GameSettingsUtils.IsTemporaryFFXFIApplyMode(s) || !GameSettingsUtils_1
                .GameSettingsUtils.IsTemporaryFFXFIApplyMode(t) || t <= s ? i ? GameSettingsUtils_1
                .GameSettingsUtils.ApplyFsr3Fg(r ? 1 : 0, GameSettingsUtils_1.EFFXFIApplyMode.Default) :
                GameSettingsUtils_1.GameSettingsUtils.ApplyFsr3Fg(0, t) : e = !1, Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("Render", 91, "ToggleFFXFIStateTemporarily", ["currMode", GameSettingsUtils_1
                    .EFFXFIApplyMode[s]
                ], ["applyMode", GameSettingsUtils_1.EFFXFIApplyMode[t]], ["result", e], ["bRecover", i], [
                    "defaultState", a
                ])
        }
    }
    static TempDisableFFXFIWhenLoading() {
        GameSettingsDeviceRender.IsFFXFISupported() && GameSettingsDeviceRender.ToggleFFXFIStateTemporarily(
            GameSettingsUtils_1.EFFXFIApplyMode.Loading, !1)
    }
    static RecoverFFXFITempStateWhenLoading() {
        GameSettingsDeviceRender.IsFFXFISupported() && GameSettingsDeviceRender.ToggleFFXFIStateTemporarily(
            GameSettingsUtils_1.EFFXFIApplyMode.Loading, !0)
    }
    static TempDisableFFXFIWhenSeqC() {
        GameSettingsDeviceRender.IsFFXFISupported() && GameSettingsDeviceRender.ToggleFFXFIStateTemporarily(
            GameSettingsUtils_1.EFFXFIApplyMode.SeqC, !1)
    }
    static RecoverFFXFITempStateFromSeqC() {
        GameSettingsDeviceRender.IsFFXFISupported() && GameSettingsDeviceRender.ToggleFFXFIStateTemporarily(
            GameSettingsUtils_1.EFFXFIApplyMode.SeqC, !0)
    }
    static EnableXeSS(e) {
        e ? this.bWd += 1 : --this.bWd, 0 < this.bWd ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
            .GlobalData.World, "r.XeSS.Enabled 1") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
            .GlobalData.World, "r.XeSS.Enabled 0"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Game", 0,
            "EnableXeSS", ["XessEnabled", this.bWd])
    }
    static EnableXeFG(e) {
        e ? this.RWd += 1 : --this.RWd, 0 < this.RWd ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
            .GlobalData.World, "r.XeFG.Enabled 1") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
            .GlobalData.World, "r.XeFG.Enabled 0"), GameSettingsDeviceRender.ApplyUnlimitedFrameRate(0 < this
            .bWd && 0 < this.RWd), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Game", 0, "EnableXeFG", [
            "XefgEnabled", this.RWd
        ])
    }
    static TemporaryDisableXefg(e) {
        GameSettingsDeviceRender.IsXess2Supported() && (0 == this.wWd.size && this.EnableXeFG(!1), this.wWd.set(e,
            1), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Functional", 47, "disable XeFG temploary", ["key", e],
            ["num", this.wWd.size])
    }
    static CancelTemporaryDisableXefg(e) {
        this.wWd.has(e) && GameSettingsDeviceRender.IsXess2Supported() && (this.wWd.delete(e), 0 == this.wWd.size &&
            this.EnableXeFG(!0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Functional", 47,
            "enable XeFG temploary", ["key", e], ["num", this.wWd.size])
    }
    static TemporaryDisableFrameGeneration(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Render", 92, "TemporaryDisableFrameGeneration", ["reason", e]),
            this.IsSupportedAFME && this.TemporaryDisableAFME(e), GameSettingsDeviceRender.IsDlss3GpuDevice() &&
            GameSettingsDeviceRender.IsNvidiaStreamlinePluginLoaded() && this.TemporaryDisableDLSSG(e), this
            .IsFFXFISupported() && this.ToggleFFXFIStateTemporarily(GameSettingsUtils_1.EFFXFIApplyMode.UIView, !1),
            this.IsXess2Supported() && this.TemporaryDisableXefg(e)
    }
    static CancelTemporaryDisableFrameGeneration(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Render", 92, "CancelTemporaryDisableFrameGeneration", ["reason",
                e
            ]), this.IsSupportedAFME && this.CancelTemporaryDisableAFME(e), GameSettingsDeviceRender
            .IsDlss3GpuDevice() && GameSettingsDeviceRender.IsNvidiaStreamlinePluginLoaded() && this
            .CancelTemporaryDisableDLSSG(e), this.IsFFXFISupported() && this.ToggleFFXFIStateTemporarily(
                GameSettingsUtils_1.EFFXFIApplyMode.UIView, !0), this.IsXess2Supported() && this
            .CancelTemporaryDisableXefg(e)
    }
    static ApplyFrameRate(e) {
        let t = 0,
            i = 0;
        if (0 < e)
            if (this.BNa = MathUtils_1.MathUtils.Clamp(e, 24, 120), this.bNa = 1 / this.BNa, t = this.BNa, 0 < this
                .yve && (t = this.yve), i = t, Info_1.Info.IsMobilePlatform()) {
                this.Nxu && (t *= 2);
                var s = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSupportedRefreshRates(),
                    a = [];
                for (let e = 0; e < s.Num(); e++) a.push(s.Get(e));
                a.sort((e, t) => e - t);
                var r = a.find(e => e >= t);
                t = void 0 !== r ? Math.min(r, t) : a[a.length - 1], this.Nxu && 0 < t && (i = t / 2)
            } this.Kud && (t = 60, Info_1.Info.IsMobilePlatform()) && this.Nxu && (i = 30), Info_1.Info
            .IsAndroidPlatform() && this.Nxu && GameSettingsDeviceRender
        .IsEnergySavingFrameInterpolationSupported() && (t = 60, i = 30, Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                "GameSettings", 95, "节能插帧-锁定帧数为30");
        r = UE.GameUserSettings.GetGameUserSettings();
        r.SetFrameRateLimit(i), Info_1.Info.IsAndroidPlatform() && r.SetFramePace(t), r.ApplySettings(!0), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Render", 91, "ApplyFrameRate", ["InputFrameRate", e]), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Render", 91, "ApplyFrameRate", ["RealFrameRate", i]), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Render", 91, "ApplyFrameRate", ["FinalFrameRate", t]),
            PerfSightController_1.PerfSightController.IsEnable && UE.PerfSightHelper.PostEvent(801, e.toString()),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SettingFrameRateChanged, t)
    }
    static ApplyUnlimitedFrameRate(e) {
        e ? this.ApplyFrameRate(0) : this.ApplyFrameRate(this.BNa);
        var t = UE.GameUserSettings.GetGameUserSettings();
        1 === GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.PCVSYNC) && (
            t.SetVSyncEnabled(!e), t.ApplySettings(!0)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Render", 91,
            "ApplyUnlimitedFrameRate", ["value", e])
    }
    static get FrameRate() {
        return this.BNa
    }
    static get FrameSeconds() {
        return this.bNa
    }
    static GetMaxRoleShadowNum() {
        var e = GameSettingsDeviceRender.GameQualitySettingLevel;
        return (Info_1.Info.IsPcOrGamepadPlatform() ? GameSettingsDeviceRenderDefine_1
            .maxRoleShadowNumWithGameGraphQualityPc : GameSettingsDeviceRenderDefine_1
            .maxRoleShadowNumWithGameGraphQualityMobile)[e]
    }
    static GetMaxRoleShadowDistance() {
        var e = GameSettingsDeviceRender.GameQualitySettingLevel;
        return (Info_1.Info.IsPcOrGamepadPlatform() ? GameSettingsDeviceRenderDefine_1
            .maxRoleShadowDistanceWithGameGraphQualityPc : GameSettingsDeviceRenderDefine_1
            .maxRoleShadowDistanceWithGameGraphQualityMobile)[e]
    }
    static GetMaxDecalShadowDistance() {
        var e = GameSettingsDeviceRender.GameQualitySettingLevel;
        return (Info_1.Info.IsPcOrGamepadPlatform() ? GameSettingsDeviceRenderDefine_1
            .maxDecalShadowDistanceWithGameGraphQualityPc : GameSettingsDeviceRenderDefine_1
            .maxDecalShadowDistanceWithGameGraphQualityMobile)[e]
    }
    static IsMainPlayerUseRealRoleShadow() {
        var e = GameSettingsDeviceRender.GameQualitySettingLevel;
        return GameSettingsDeviceRenderDefine_1.mainPlayerRealShadow[e]
    }
    static SetFrameRateTemploary(e) {
        this.yve = MathUtils_1.MathUtils.Clamp(e, 24, 120), this.bNa = 1 / this.yve
    }
    static SetSequenceFrameRateLimit() {
        1 === Info_1.Info.PlatformType || 2 === Info_1.Info.PlatformType ? 31 < this.BNa && (this
                .SetFrameRateTemploary(30), this.ApplyFrameRate(this.BNa)) : 10 === Info_1.Info.PlatformType && 31 <
            this.BNa && (this.SetFrameRateTemploary(30), this.ApplyFrameRate(this.BNa)), Info_1.Info
            .IsMobilePlatform() && this.TryReduceCsmUpdateFrequency("Plot")
    }
    static CancleSequenceFrameRateLimit() {
        this.CancelFrameRateTemploary(), this.ApplyFrameRate(this.BNa), 1 !== Info_1.Info.PlatformType && 2 !==
            Info_1.Info.PlatformType && 10 !== Info_1.Info.PlatformType || this.TryRestoreCsmUpdateFrequency("Plot")
    }
    static CancelFrameRateTemploary() {
        this.yve = 0, this.bNa = 1 / this.BNa
    }
    static TryReduceCsmUpdateFrequency(e) {
        var t = this.Tve.size;
        this.Tve.add(e), 0 === t && 1 === this.Tve.size && this.Gve()
    }
    static TryRestoreCsmUpdateFrequency(e) {
        this.Tve.delete(e) && 0 === this.Tve.size && this.Nve()
    }
    static Nve() {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
            "r.Shadow.CSMMode3EnableUpdateIntervalOverride 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
            GlobalData_1.GlobalData.World, "r.PSO.IOSCompilationTimeLimit 2.0")
    }
    static Gve() {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.Shadow.CSMMode3EnableUpdateIntervalOverride 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                GlobalData_1.GlobalData.World,
                'r.Shadow.CacheMode3CacheUpdateIntervalsOverride "3000,3000,3000,3000,3000,3000"'), UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.PSO.IOSCompilationTimeLimit 0.1")
    }
    static RefreshPerformanceLimit(e) {
        let i = 0,
            s = 0;
        this.PerformanceLimitRunning.forEach((e, t) => {
            e.FrameLimit && i++, e.CacheWorldFrame && s++
        }), Info_1.Info.IsPcOrGamepadPlatform() || (0 < i ? this.SetFrameRateTemploary(30) : this
            .CancelFrameRateTemploary(), this.ApplyFrameRate(this.BNa)), 1 === s ? (UE.KismetSystemLibrary
            .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.CacheSceneColor.Start"), this
            .InCacheSceneColorMode = 1) : 0 === s && (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
            .GlobalData.World, "r.CacheSceneColor.Stop"), this.InCacheSceneColorMode = 0), Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("Game", 47, "performanceControl:RefreshPerformanceLimit result", [
            "reason", e
        ], ["frameLimit", i], ["cacheWorldFrame", s])
    }
    static ApplyPerformanceLimit(e) {
        var t = PerformanceLimitByViewName_1.configPerformanceLimitByViewName.GetConfig(e);
        t && (this.PerformanceLimitRunning.set(e, {
            FrameLimit: t.FrameLimit,
            CacheWorldFrame: t.CacheWorldFrame
        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Game", 47,
            "performanceControl:ApplyPerformanceLimit", ["source", e], ["frameLimit", t.FrameLimit], [
                "cacheWorldFrame", t.CacheWorldFrame
            ]), this.RefreshPerformanceLimit(e))
    }
    static CancelPerformanceLimit(e) {
        this.PerformanceLimitRunning.delete(e) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Game", 47,
            "performanceControl:CancelPerformanceLimit", ["source", e]), this.RefreshPerformanceLimit(e))
    }
    static ApplyPerformanceSeqLimit(e) {
        this.ApplyPerformanceLimit(e + GameSettingsDeviceRenderDefine_1.PERFORMENCELIMIT_SEQ_TAIL)
    }
    static CancelPerformanceSeqLimit(e) {
        this.CancelPerformanceLimit(e + GameSettingsDeviceRenderDefine_1.PERFORMENCELIMIT_SEQ_TAIL)
    }
    static CancelAllPerformanceLimit() {
        this.PerformanceLimitRunning.clear(), this.CancelFrameRateTemploary(), this.ApplyFrameRate(this.BNa), this
            .RefreshPerformanceLimit("[CancelAll]")
    }
    static SetIsAutoAdjustImageQuality(e) {
        e ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
            "r.Kuro.AutoCoolUIEnable 1") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData
                .World, "r.Kuro.AutoCoolUIEnable 0")
    }
    static GetRecommendQualityLv() {
        return this.oml
    }
    static GetQualityRange() {
        return this.rml
    }
    static ShouldOverrideVegetationDitherDefaultValue() {
        return "intel" === this.DNa.toLowerCase() && (this.RNa.includes("A580") || this.RNa.includes("A750") || this
            .RNa.includes("A770"))
    }
    static GetCPUInformation() {
        var e = this.CPUBrand.toLowerCase();
        let t = !0;
        if (e.includes("intel")) {
            var i = /i([0-9])-([0-9]{4,5})/i.exec(this.CPUBrand);
            if (i) {
                var s = parseInt(i[1], 10),
                    i = i[2];
                let e = 0;
                e = 4 === i.length ? parseInt(i[0], 10) : parseInt(i.slice(0, 2), 10), (s < 5 || e < 9) && (t = !1)
            }
        } else e.includes("amd") && (i = /ryzen\s+[3579]\s+([0-9]{4})/i.exec(this.CPUBrand)) && parseInt(i[1], 10) <
            2700 && (t = !1);
        return [this.CPUBrand, !t]
    }
    static GetGPUInformation() {
        var e, t = this.RNa.toLowerCase();
        let i = !0;
        return t.includes("nvidia") || t.includes("geforce") ? (e = /gtx\s*(\d{3,4})/i.exec(this.RNa)) && parseInt(
            e[1], 10) < 1060 && (i = !1) : (t.includes("amd") || t.includes("radeon")) && (e = /rx\s*(\d{3,4})/i
            .exec(this.RNa)) && parseInt(e[1], 10) < 570 && (i = !1), 11 === this.DeviceType && (i = !1), [this
            .RNa, !i
        ]
    }
    static GetGraphicDriverVersion() {
        var e = this.IsDriverNeedUpdate();
        return [this.AdapterDriverVersion, e]
    }
    static GetGraphicAPI() {
        let e = this.xNa;
        "D3D11" === this.xNa ? e = "DX11" : "D3D12" === this.xNa && (e = "DX12");
        var t = UE.KismetSystemLibrary.GetCommandLine()
            .includes("-dx11"),
            t = "D3D11" === this.xNa && !t;
        return [e, t]
    }
    static GetMemoryInformation() {
        var e = 4 * Math.ceil(this.ANa / 4);
        return [e + "GB", !(16 <= e)]
    }
    static GetVideoMemoryInformation() {
        return 0 < this.DeviceVideoGbRam ? [this.DeviceVideoGbRam + "GB", !1] : ["", !1]
    }
    static GetGameInstallPath() {
        var e = this.IsSSDDevice ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
            "DeviceInfo_InstallPath_SSD") : MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "DeviceInfo_InstallPath_HDD");
        return ["" + e, !e]
    }
    static GetWindowsVersion() {
        return [this.WindowsVersion, !1]
    }
    static IsAutoExposureOn() {
        return 1 === UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.Kuro.AutoExposure")
    }
    static IsEnergySavingFrameInterpolationSupported() {
        var e = 1 === UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.Mobile.EnergySavingFrameInterpolation");
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Render", 95, "IsEnergySavingFrameInterpolationSupported",
            ["isSupported", e]), e
    }
}(exports.GameSettingsDeviceRender = GameSettingsDeviceRender)
.qsc = void 0, GameSettingsDeviceRender.Osc = void 0, GameSettingsDeviceRender.ANa = 0, GameSettingsDeviceRender
    .DeviceVideoGbRam = 0, GameSettingsDeviceRender.CPUFrequency = 0, GameSettingsDeviceRender.CPUCores = 0,
    GameSettingsDeviceRender.CPUCoresIncludingHyperthreads = 0, GameSettingsDeviceRender.CPUBrand = "",
    GameSettingsDeviceRender.IsSupportedAFME = !1, GameSettingsDeviceRender.DriverDate = "Unknown",
    GameSettingsDeviceRender.DriverVersion = "Unknown", GameSettingsDeviceRender.AdapterDriverVersion = "Unknown",
    GameSettingsDeviceRender.WindowsVersion = "Unknown", GameSettingsDeviceRender.IsSSDDevice = !1,
    GameSettingsDeviceRender.IsAdreno = !1, GameSettingsDeviceRender.IsXuanJie = !1, GameSettingsDeviceRender.HU1 = "",
    GameSettingsDeviceRender.DNa = "", GameSettingsDeviceRender.RNa = "", GameSettingsDeviceRender.UNa = "",
    GameSettingsDeviceRender.DeviceScore = 0, GameSettingsDeviceRender.LowMemoryDeviceMark = 0, GameSettingsDeviceRender
    .Qud = "", GameSettingsDeviceRender.Kud = !1, GameSettingsDeviceRender.xNa = "", GameSettingsDeviceRender.PNa = 0,
    GameSettingsDeviceRender.DeviceType = 14, GameSettingsDeviceRender.rml = 1, GameSettingsDeviceRender.dMe = !0,
    GameSettingsDeviceRender.jve = void 0, GameSettingsDeviceRender.Vve = void 0, GameSettingsDeviceRender.yve = 0,
    GameSettingsDeviceRender.BNa = 0, GameSettingsDeviceRender.Xn_ = !1, GameSettingsDeviceRender.GAd = 0,
    GameSettingsDeviceRender.NQ1 = !1, GameSettingsDeviceRender.Nxu = !1, GameSettingsDeviceRender.bNa = -0,
    GameSettingsDeviceRender.Tve = new Set, GameSettingsDeviceRender.PerformanceLimitRunning = new Map,
    GameSettingsDeviceRender.InCacheSceneColorMode = 0, GameSettingsDeviceRender.Lwm = void 0, GameSettingsDeviceRender
    .Gsc = new Map, GameSettingsDeviceRender.cZ_ = new Map, GameSettingsDeviceRender.VQ1 = new Map,
    GameSettingsDeviceRender.bWd = 0, GameSettingsDeviceRender.RWd = 0, GameSettingsDeviceRender.wWd = new Map;
//# sourceMappingURL=GameSettingsDeviceRender.js.map
