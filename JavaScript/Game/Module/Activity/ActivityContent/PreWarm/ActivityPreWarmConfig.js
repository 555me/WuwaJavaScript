"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityPreWarmConfig = void 0;
const PreHeatTaskActivityById_1 = require("../../../../../Core/Define/ConfigQuery/PreHeatTaskActivityById");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class ActivityPreWarmConfig extends ConfigBase_1.ConfigBase
{

    GetPreWarmConfig(e)
    {

        return PreHeatTaskActivityById_1.configPreHeatTaskActivityById.GetConfig(e)
    }
}
exports.ActivityPreWarmConfig = ActivityPreWarmConfig;
//# sourceMappingURL=ActivityPreWarmConfig.js.map
