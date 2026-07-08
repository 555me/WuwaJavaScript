"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityConfig = void 0;
const ActivityById_1 = require("../../../Core/Define/ConfigQuery/ActivityById");
ActivityFilterAll_1 = require("../../../Core/Define/ConfigQuery/ActivityFilterAll");
ActivityFilterById_1 = require("../../../Core/Define/ConfigQuery/ActivityFilterById");
ActivityPermanentFilterAll_1 = require("../../../Core/Define/ConfigQuery/ActivityPermanentFilterAll");
ActivitySplitPakAll_1 = require("../../../Core/Define/ConfigQuery/ActivitySplitPakAll");
ActivityTimeShowById_1 = require("../../../Core/Define/ConfigQuery/ActivityTimeShowById");
ActivityTitleTagsById_1 = require("../../../Core/Define/ConfigQuery/ActivityTitleTagsById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class ActivityConfig extends ConfigBase_1.ConfigBase
{
    GetActivityConfig(i)
    {
        return ActivityById_1.configActivityById.GetConfig(i)
    }
    GetActivityFilter(i)
    {
        return ActivityFilterById_1.configActivityFilterById.GetConfig(i)
    }
    GetAllActivityFilter()
    {
        return ActivityFilterAll_1.configActivityFilterAll.GetConfigList()
    }
    GetAllActivityPermanentFilter()
    {
        return ActivityPermanentFilterAll_1.configActivityPermanentFilterAll.GetConfigList()
    }
    GetActivityTitleTags(i)
    {
        return ActivityTitleTagsById_1.configActivityTitleTagsById.GetConfig(i)
    }
    GetActivityTimeShow(i)
    {
        return ActivityTimeShowById_1.configActivityTimeShowById.GetConfig(i)
    }
    GetActivitySplitPakAll()
    {
        return ActivitySplitPakAll_1.configActivitySplitPakAll.GetConfigList()
    }
    GetActivityTypeStringMap()
    {
        var i = new Map;
        t = ActivitySplitPakAll_1.configActivitySplitPakAll.GetConfigList();
        if (t)
            for (const e of t) void 0 !== e.ActivityType && void 0 !== e.ActivityTypeString && i.set(e.ActivityType, e.ActivityTypeString);
        return i
    }
}
exports.ActivityConfig = ActivityConfig;
//# sourceMappingURL=ActivityConfig.js.map
