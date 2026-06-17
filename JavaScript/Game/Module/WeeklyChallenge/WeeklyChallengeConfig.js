"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WeeklyChallengeConfig = void 0;
const ActivityTabAll_1 = require("../../../Core/Define/ConfigQuery/ActivityTabAll");
ActivityTabByType_1 = require("../../../Core/Define/ConfigQuery/ActivityTabByType");
WeeklyFrameAwardAll_1 = require("../../../Core/Define/ConfigQuery/WeeklyFrameAwardAll");
WeeklyFrameAwardById_1 = require("../../../Core/Define/ConfigQuery/WeeklyFrameAwardById");
WeeklyFrameHelpById_1 = require("../../../Core/Define/ConfigQuery/WeeklyFrameHelpById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class WeeklyChallengeConfig extends ConfigBase_1.ConfigBase
{

    GetPlayConfigById(e)
    {

        return WeeklyFrameHelpById_1.configWeeklyFrameHelpById.GetConfig(e)
    }
    GetAllScoreRewardTasks()
    {

        return WeeklyFrameAwardAll_1.configWeeklyFrameAwardAll.GetConfigList()
    }
    GetScoreRewardTaskById(e)
    {

        return WeeklyFrameAwardById_1.configWeeklyFrameAwardById.GetConfig(e)
    }
    GetAllActivityTabConfigs()
    {

        return ActivityTabAll_1.configActivityTabAll.GetConfigList()
    }
    GetActivityTabByType(e)
    {

        return ActivityTabByType_1.configActivityTabByType.GetConfig(e)
    }
}
exports.WeeklyChallengeConfig = WeeklyChallengeConfig;
//# sourceMappingURL=WeeklyChallengeConfig.js.map
