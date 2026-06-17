"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorConfig = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    AtmosphereLevelAll_1 = require("../../../../../Core/Define/ConfigQuery/AtmosphereLevelAll"),
    AtmosphereLevelById_1 = require("../../../../../Core/Define/ConfigQuery/AtmosphereLevelById"),
    BookItemById_1 = require("../../../../../Core/Define/ConfigQuery/BookItemById"),
    BrochureByActivityIdAndType_1 = require("../../../../../Core/Define/ConfigQuery/BrochureByActivityIdAndType"),
    BrochureById_1 = require("../../../../../Core/Define/ConfigQuery/BrochureById"),
    ConditionById_1 = require("../../../../../Core/Define/ConfigQuery/ConditionById"),
    ExhibitPhantomByBodyType_1 = require("../../../../../Core/Define/ConfigQuery/ExhibitPhantomByBodyType"),
    SpringFestivalByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/SpringFestivalByActivityId"),
    SpringFestivalMainTaskAll_1 = require("../../../../../Core/Define/ConfigQuery/SpringFestivalMainTaskAll"),
    SpringFestivalMainTaskById_1 = require("../../../../../Core/Define/ConfigQuery/SpringFestivalMainTaskById"),
    SpringFestivalMainTaskByQuestId_1 = require(
        "../../../../../Core/Define/ConfigQuery/SpringFestivalMainTaskByQuestId"),
    SpringFestivalRewardByActivityId_1 = require(
        "../../../../../Core/Define/ConfigQuery/SpringFestivalRewardByActivityId"),
    SpringFestivalRewardById_1 = require("../../../../../Core/Define/ConfigQuery/SpringFestivalRewardById"),
    SpringFestivalRewardTabByActivityId_1 = require(
        "../../../../../Core/Define/ConfigQuery/SpringFestivalRewardTabByActivityId"),
    SpringFestivalRewardTabById_1 = require("../../../../../Core/Define/ConfigQuery/SpringFestivalRewardTabById"),
    SpringFestivalScoreRewardByActivityId_1 = require(
        "../../../../../Core/Define/ConfigQuery/SpringFestivalScoreRewardByActivityId"),
    SpringFestivalScoreRewardById_1 = require("../../../../../Core/Define/ConfigQuery/SpringFestivalScoreRewardById"),
    SpringFestivalSkipEntryById_1 = require("../../../../../Core/Define/ConfigQuery/SpringFestivalSkipEntryById"),
    SpringFestivalSubTaskAll_1 = require("../../../../../Core/Define/ConfigQuery/SpringFestivalSubTaskAll"),
    SpringFestivalSubTaskByQuestId_1 = require("../../../../../Core/Define/ConfigQuery/SpringFestivalSubTaskByQuestId"),
    SpringFestivalUnlockById_1 = require("../../../../../Core/Define/ConfigQuery/SpringFestivalUnlockById"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager");
class SpringManorConfig extends ConfigBase_1.ConfigBase {
    GetActivityConfigByActivityId(e) {
        return SpringFestivalByActivityId_1.configSpringFestivalByActivityId.GetConfig(e)
    }
    GetWorldTeleportId() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("Spring26WorldTeleportId")
    }
    GetMainTaskConfigById(e) {
        return SpringFestivalMainTaskById_1.configSpringFestivalMainTaskById.GetConfig(e)
    }
    GetMainTaskConfigByQuestId(e) {
        return SpringFestivalMainTaskByQuestId_1.configSpringFestivalMainTaskByQuestId.GetConfig(e)
    }
    GetAllMainTaskConfig() {
        return SpringFestivalMainTaskAll_1.configSpringFestivalMainTaskAll.GetConfigList()
    }
    GetSubTaskConfigByQuestId(e) {
        return SpringFestivalSubTaskByQuestId_1.configSpringFestivalSubTaskByQuestId.GetConfig(e)
    }
    GetAllSubTaskConfig() {
        return SpringFestivalSubTaskAll_1.configSpringFestivalSubTaskAll.GetConfigList()
    }
    GetLevelConfigById(e) {
        return AtmosphereLevelById_1.configAtmosphereLevelById.GetConfig(e)
    }
    GetLevelConfigByActivityId(r) {
        const i = [];
        return AtmosphereLevelAll_1.configAtmosphereLevelAll.GetConfigList()
            ?.forEach(e => {
                e.ActivityId === r && i.push(e)
            }), i
    }
    GetSkipEntryConfigById(e) {
        return SpringFestivalSkipEntryById_1.configSpringFestivalSkipEntryById.GetConfig(e)
    }
    GetRewardTaskConfigById(e) {
        return SpringFestivalRewardById_1.configSpringFestivalRewardById.GetConfig(e)
    }
    GetRewardTaskConfigByActivityId(e) {
        return SpringFestivalRewardByActivityId_1.configSpringFestivalRewardByActivityId.GetConfigList(e)
    }
    GetRewardTabConfigById(e) {
        return SpringFestivalRewardTabById_1.configSpringFestivalRewardTabById.GetConfig(e)
    }
    GetRewardTabConfigByActivityId(e) {
        return SpringFestivalRewardTabByActivityId_1.configSpringFestivalRewardTabByActivityId.GetConfigList(e)
    }
    GetScoreRewardConfigById(e) {
        return SpringFestivalScoreRewardById_1.configSpringFestivalScoreRewardById.GetConfig(e)
    }
    GetScoreRewardConfigListByActivityId(e) {
        return SpringFestivalScoreRewardByActivityId_1.configSpringFestivalScoreRewardByActivityId
            .GetConfigList(e)
    }
    GetMapIdByActivityId(e) {
        var e = this.GetActivityConfigByActivityId(e);
        return (e = e && e.InstanceId) ? ConfigManager_1.ConfigManager.InstanceDungeonConfig
            ?.GetInstanceMapConfigId(e) ?? 0 : 0
    }
    GetPhantomExtraConfigByBodySize(e) {
        var r = ExhibitPhantomByBodyType_1.configExhibitPhantomByBodyType.GetConfigList(e);
        return void 0 === r ? (Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 58,
            "PhantomExtraConfig Invalid size", ["size", e]), []) : r
    }
    GetFunctionConfigById(e) {
        return SpringFestivalUnlockById_1.configSpringFestivalUnlockById.GetConfig(e)
    }
    GetSpringManorBrochureByActivityAndType(e, r) {
        return BrochureByActivityIdAndType_1.configBrochureByActivityIdAndType.GetConfig(e, r)
    }
    GetSpringManorBookItemById(e) {
        return BookItemById_1.configBookItemById.GetConfig(e)
    }
    GetSpringManorBrochureById(e) {
        return BrochureById_1.configBrochureById.GetConfig(e)
    }
    GetRewardItem(e) {
        var r = [];
        if (e && 0 !== e) {
            e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e)
                ?.DropPreview;
            if (e)
                for (var [i, n] of e) {
                    i = [{
                        IncId: 0,
                        ItemId: i
                    }, n];
                    r.push(i)
                }
        }
        return r
    }
    GetConditionGroupQuestId(e) {
        e = ConditionById_1.configConditionById.GetConfig(e);
        return e ? Number(e.LimitParams.get("NewQuestId")) : 0
    }
    GetConditionGroupLevelPlayId(e) {
        e = ConditionById_1.configConditionById.GetConfig(e);
        return e ? Number(e.LimitParams.get("LevelPlayId")) : 0
    }
}
exports.SpringManorConfig = SpringManorConfig;
//# sourceMappingURL=SpringManorConfig.js.map
