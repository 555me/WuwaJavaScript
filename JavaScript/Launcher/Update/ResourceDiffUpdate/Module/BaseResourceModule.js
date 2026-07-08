"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseResourceModule = void 0;
const LauncherLog_1 = require("../../../Util/LauncherLog");
LauncherStorageLib_1 = require("../../../Util/LauncherStorageLib");
class BaseResourceModule
{
    DegradeToMinPack()
    {
        LauncherLog_1.LauncherLog.Info("Optional package 玩家执行了资源清理，包体选择记录退化为精简包"), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType, 2)
    }
}
exports.BaseResourceModule = BaseResourceModule;
//# sourceMappingURL=BaseResourceModule.js.map
