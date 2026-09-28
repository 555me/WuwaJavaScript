"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpConfig = void 0;
const TotalTopUpRewardAll_1 = require("../../../../../Core/Define/ConfigQuery/TotalTopUpRewardAll");
TotalTopUpRewardById_1 = require("../../../../../Core/Define/ConfigQuery/TotalTopUpRewardById");
TotalTopUpRoleViewConfigByItemId_1 = require("../../../../../Core/Define/ConfigQuery/TotalTopUpRoleViewConfigByItemId");
TotalTopUpRotationByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/TotalTopUpRotationByActivityId");
TotalTopUpViewConfigByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/TotalTopUpViewConfigByActivityId");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class TotalTopUpConfig extends ConfigBase_1.ConfigBase
{
    GetRewardConfigById(o)
    {
        return TotalTopUpRewardById_1.configTotalTopUpRewardById.GetConfig(o)
    }
    GetAllRewardConfigs()
    {
        return TotalTopUpRewardAll_1.configTotalTopUpRewardAll.GetConfigList()
    }
    GetTotalUpScoreIcon(o)
    {
        o = TotalTopUpViewConfigByActivityId_1.configTotalTopUpViewConfigByActivityId.GetConfig(o);
        if (void 0 !== o) return o.ScoreIcon
    }
    GetRoleViewConfigByRoleIdOrItemId(o)
    {
        return TotalTopUpRoleViewConfigByItemId_1.configTotalTopUpRoleViewConfigByItemId.GetConfig(o)
    }
    GetViewConfigByActivityId(o)
    {
        return TotalTopUpViewConfigByActivityId_1.configTotalTopUpViewConfigByActivityId.GetConfig(o)
    }
    GetRotationListByActivityId(o)
    {
        return TotalTopUpRotationByActivityId_1.configTotalTopUpRotationByActivityId.GetConfigList(o)
    }
}
exports.TotalTopUpConfig = TotalTopUpConfig;
//# sourceMappingURL=TotalTopUpConfig.js.map
