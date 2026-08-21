"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AppUtil = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
BaseConfigController_1 = require("../BaseConfig/BaseConfigController");
NetworkDefine_1 = require("../NetworkDefine");
Platform_1 = require("../Platform/Platform");
LauncherLog_1 = require("../Util/LauncherLog");
PIONEER_APP_TAG = "Pioneer";
class AppUtil
{
    static SetWorldContext(e)
    {}
    static QuitGame(e = "")
    {
        Platform_1.Platform.IsPs5Platform() ? LauncherLog_1.LauncherLog.Error("Ps平台不允许主动退出") : Platform_1.Platform.IsCloudGameRunningHotPatch() ? cpp_1.KuroApplication.ExitWithCode(!1, e, 1) : cpp_1.KuroApplication.ExitWithReason(!1, e)
    }
    static QuitGameOnPatchSuccess(e = ""; t = !0)
    {
        var r;
        Platform_1.Platform.IsCloudGameRunningHotPatch() && (r = t ? 0 : 2, LauncherLog_1.LauncherLog.Info("[ExitCode] QuitGameOnPatchSuccess", ["reason", e], ["hasUpdate", t], ["exitCode", r]), cpp_1.KuroApplication.ExitWithCode(!1, e, r))
    }
    static GetNetworkConnectionType()
    {
        var e = cpp_1.KuroApplication.IniPlatformName();
        return "Android" !== e && "IOS" !== e && "OpenHarmony" !== e ? (LauncherLog_1.LauncherLog.Info("当前非安卓、鸿蒙、ios平台, 网络类型无法判断, 默认Ethernet", ["platform", e], ["networkType", NetworkDefine_1.ENetworkType.Ethernet]), NetworkDefine_1.ENetworkType.Ethernet) : UE.KuroLauncherLibrary.GetNetworkConnectionType()
    }
    static IsPioneerApp()
    {
        return BaseConfigController_1.BaseConfigController.GetPublicValue("AppTag") === PIONEER_APP_TAG
    }
    static GetAppVersion()
    {
        return UE.KuroLauncherLibrary.GetAppVersion()
    }
}
exports.AppUtil = AppUtil;
//# sourceMappingURL=AppUtil.js.map
