"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WeeklyActivityRewardAdapter = exports.DailyActivityRewardAdapter = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
WeeklyChallengeController_1 = require("../WeeklyChallenge/WeeklyChallengeController");
class DailyActivityRewardAdapter
{

    constructor()
    {

        this.GetCanRewardIdList = () => ModelManager_1.ModelManager.DailyActivityModel.GetCanRewardIdList();
        this.RequestReward = (e, r) =>
        {

            ControllerHolder_1.ControllerHolder.DailyActivityController.RequestDailyActivityReward(e, r)
        };
        this.GetRewardById = e => ModelManager_1.ModelManager.DailyActivityModel.GetActivityRewardById(e)
    }
    get CurrentValue()
    {

        return ModelManager_1.ModelManager.DailyActivityModel.ActivityValue
    }
    get MaxValue()
    {

        return ModelManager_1.ModelManager.DailyActivityModel.ActivityMaxValue
    }
    get GoalMap()
    {

        return ModelManager_1.ModelManager.DailyActivityModel.DailyActivityGoalMap
    }
}
exports.DailyActivityRewardAdapter = DailyActivityRewardAdapter;
class WeeklyActivityRewardAdapter
{

    constructor()
    {

        this.GetCanRewardIdList = () => ModelManager_1.ModelManager.WeeklyChallengeModel.GetCanRewardIdList();
        this.RequestReward = (e, r) =>
        {

            WeeklyChallengeController_1.WeeklyChallengeController.RequestWeeklyFrameworkScoreReward(e), r()
        };
        this.GetRewardById = e => ModelManager_1.ModelManager.WeeklyChallengeModel.GetRewardById(e)
    }
    get CurrentValue()
    {

        return ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyCurrentScore
    }
    get MaxValue()
    {

        return ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyMaxScore
    }
    get GoalMap()
    {

        return ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyGoalMap
    }
}
exports.WeeklyActivityRewardAdapter = WeeklyActivityRewardAdapter;
//# sourceMappingURL=RewardPanelAdapter.js.map
