"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityRecommendConfig = void 0;
const ActivityRecommendAll_1 = require("../../../Core/Define/ConfigQuery/ActivityRecommendAll");
ActivityRecommendByActivityGroup_1 = require("../../../Core/Define/ConfigQuery/ActivityRecommendByActivityGroup");
ActivityRecommendById_1 = require("../../../Core/Define/ConfigQuery/ActivityRecommendById");
ActivityRecommendCurrentById_1 = require("../../../Core/Define/ConfigQuery/ActivityRecommendCurrentById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
ActivityRecommendDefine_1 = require("./ActivityRecommendDefine");
class ActivityRecommendConfig extends ConfigBase_1.ConfigBase
{
    GetRecommend(e)
    {
        return ActivityRecommendById_1.configActivityRecommendById.GetConfig(e)
    }
    GetRecommendByType(i)
    {
        return (ActivityRecommendAll_1.configActivityRecommendAll.GetConfigList() ?? []).filter(e => e.Type === i)
    }
    GetRecommendListByGroup(e)
    {
        return ActivityRecommendByActivityGroup_1.configActivityRecommendByActivityGroup.GetConfigList(e) ?? []
    }
    GetCurrentGroupId()
    {
        return ActivityRecommendCurrentById_1.configActivityRecommendCurrentById.GetConfig(ActivityRecommendDefine_1.CURRENT_ACTIVITY_RECOMMEND_CURRENT_ID)?.ActivityGroup ?? 0
    }
    GetCurrentRecord(e)
    {
        return ActivityRecommendCurrentById_1.configActivityRecommendCurrentById.GetConfig(e)
    }
}
exports.ActivityRecommendConfig = ActivityRecommendConfig;
//# sourceMappingURL=ActivityRecommendConfig.js.map
