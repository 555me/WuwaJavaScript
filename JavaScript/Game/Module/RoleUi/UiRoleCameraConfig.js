"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiRoleCameraConfig = void 0;
const Log_1 = require("../../../Core/Common/Log");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
class UiRoleCameraConfig extends ConfigBase_1.ConfigBase
{
    GetRoleCameraConfig(e)
    {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(19, e)
    }
    GetRoleCameraConfigBySkin(e, a)
    {
        return this.GetRoleCameraConfig(this.IUS(e, a))
    }
    IUS(e, a)
    {
        var r;
        return a <= 0 || void 0 === (r = (ConfigManager_1.ConfigManager.SkinConfig?.GetRoleSkinConfig(a)?.UiCameraSettingOverrides)?.get(e)) ? e : (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCamera", 99, "相机配置按皮肤替换", ["皮肤Id", a], ["原配置行", e], ["替换为", r]), r)
    }
    GetDefaultRoleCameraConfig()
    {
        return this.GetRoleCameraConfig("默认")
    }
    GetRoleCameraOffsetConfig(e)
    {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(20, e)
    }
}
exports.UiRoleCameraConfig = UiRoleCameraConfig;
//# sourceMappingURL=UiRoleCameraConfig.js.map
