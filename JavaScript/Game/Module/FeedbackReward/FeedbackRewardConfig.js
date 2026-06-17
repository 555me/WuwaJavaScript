"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FeedbackRewardConfig = void 0;
const GivebackScoreRewardAll_1 = require("../../../Core/Define/ConfigQuery/GivebackScoreRewardAll");
GivebackScoreRewardById_1 = require("../../../Core/Define/ConfigQuery/GivebackScoreRewardById");
GivebackTaskAll_1 = require("../../../Core/Define/ConfigQuery/GivebackTaskAll");
GivebackTaskByTaskId_1 = require("../../../Core/Define/ConfigQuery/GivebackTaskByTaskId");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class FeedbackRewardConfig extends ConfigBase_1.ConfigBase
{

    GetGivebackScoreRewardById(e)
    {

        return GivebackScoreRewardById_1.configGivebackScoreRewardById.GetConfig(e)
    }
    GetGivebackScoreRewardAll()
    {

        return GivebackScoreRewardAll_1.configGivebackScoreRewardAll.GetConfigList()
    }
    GetGivebackTaskById(e)
    {

        return GivebackTaskByTaskId_1.configGivebackTaskByTaskId.GetConfig(e)
    }
    GetGivebackTaskAll()
    {

        return GivebackTaskAll_1.configGivebackTaskAll.GetConfigList()
    }
}
exports.FeedbackRewardConfig = FeedbackRewardConfig;
//# sourceMappingURL=FeedbackRewardConfig.js.map
