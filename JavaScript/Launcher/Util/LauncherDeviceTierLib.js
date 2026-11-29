"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LauncherDeviceTierLib = exports.LabelToTier = exports.TierToLabel = exports.ETier = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
BaseConfigController_1 = require("../BaseConfig/BaseConfigController");
BaseDefine_1 = require("../BaseConfig/BaseDefine");
Platform_1 = require("../Platform/Platform");
LauncherLog_1 = require("./LauncherLog");
LauncherStorageLib_1 = require("./LauncherStorageLib");
var ETier;

function TierToLabel(e)
{
    switch (e)
    {
        case ETier.UHD:
            return "UHD";
        case ETier.HD:
            return "HD";
        case ETier.SD:
            return "SD";
        default:
            ETier.None;
            return ""
    }
}

function LabelToTier(e)
{
    switch (e)
    {
        case "UHD":
            return ETier.UHD;
        case "HD":
            return ETier.HD;
        case "SD":
            return ETier.SD;
        default:
            return ETier.None
    }
}! function (e)
{
    e[e.None = 0] = "None";
    e[e.SD = 1] = "SD";
    e[e.HD = 2] = "HD";
    e[e.UHD = 3] = "UHD"
}(ETier = exports.ETier || (exports.ETier = {}));
exports.TierToLabel = TierToLabel;
exports.LabelToTier = LabelToTier;
const IOS_LOWEST_SCORE = 150;
IOS_MIDDLE_SCORE_MIN = 250;
IOS_MIDDLE_SCORE_MAX = 360;
IOS_HIGH_SCORE = 360;
IOS_VERY_HIGH_SCORE = 650;
class LauncherDeviceTierLib
{
    static GetCommandLineTier()
    {
        var e, r;
        return null === this.i7S && (this.i7S = ETier.None; e = UE.KismetSystemLibrary.GetCommandLine(); e = /(?:^|\s)-krqlv=(\S+)/i.exec(e)) && ((r = LabelToTier(e[1].toUpperCase())) !== ETier.None ? this.i7S = r : LauncherLog_1.LauncherLog.Warn("GetCommandLineTier-无法识别的档位参数", ["krqlv", e[1]]));
        this.i7S
    }
    static GetActiveTier()
    {
        var e, r;
        return Platform_1.Platform.IsWindowsPlatform() ? this.GetCommandLineTier() : !Platform_1.Platform.IsOpenHarmonyPlatform() && Platform_1.Platform.IsMobilePlatform() ? BaseConfigController_1.BaseConfigController.GetPublicValue("UseSDK") !== BaseDefine_1.USESDK ? (e = (r = this.GetCommandLineTier()) === ETier.None ? ETier.HD : r, LauncherLog_1.LauncherLog.Info("GetActiveTier-非SDK移动端确定资源档位", ["tier", TierToLabel(e)], ["source";
r === ETier.None ? "默认HD" : "命令行"]), e) : (r = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.ResourceQualityTier), LauncherLog_1.LauncherLog.Info("GetActiveTier-读取本地档位记录", ["saved", r ?? ETier.None]), void 0 === r ? ETier.None : r !== ETier.SD && r !== ETier.HD && r !== ETier.UHD ? (LauncherLog_1.LauncherLog.Warn("GetActiveTier-本地档位记录非法", ["saved", r]), ETier.None) : r) : ETier.None
    }
    static GetHighestSupportTier()
    {
        var e = this.GetDeviceSupportTiers();
        if (0 === e.length) return this.GetRecommendedTier();
        let r = e[0];
        for (const t of e) t > r && (r = t);
        return r
    }
    static GetDeviceSupportTiers()
    {
        switch (this.j3S())
        {
            case 0:
            case 5:
                return [ETier.SD];
            default:
                return [ETier.SD, ETier.HD]
        }
    }
    static GetRecommendedTier()
    {
        switch (this.j3S())
        {
            case 0:
            case 1:
            case 5:
            case 6:
            case 10:
            case 11:
                return ETier.SD;
            case 2:
            case 3:
            case 4:
            case 7:
            case 8:
            case 9:
            case 12:
            case 13:
                return ETier.HD;
            case 14:
            case 15:
                return ETier.UHD;
            default:
                return ETier.None
        }
    }
    static j3S()
    {
        var e = cpp_1.KuroApplication.IniPlatformName();
        return "IOS" === e ? this.$3S() : "Android" === e ? this.W3S() : "Windows" === e ? this.K3S() : 16
    }
    static $3S()
    {
        var e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetDeviceProfileDeviceScore();
        let r = 1;
        return e < IOS_LOWEST_SCORE ? r = 0 : e > IOS_MIDDLE_SCORE_MIN && e < IOS_MIDDLE_SCORE_MAX ? r = 2 : e >= IOS_HIGH_SCORE && e < IOS_VERY_HIGH_SCORE ? r = 3 : e >= IOS_VERY_HIGH_SCORE && (r = 4);
        r = UE.KuroStaticLibrary.IsLowMemoryDevice() ? 0 : r
    }
    static W3S()
    {
        switch (UE.KuroRenderingRuntimeBPPluginBPLibrary.GetDeviceProfileBaseProfileName())
        {
            case "Android_Lowest":
                return 5;
            case "Android_Low":
                return 6;
            case "Android_Mid":
                return 7;
            case "Android_High":
                return 8;
            case "Android_VeryHigh":
                return 9;
            default:
                return 6
        }
    }
    static K3S()
    {
        switch (UE.KuroRenderingRuntimeBPPluginBPLibrary.GetDeviceProfileBaseProfileName())
        {
            case "Windows_Lowest":
                return 10;
            case "Windows_Low":
                return 11;
            case "Windows_Mid":
                return 12;
            case "Windows_High":
                return 13;
            case "Windows_VeryHigh":
                return 14;
            case "Windows_Highest":
                return 15;
            case "Windows":
                return 13;
            default:
                return 12
        }
    }
}(exports.LauncherDeviceTierLib = LauncherDeviceTierLib).i7S = null;
//# sourceMappingURL=LauncherDeviceTierLib.js.map
