"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegressConfig = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ConditionGroupById_1 = require("../../../../../Core/Define/ConfigQuery/ConditionGroupById"),
    GachaRoleDevelopInsByDungeonDetection_1 = require(
        "../../../../../Core/Define/ConfigQuery/GachaRoleDevelopInsByDungeonDetection"),
    GachaRoleDevelopInsById_1 = require("../../../../../Core/Define/ConfigQuery/GachaRoleDevelopInsById"),
    GachaRoleDevelopInsByRoleId_1 = require("../../../../../Core/Define/ConfigQuery/GachaRoleDevelopInsByRoleId"),
    RegressBaseByEntryType_1 = require("../../../../../Core/Define/ConfigQuery/RegressBaseByEntryType"),
    RegressBonusRewardByGrade_1 = require("../../../../../Core/Define/ConfigQuery/RegressBonusRewardByGrade"),
    RegressDisposableRewardById_1 = require("../../../../../Core/Define/ConfigQuery/RegressDisposableRewardById"),
    RegressDoubleDropByGrade_1 = require("../../../../../Core/Define/ConfigQuery/RegressDoubleDropByGrade"),
    RegressEntryByEntryType_1 = require("../../../../../Core/Define/ConfigQuery/RegressEntryByEntryType"),
    RegressInvestigationByInvestigationTypeAndIfGlobal_1 = require(
        "../../../../../Core/Define/ConfigQuery/RegressInvestigationByInvestigationTypeAndIfGlobal"),
    RegressQuestById_1 = require("../../../../../Core/Define/ConfigQuery/RegressQuestById"),
    RegressRecommendAll_1 = require("../../../../../Core/Define/ConfigQuery/RegressRecommendAll"),
    RegressRecommendByActivityGroup_1 = require(
        "../../../../../Core/Define/ConfigQuery/RegressRecommendByActivityGroup"),
    RegressRecommendById_1 = require("../../../../../Core/Define/ConfigQuery/RegressRecommendById"),
    RegressRecommendByType_1 = require("../../../../../Core/Define/ConfigQuery/RegressRecommendByType"),
    RegressSignRewardByGradeAndActivityId_1 = require(
        "../../../../../Core/Define/ConfigQuery/RegressSignRewardByGradeAndActivityId"),
    RegressTrialRoleAll_1 = require("../../../../../Core/Define/ConfigQuery/RegressTrialRoleAll"),
    RewardConfigById_1 = require("../../../../../Core/Define/ConfigQuery/RewardConfigById"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase"),
    LauncherNetworkDetectionController_1 = require(
        "../../../../../Launcher/NetworkDetection/LauncherNetworkDetectionController"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class ActivityRegressConfig extends ConfigBase_1.ConfigBase {
    GetRegressSignRewards(e, r) {
        var o = RegressSignRewardByGradeAndActivityId_1.configRegressSignRewardByGradeAndActivityId
            .GetConfigList(r, e),
            n = (void 0 === o && Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
                "回归活动->获取回流签到奖励配置失败,请检查配置表RegressSignReward", ["activityId:", e], ["grade:", r]), []);
        for (const i of o ?? []) 0 < i.Version && n.push(i);
        return n
    }
    GetRegressQuestionnaireConfig(e) {
        var r = LauncherNetworkDetectionController_1.LauncherNetworkDetectionController.IsGlobalPlayer(),
            o = RegressInvestigationByInvestigationTypeAndIfGlobal_1
            .configRegressInvestigationByInvestigationTypeAndIfGlobal.GetConfig(e, r);
        return void 0 === o && Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
            "回归活动->获取回流调查问卷配置失败,请检查配置表RegressInvestigation", ["type:", e], ["ifGlobal:", r]), o
    }
    GetRegressBaseConfigListByType(e) {
        var r;
        if (4 !== e) return void 0 === (r = RegressBaseByEntryType_1.configRegressBaseByEntryType.GetConfigList(
            Number(e))) && Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
            "[回流活动]ActivityRecallConfig.GetRecallBaseConfigByType->", [
                "获取回流基础配置失败,请检查配置表RegressBase: entryType:", e
            ]), r;
        Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
            "[回流活动]ActivityRecallConfig.GetRecallBaseConfigByType->", [
                "获取回流基础配置失败,请检查传入参数,请传入新角色1类型来获取配置，EntryType:", e
            ])
    }
    GetRewardConfig(e) {
        var r = RewardConfigById_1.configRewardConfigById.GetConfig(e);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
            "[回流活动]ActivityRecallConfig.GetRewardConfig->", [
                "获取回归奖励配置失败,请检查配置表奖励档次|RewardConfig: rewardGroupId:", e
            ])
    }
    GetRegressQuestConfig(e) {
        return RegressQuestById_1.configRegressQuestById.GetConfig(e)
    }
    GetRegressBonusRewardConfigList(e) {
        var r = [];
        for (const o of RegressBonusRewardByGrade_1.configRegressBonusRewardByGrade.GetConfigList(e) ?? []) 0 <
            o.Version && r.push(o);
        return r
    }
    GetRegressRoleEntryConfigTuple() {
        var e = this.GetSortedOpenRegressEntryConfigList();
        return [e[0], e[1]]
    }
    GetSortedOpenRegressEntryConfigList() {
        var e = this.GetRegressEntryConfigByType(3),
            e = Array.from(e);
        return e.sort((e, r) => {
            if (void 0 === e || void 0 === r) {
                const o = e ? 1 : 0,
                    n = r ? 1 : 0;
                return n - o
            }
            const o = ModelManager_1.ModelManager.ActivityRegressModel.CheckIfEntryOpen(e)[0] ? 1 : 0,
                n = ModelManager_1.ModelManager.ActivityRegressModel.CheckIfEntryOpen(r)[0] ? 1 : 0;
            return n === o ? e.Id - r.Id : n - o
        }), e
    }
    GetSortedOpenRegressBaseConfigList() {
        var e = [];
        for (const r of ModelManager_1.ModelManager.ActivityRegressModel.GetLastestRegressBaseConfigList(3))
            ModelManager_1.ModelManager.ActivityRegressModel.CheckIfEntryOpen(r)[0] && e.push(r);
        return e
    }
    GetRegressEntrySingleConfigByType(e) {
        return this.GetRegressEntryConfigByType(e)[0]
    }
    GetRegressEntryConfigByType(e) {
        if (4 === e) Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
            "[回流活动]ActivityRecallConfig.GetRegressEntryConfigByType->", [
                "获取回流配置失败,请检查传入参数,请传入新角色1类型来获取配置,RegressEntry:entryType:", e
            ]);
        else {
            var r = RegressEntryByEntryType_1.configRegressEntryByEntryType.GetConfigList(Number(e));
            if (void 0 !== r) return r;
            Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
                "[回流活动]ActivityRecallConfig.GetRegressEntryConfigByType->", [
                    "获取回流配置失败,请检查配置表RegressEntry: entryType:", e
                ])
        }
    }
    GetUnlockRegressEntryViewConfigList() {
        var e, r = [],
            o = this.GetRegressEntrySingleConfigByType(1),
            o = (r.push(o), this.GetRegressEntrySingleConfigByType(2)),
            [o, n] = (r.push(o), this.GetRegressRoleEntryConfigTuple()),
            [i] = ModelManager_1.ModelManager.ActivityRegressModel.CheckIfEntryOpen(o);
        let s = !1;
        return void 0 !== n && ([e] = ModelManager_1.ModelManager.ActivityRegressModel.CheckIfEntryOpen(n), s =
            e), (i || s) && (i && r.push(o), !i) && s && r.push(n), r
    }
    GetDoubleDropConfig(e) {
        return RegressDoubleDropByGrade_1.configRegressDoubleDropByGrade.GetConfig(e)
    }
    GetConditionGroup(e) {
        return ConditionGroupById_1.configConditionGroupById.GetConfig(e)
    }
    GetRegressRecommend(e) {
        return RegressRecommendById_1.configRegressRecommendById.GetConfig(e)
    }
    GetAllRegressRecommend() {
        return RegressRecommendAll_1.configRegressRecommendAll.GetConfigList()
    }
    GetRegressRecommendByType(e) {
        return RegressRecommendByType_1.configRegressRecommendByType.GetConfigList(e)
    }
    GetRegressRecommendByGroup(e) {
        return RegressRecommendByActivityGroup_1.configRegressRecommendByActivityGroup.GetConfigList(e)
    }
    GetRegressDisposableReward(e) {
        return RegressDisposableRewardById_1.configRegressDisposableRewardById.GetConfig(e)
    }
    GetGachaRoleDevelopIns(e) {
        return GachaRoleDevelopInsById_1.configGachaRoleDevelopInsById.GetConfig(e)
    }
    GetGachaRoleDevelopInsByRoleId(e) {
        return GachaRoleDevelopInsByRoleId_1.configGachaRoleDevelopInsByRoleId.GetConfigList(e)
    }
    GetGachaRoleDevelopInsByDungeonId(e) {
        return GachaRoleDevelopInsByDungeonDetection_1.configGachaRoleDevelopInsByDungeonDetection.GetConfig(e)
    }
    GetTrialRoleAll() {
        return RegressTrialRoleAll_1.configRegressTrialRoleAll.GetConfigList()
    }
    GetTrialRoleUnlockDesc() {
        var e = new Map;
        for (const o of this.GetTrialRoleAll() ?? []) {
            var r = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionGroupConfig(o.ConditionGroup)
                .HintText;
            e.set(o.TrialRoleGroupId, r)
        }
        return e
    }
}
exports.ActivityRegressConfig = ActivityRegressConfig;
//# sourceMappingURL=ActivityRegressConfig.js.map
