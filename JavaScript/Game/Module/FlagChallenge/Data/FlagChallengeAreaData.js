"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeAreaData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
class FlagChallengeAreaData
{

    constructor(e, t)
    {

        this.ActivityId = void 0;
        this.Id = void 0;
        this.Config = void 0;
        this.Id = e;
        this.ActivityId = t;
        this.Config = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetAreaConfig(e)
    }
    GetLevelId()
    {

        return this.Config.LevelId
    }
    GetStrongholds()
    {

        return this.Config.Strongholds
    }
    GetRecommendLevel()
    {

        return this.Config.RecommendLevels
    }
    GetAreaItemPos()
    {

        return this.Config.UiPos
    }
}
exports.FlagChallengeAreaData = FlagChallengeAreaData;
//# sourceMappingURL=FlagChallengeAreaData.js.map
