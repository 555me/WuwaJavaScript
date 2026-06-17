"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ImmersiveMouseConfig = void 0;
const ImmersiveMouseAll_1 = require("../../../Core/Define/ConfigQuery/ImmersiveMouseAll");
ImmersiveMouseByViewName_1 = require("../../../Core/Define/ConfigQuery/ImmersiveMouseByViewName");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class ImmersiveMouseConfig extends ConfigBase_1.ConfigBase
{

    GetAllImmersiveMouseViewConfig()
    {

        return ImmersiveMouseAll_1.configImmersiveMouseAll.GetConfigList()
    }
    GetImmersiveMouseViewConfigByViewName(e)
    {

        return ImmersiveMouseByViewName_1.configImmersiveMouseByViewName.GetConfig(e)
    }
}
exports.ImmersiveMouseConfig = ImmersiveMouseConfig;
//# sourceMappingURL=ImmersiveMouseConfig.js.map
