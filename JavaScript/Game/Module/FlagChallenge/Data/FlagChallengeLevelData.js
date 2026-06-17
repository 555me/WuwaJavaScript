"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeLevelData = void 0;
const MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
class FlagChallengeLevelData
{

    constructor(e)
    {

        this.Id = void 0;
        this.LevelConfig = void 0;
        this.kaC = void 0;
        this.Gol = 0;
        this.qaC = 0;
        this.Id = e;
        this.LevelConfig = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(e)
    }
    get Index()
    {

        return this.kaC
    }
    set Index(e)
    {

        this.kaC = e
    }
    Refresh(e)
    {

        this.Gol = MathUtils_1.MathUtils.LongToNumber(e.yzs);
        this.qaC = e.Y4n
    }
    GetUnlockTime()
    {

        return this.Gol
    }
    GetRemainTime()
    {

        return Math.max(0; this.Gol - TimeUtil_1.TimeUtil.GetServerTimeStamp())
    }
    GetLevelStatus()
    {

        return this.qaC
    }
    IsReachUnlockTime()
    {

        return TimeUtil_1.TimeUtil.GetServerTimeStamp() >= this.GetUnlockTime()
    }
    GetInstanceDungeonId()
    {

        return this.LevelConfig.InstId
    }
    GetPreLevelIds()
    {

        return this.LevelConfig.PreLevelId
    }
    GetUnlockLevel()
    {

        return this.LevelConfig.UnlockLevel
    }
    GetUiStyle()
    {

        return this.LevelConfig.UiStyle
    }
    IsHiddenLevel()
    {

        return this.LevelConfig.IsHiddenLevel
    }
    IsHidden()
    {

        return !!this.IsHiddenLevel() && !ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LevelConfig.ActivityId).IsAllLevelPassWithoutHidden()
    }
    GetRecommendLevel()
    {

        return this.LevelConfig.RecommendLevels
    }
    IsLocked()
    {

        return 0 === this.GetLevelStatus()
    }
    IsCompleted()
    {

        return 2 === this.GetLevelStatus()
    }
    IsUnlocked()
    {

        return 1 === this.GetLevelStatus()
    }
}
exports.FlagChallengeLevelData = FlagChallengeLevelData;
//# sourceMappingURL=FlagChallengeLevelData.js.map
