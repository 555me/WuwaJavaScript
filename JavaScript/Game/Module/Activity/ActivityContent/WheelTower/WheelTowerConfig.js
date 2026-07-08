"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerConfig = void 0;
const NewTowerBossBuffById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerBossBuffById");
NewTowerBuffById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerBuffById");
NewTowerLevelByCycleId_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerLevelByCycleId");
NewTowerLevelById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerLevelById");
NewTowerMedalById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerMedalById");
NewTowerMedalByGroupId_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerMedalByGroupId");
NewTowerMedalBySeasonId_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerMedalBySeasonId");
NewTowerParamByCycleId_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerParamByCycleId");
NewTowerRoleAll_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerRoleAll");
NewTowerRoleById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerRoleById");
NewTowerScoreLevelById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerScoreLevelById");
NewTowerScoreLevelByLevel_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerScoreLevelByLevel");
NewTowerScoreRewardById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerScoreRewardById");
NewTowerScoreRewardByLevelId_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerScoreRewardByLevelId");
NewTowerSeasonAll_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerSeasonAll");
NewTowerSeasonAwardById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerSeasonAwardById");
NewTowerSeasonById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerSeasonById");
NewTowerSeasonSAwardById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerSeasonSAwardById");
NewTowerSeasonSAwardBySeasonId_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerSeasonSAwardBySeasonId");
NewTowerTagById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerTagById");
NewTowerTeamFeatureById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerTeamFeatureById");
NewTowerWaveById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerWaveById");
NewTowerWaveByLevel_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerWaveByLevel");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class WheelTowerConfig extends ConfigBase_1.ConfigBase
{
    GetTowerConfig(e)
    {
        return NewTowerParamByCycleId_1.configNewTowerParamByCycleId.GetConfig(e)
    }
    GetLevelConfigById(e)
    {
        return NewTowerLevelById_1.configNewTowerLevelById.GetConfig(e)
    }
    GetLevelConfigListByCycleId(e)
    {
        return NewTowerLevelByCycleId_1.configNewTowerLevelByCycleId.GetConfigList(e)
    }
    GetWaveConfigById(e)
    {
        return NewTowerWaveById_1.configNewTowerWaveById.GetConfig(e)
    }
    GetWaveConfigListByLevelId(e)
    {
        return NewTowerWaveByLevel_1.configNewTowerWaveByLevel.GetConfigList(e)
    }
    GetBossBuffConfigById(e)
    {
        return NewTowerBossBuffById_1.configNewTowerBossBuffById.GetConfig(e)
    }
    GetBuffConfigById(e)
    {
        return NewTowerBuffById_1.configNewTowerBuffById.GetConfig(e)
    }
    GetRewardConfigById(e)
    {
        return NewTowerScoreRewardById_1.configNewTowerScoreRewardById.GetConfig(e)
    }
    GetRewardConfigListByLevelId(e)
    {
        return NewTowerScoreRewardByLevelId_1.configNewTowerScoreRewardByLevelId.GetConfigList(e)
    }
    GetRoleConfigList()
    {
        return NewTowerRoleAll_1.configNewTowerRoleAll.GetConfigList()
    }
    GetRoleConfigByRoleId(e)
    {
        return NewTowerRoleById_1.configNewTowerRoleById.GetConfig(e)
    }
    GetTagConfigByTagId(e)
    {
        return NewTowerTagById_1.configNewTowerTagById.GetConfig(e)
    }
    GetBossBuffConfig(e)
    {
        return NewTowerBossBuffById_1.configNewTowerBossBuffById.GetConfig(e)
    }
    GetSeasonConfig(e)
    {
        return NewTowerSeasonById_1.configNewTowerSeasonById.GetConfig(e)
    }
    GetSeasonScoreItemId(e)
    {
        return this.GetSeasonConfig(e)?.ScoreItem ?? 0
    }
    GetAllSeasonConfigs()
    {
        return NewTowerSeasonAll_1.configNewTowerSeasonAll.GetConfigList()
    }
    GetSeasonTaskRewardConfig(e)
    {
        return NewTowerSeasonAwardById_1.configNewTowerSeasonAwardById.GetConfig(e)
    }
    GetSeasonScoreRewardConfig(e)
    {
        return NewTowerSeasonSAwardById_1.configNewTowerSeasonSAwardById.GetConfig(e)
    }
    GetSeasonScoreRewardConfigList(e)
    {
        return NewTowerSeasonSAwardBySeasonId_1.configNewTowerSeasonSAwardBySeasonId.GetConfigList(e)
    }
    GetTeamFeatureConfig(e)
    {
        return NewTowerTeamFeatureById_1.configNewTowerTeamFeatureById.GetConfig(e)
    }
    GetScoreLevelConfigByLevel(e)
    {
        return NewTowerScoreLevelByLevel_1.configNewTowerScoreLevelByLevel.GetConfig(e)
    }
    GetScoreLevelConfigById(e)
    {
        return NewTowerScoreLevelById_1.configNewTowerScoreLevelById.GetConfig(e)
    }
    GetMedalConfigById(e)
    {
        return NewTowerMedalById_1.configNewTowerMedalById.GetConfig(e)
    }
    GetMedalConfigListByGroupId(e)
    {
        return NewTowerMedalByGroupId_1.configNewTowerMedalByGroupId.GetConfigList(e)
    }
    GetMedalConfigListBySeasonId(e)
    {
        return NewTowerMedalBySeasonId_1.configNewTowerMedalBySeasonId.GetConfigList(e)
    }
}
exports.WheelTowerConfig = WheelTowerConfig;
//# sourceMappingURL=WheelTowerConfig.js.map
