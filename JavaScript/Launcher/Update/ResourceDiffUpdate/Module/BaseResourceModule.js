"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseResourceModule = void 0;
const Platform_1 = require("../../../Platform/Platform");
LauncherLog_1 = require("../../../Util/LauncherLog");
LauncherPackageStateLib_1 = require("../../../Util/LauncherPackageStateLib");
class BaseResourceModule
{
    DegradeToMinPack(e)
    {
        LauncherLog_1.LauncherLog.Info("Optional package 玩家执行了资源清理，包体选择记录退化为精简包"), LauncherPackageStateLib_1.LauncherPackageStateLib.SetSavedPackageType(e, 2) || LauncherLog_1.LauncherLog.Error("Optional package 包体选择记录退化失败"), Platform_1.Platform.IsWindowsOnlyPlatform() && !LauncherPackageStateLib_1.LauncherPackageStateLib.SetPackageType(e, 2) && LauncherLog_1.LauncherLog.Error("Optional package 同步启动器包体类型失败")
    }
}
exports.BaseResourceModule = BaseResourceModule;
//# sourceMappingURL=BaseResourceModule.js.map
