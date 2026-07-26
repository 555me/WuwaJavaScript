"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FloroRanchConfig = void 0;
const Log_1 = require("../../../Core/Common/Log");
FloroRanchActionById_1 = require("../../../Core/Define/ConfigQuery/FloroRanchActionById");
FloroRanchActivityById_1 = require("../../../Core/Define/ConfigQuery/FloroRanchActivityById");
FloroRanchAudioAll_1 = require("../../../Core/Define/ConfigQuery/FloroRanchAudioAll");
FloroRanchBuffById_1 = require("../../../Core/Define/ConfigQuery/FloroRanchBuffById");
FloroRanchCardAll_1 = require("../../../Core/Define/ConfigQuery/FloroRanchCardAll");
FloroRanchCardById_1 = require("../../../Core/Define/ConfigQuery/FloroRanchCardById");
FloroRanchCardGroupAll_1 = require("../../../Core/Define/ConfigQuery/FloroRanchCardGroupAll");
FloroRanchCurrencyAll_1 = require("../../../Core/Define/ConfigQuery/FloroRanchCurrencyAll");
FloroRanchFilterTypeAll_1 = require("../../../Core/Define/ConfigQuery/FloroRanchFilterTypeAll");
FloroRanchInsByActivityId_1 = require("../../../Core/Define/ConfigQuery/FloroRanchInsByActivityId");
FloroRanchRaceAll_1 = require("../../../Core/Define/ConfigQuery/FloroRanchRaceAll");
FloroRanchRaceById_1 = require("../../../Core/Define/ConfigQuery/FloroRanchRaceById");
FloroRanchRarityAll_1 = require("../../../Core/Define/ConfigQuery/FloroRanchRarityAll");
FloroRanchRewardByActivityId_1 = require("../../../Core/Define/ConfigQuery/FloroRanchRewardByActivityId");
FloroRanchSkillAll_1 = require("../../../Core/Define/ConfigQuery/FloroRanchSkillAll");
FloroRanchSkillById_1 = require("../../../Core/Define/ConfigQuery/FloroRanchSkillById");
FloroRanchSubInsById_1 = require("../../../Core/Define/ConfigQuery/FloroRanchSubInsById");
FloroRanchTagById_1 = require("../../../Core/Define/ConfigQuery/FloroRanchTagById");
FloroRanchTaskByActivityId_1 = require("../../../Core/Define/ConfigQuery/FloroRanchTaskByActivityId");
FloroRanchTaskTabAll_1 = require("../../../Core/Define/ConfigQuery/FloroRanchTaskTabAll");
FloroRanchTechByActivityId_1 = require("../../../Core/Define/ConfigQuery/FloroRanchTechByActivityId");
FloroRanchTerrainAll_1 = require("../../../Core/Define/ConfigQuery/FloroRanchTerrainAll");
FloroRanchToyAll_1 = require("../../../Core/Define/ConfigQuery/FloroRanchToyAll");
FloroRanchToyById_1 = require("../../../Core/Define/ConfigQuery/FloroRanchToyById");
FloroRanchWeeklyChoiceById_1 = require("../../../Core/Define/ConfigQuery/FloroRanchWeeklyChoiceById");
FloroRanchWeeklyEventById_1 = require("../../../Core/Define/ConfigQuery/FloroRanchWeeklyEventById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class FloroRanchConfig extends ConfigBase_1.ConfigBase
{
    GetFloroRanchActivityConfig(o)
    {
        var r = FloroRanchActivityById_1.configFloroRanchActivityById.GetConfig(o);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchActivity表无效id", ["activityId", o])
    }
    GetFloroRanchDungeonConfigList(o)
    {
        var r = FloroRanchInsByActivityId_1.configFloroRanchInsByActivityId.GetConfigList(o);
        return void 0 === r ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchIns表 无效activityId", ["activityId", o]), []) : r
    }
    GetFloroRanchSubDungeonConfig(o)
    {
        var r = FloroRanchSubInsById_1.configFloroRanchSubInsById.GetConfig(o);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchSubIns表无效id", ["id", o])
    }
    GetFloroRanchRarityConfigList()
    {
        var o = FloroRanchRarityAll_1.configFloroRanchRarityAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchRarity表获取失败"), []) : o
    }
    GetFloroRanchRaceConfig(o)
    {
        var r = FloroRanchRaceById_1.configFloroRanchRaceById.GetConfig(o);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 79, "FloroRanchRace表无效id", ["id", o])
    }
    GetFloroRanchRaceConfigList()
    {
        var o = FloroRanchRaceAll_1.configFloroRanchRaceAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchRace表获取失败"), []) : o
    }
    GetFloroRanchCardConfig(o)
    {
        var r = FloroRanchCardById_1.configFloroRanchCardById.GetConfig(o);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 79, "FloroRanchCard表无效id", ["id", o])
    }
    GetFloroRanchCardConfigList()
    {
        var o = FloroRanchCardAll_1.configFloroRanchCardAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchCard表获取失败"), []) : o
    }
    GetFloroRanchToyConfig(o)
    {
        var r = FloroRanchToyById_1.configFloroRanchToyById.GetConfig(o);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 79, "FloroRanchToy表无效id", ["id", o])
    }
    GetFloroRanchToyConfigList()
    {
        var o = FloroRanchToyAll_1.configFloroRanchToyAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchToy表获取失败"), []) : o
    }
    GetFloroRanchTerrainConfigList()
    {
        var o = FloroRanchTerrainAll_1.configFloroRanchTerrainAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchTerrain表获取失败"), []) : o
    }
    GetFloroRanchSkillConfig(o)
    {
        var r = FloroRanchSkillById_1.configFloroRanchSkillById.GetConfig(o);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 79, "FloroRanchSkill表无效id", ["id", o])
    }
    GetFloroRanchSkillConfigList()
    {
        var o = FloroRanchSkillAll_1.configFloroRanchSkillAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchSkill表获取失败"), []) : o
    }
    GetFloroRanchTechnologyConfigList(o)
    {
        var r = FloroRanchTechByActivityId_1.configFloroRanchTechByActivityId.GetConfigList(o);
        return void 0 === r ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchTech表无效activityId", ["activityId", o]), []) : r
    }
    GetFloroRanchTaskConfigList(o)
    {
        var r = FloroRanchTaskByActivityId_1.configFloroRanchTaskByActivityId.GetConfigList(o);
        return void 0 === r ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchTask表无效activityId", ["activityId", o]), []) : r
    }
    GetFloroRanchRewardConfigList(o)
    {
        var r = FloroRanchRewardByActivityId_1.configFloroRanchRewardByActivityId.GetConfigList(o);
        return void 0 === r ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchReward表无效activityId", ["activityId", o]), []) : r
    }
    GetFloroRanchFilterTypeConfigList()
    {
        var o = FloroRanchFilterTypeAll_1.configFloroRanchFilterTypeAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 79, "FloroRanchFilterType表获取失败"), []) : o
    }
    GetFloroRanchCardGroupConfigList()
    {
        var o = FloroRanchCardGroupAll_1.configFloroRanchCardGroupAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchCardGroup表获取失败"), []) : o
    }
    GetFloroRanchCurrencyConfigList()
    {
        var o = FloroRanchCurrencyAll_1.configFloroRanchCurrencyAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 79, "FloroRanchCurrency表获取失败"), []) : o
    }
    GetFloroRanchBuffById(o)
    {
        var r = FloroRanchBuffById_1.configFloroRanchBuffById.GetConfig(o);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 79, "FloroRanchBuff表无效id", ["id", o])
    }
    GetFloroRanchWeeklyEventById(o)
    {
        var r = FloroRanchWeeklyEventById_1.configFloroRanchWeeklyEventById.GetConfig(o);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 79, "FloroRanchWeeklyEvent表获取失败", ["id", o])
    }
    GetFloroRanchWeeklyChoiceById(o)
    {
        var r = FloroRanchWeeklyChoiceById_1.configFloroRanchWeeklyChoiceById.GetConfig(o);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 79, "FloroRanchWeeklyChoice表获取失败", ["id", o])
    }
    GetFloroRanchAudioConfigList()
    {
        var o = FloroRanchAudioAll_1.configFloroRanchAudioAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchAudio表获取失败"), []) : o
    }
    GetFloroRanchTaskTabConfigList()
    {
        var o = FloroRanchTaskTabAll_1.configFloroRanchTaskTabAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 72, "FloroRanchTaskTab表获取失败"), []) : o
    }
    GetFloroRanchTagConfig(o)
    {
        var r = FloroRanchTagById_1.configFloroRanchTagById.GetConfig(o);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchTag表无效tagId", ["tagId", o])
    }
    GetFloroRanchActionConfig(o)
    {
        var r = FloroRanchActionById_1.configFloroRanchActionById.GetConfig(o);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchAction表无效actionId", ["actionId", o])
    }
}
exports.FloroRanchConfig = FloroRanchConfig;
//# sourceMappingURL=FloroRanchConfig.js.map
