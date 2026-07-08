"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateConfig = void 0;
const GachaAccumulateById_1 = require("../../../Core/Define/ConfigQuery/GachaAccumulateById");
SelectRoleItemPerformanceById_1 = require("../../../Core/Define/ConfigQuery/SelectRoleItemPerformanceById");
SelectRolePerformanceById_1 = require("../../../Core/Define/ConfigQuery/SelectRolePerformanceById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class GachaAccumulateConfig extends ConfigBase_1.ConfigBase
{
    GetGachaAccumulateConfig(e)
    {
        return GachaAccumulateById_1.configGachaAccumulateById.GetConfig(e)
    }
    GetGachaAccumulateTipsPrefabPath(e)
    {
        return GachaAccumulateById_1.configGachaAccumulateById.GetConfig(e).TipsPrefabPath
    }
    GetGachaAccumulatePrefabPath(e)
    {
        return GachaAccumulateById_1.configGachaAccumulateById.GetConfig(e).GachaAccumulatePrefabPath
    }
    GetShowType(e)
    {
        return GachaAccumulateById_1.configGachaAccumulateById.GetConfig(e)?.ShowType ?? 0
    }
    GetHelpId(e)
    {
        return GachaAccumulateById_1.configGachaAccumulateById.GetConfig(e)?.HelpId ?? 0
    }
    GetSelectRolePerformanceConfig(e)
    {
        return SelectRolePerformanceById_1.configSelectRolePerformanceById.GetConfig(e)
    }
    GetSelectRoleItemPerformance(e)
    {
        return SelectRoleItemPerformanceById_1.configSelectRoleItemPerformanceById.GetConfig(e)
    }
}
exports.GachaAccumulateConfig = GachaAccumulateConfig;
//# sourceMappingURL=GachaAccumulateConfig.js.map
