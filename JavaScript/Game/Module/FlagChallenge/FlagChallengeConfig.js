"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    FlagChallengeActivityByActivityId_1 = require("../../../Core/Define/ConfigQuery/FlagChallengeActivityByActivityId"),
    FlagChallengeAreaAll_1 = require("../../../Core/Define/ConfigQuery/FlagChallengeAreaAll"),
    FlagChallengeAreaById_1 = require("../../../Core/Define/ConfigQuery/FlagChallengeAreaById"),
    FlagChallengeAreaByLevelId_1 = require("../../../Core/Define/ConfigQuery/FlagChallengeAreaByLevelId"),
    FlagChallengeLevelById_1 = require("../../../Core/Define/ConfigQuery/FlagChallengeLevelById"),
    FlagChallengeLevelDiffShowAll_1 = require("../../../Core/Define/ConfigQuery/FlagChallengeLevelDiffShowAll"),
    FlagChallengeMonLevelById_1 = require("../../../Core/Define/ConfigQuery/FlagChallengeMonLevelById"),
    FlagChallengeRoleBuffByActivityId_1 = require("../../../Core/Define/ConfigQuery/FlagChallengeRoleBuffByActivityId"),
    FlagChallengeRoleBuffById_1 = require("../../../Core/Define/ConfigQuery/FlagChallengeRoleBuffById"),
    FlagChallengeRoleGrowthByActivityId_1 = require(
        "../../../Core/Define/ConfigQuery/FlagChallengeRoleGrowthByActivityId"),
    FlagChallengeRoleLevelByActivityId_1 = require(
        "../../../Core/Define/ConfigQuery/FlagChallengeRoleLevelByActivityId"),
    FlagChallengeRoleLevelByActivityIdAndLevel_1 = require(
        "../../../Core/Define/ConfigQuery/FlagChallengeRoleLevelByActivityIdAndLevel"),
    FlagChallengeRoleLevelById_1 = require("../../../Core/Define/ConfigQuery/FlagChallengeRoleLevelById"),
    FlagChallengeTaskById_1 = require("../../../Core/Define/ConfigQuery/FlagChallengeTaskById"),
    FlagStrongholdById_1 = require("../../../Core/Define/ConfigQuery/FlagStrongholdById"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase"),
    FlagChallengeDefine_1 = require("./FlagChallengeDefine");
class FlagChallengeConfig extends ConfigBase_1.ConfigBase {
    OnInit() {
        return !0
    }
    OnClear() {
        return !0
    }
    GetActivityConfig(e) {
        var l = FlagChallengeActivityByActivityId_1.configFlagChallengeActivityByActivityId.GetConfig(e);
        return l || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "活动配置为空", ["ActivityId", e]),
            l
    }
    GetTaskConfig(e) {
        var l = FlagChallengeTaskById_1.configFlagChallengeTaskById.GetConfig(e);
        return l || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "任务配置为空", ["Id", e]), l
    }
    GetLevelConfig(e) {
        var l = FlagChallengeLevelById_1.configFlagChallengeLevelById.GetConfig(e);
        return l || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "关卡配置为空", ["Id", e]), l
    }
    GetStrongholdConfig(e) {
        var l = FlagStrongholdById_1.configFlagStrongholdById.GetConfig(e);
        return l || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "据点配置为空", ["Id", e]), l
    }
    GetRoleBuffConfig(e) {
        var l = FlagChallengeRoleBuffById_1.configFlagChallengeRoleBuffById.GetConfig(e);
        return l || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "角色Buff配置为空", ["Id", e]), l
    }
    GetRoleBuffConfigListByActivityId(e) {
        var l = FlagChallengeRoleBuffByActivityId_1.configFlagChallengeRoleBuffByActivityId.GetConfigList(e);
        return l || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "活动角色Buff配置为空", [
            "ActivityId", e
        ]), l
    }
    GetRoleLevelConfig(e) {
        var l = FlagChallengeRoleLevelById_1.configFlagChallengeRoleLevelById.GetConfig(e);
        return l || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "角色等级配置为空", ["Id", e]), l
    }
    GetRoleLevelConfigByActivityIdAndLevel(e, l) {
        var a = FlagChallengeRoleLevelByActivityIdAndLevel_1.configFlagChallengeRoleLevelByActivityIdAndLevel
            .GetConfig(e, l);
        return a || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "角色等级配置为空", ["ActivityId",
            e], ["Level", l]), a
    }
    GetRoleLevelConfigListByActivityId(e) {
        var l = FlagChallengeRoleLevelByActivityId_1.configFlagChallengeRoleLevelByActivityId.GetConfigList(e);
        return l || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "角色等级配置为空", ["ActivityId",
            e]), l
    }
    GetLevelDiffShowConfigList() {
        var e = FlagChallengeLevelDiffShowAll_1.configFlagChallengeLevelDiffShowAll.GetConfigList();
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "插旗等级差表现配置为空"), e
    }
    GetAreaConfig(e) {
        var l = FlagChallengeAreaById_1.configFlagChallengeAreaById.GetConfig(e);
        return l || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "插旗区域配置为空", ["Id", e]), l
    }
    GetAreaConfigList() {
        var e = FlagChallengeAreaAll_1.configFlagChallengeAreaAll.GetConfigList();
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "插旗区域配置为空"), e
    }
    GetAreaConfigListByLevelId(e) {
        e = FlagChallengeAreaByLevelId_1.configFlagChallengeAreaByLevelId.GetConfigList(e);
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "插旗区域配置为空"), e
    }
    GetMonsterLevelConfigById(e) {
        var l = FlagChallengeMonLevelById_1.configFlagChallengeMonLevelById.GetConfig(e);
        return l || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "插旗局内怪物等级配置为空", ["Id", e]), l
    }
    GetRoleGrowthConfigListByActivityId(e) {
        var l = FlagChallengeRoleGrowthByActivityId_1.configFlagChallengeRoleGrowthByActivityId.GetConfigList(
        e);
        return l || Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "插旗局内角色成长配置为空", [
            "ActivityId", e
        ]), l
    }
    GetRewardHelpId() {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("FlagChallengeRewardHelpId");
        return void 0 === e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97,
            "奖励界面帮助ID为空 - FlagChallengeRewardHelpId"), 0) : e
    }
    GetFormationHelpId() {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("FlagChallengeFormationHelpId");
        return void 0 === e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97,
            "编队界面帮助ID为空 - FlagChallengeFormationHelpId"), 0) : e
    }
    GetBuffHelpId() {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("FlagChallengeBuffHelpId");
        return void 0 === e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97,
            "Buff界面帮助ID为空 - FlagChallengeBuffHelpId"), 0) : e
    }
    GetRoleLevelHelpId() {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("FlagChallengeRoleLevelHelpId");
        return void 0 === e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97,
            "界面士气等级帮助ID为空 - FlagChallengeRoleLevelHelpId"), 0) : e
    }
    GetMainViewHelpId() {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("FlagChallengeMainViewHelpId");
        return void 0 === e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97,
            "主界面帮助ID为空 - FlagChallengeMainViewHelpId"), 0) : e
    }
    GetAreaDetailViewHelpId() {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("FlagChallengeAreaDetailViewHelpId");
        return void 0 === e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97,
            "区域详情界面帮助ID为空 - FlagChallengeAreaDetailViewHelpId"), 0) : e
    }
    GetAllAttrAddIdList() {
        var e = CommonParamById_1.configCommonParamById.GetIntArrayConfig("FlagChallengeRoleAttrAddIdList");
        return e || (Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97,
            "属性加成id列表为空 - FlagChallengeRoleAttrAddIdList"), [])
    }
    GetTempExpItemInterval() {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("FlagChallengeTempExpUnitInterval");
        return void 0 === e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97,
                "临时士气间隔配置为空 - FlagChallengeTempExpUnitInterval"), FlagChallengeDefine_1
            .FLAG_CHALLENGE_EXP_ITEM_TWEEN_INTERVA) : e
    }
    GetTempExpCrossLevel() {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("FlagChallengeTempExpCrossLevel");
        return void 0 === e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97,
                "临时士气经验跨级阈值配置为空 - FlagChallengeTempExpCrossLevel"), FlagChallengeDefine_1
            .FLAG_CHALLENGE_EXP_ITEM_CROSS_LEVEL_DIFF) : e
    }
    GetMainViewLevelButtonIcon() {
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("FlagChallengeLevelButtonIcon");
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97,
            "主界面关卡按钮图标路径配置为空 - FlagChallengeLevelButtonIcon"), "") : e
    }
    GetMainViewBuffButtonIcon() {
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("FlagChallengeBuffButtonIcon");
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97,
            "主界面增益按钮图标路径配置为空 - FlagChallengeBuffButtonIcon"), "") : e
    }
    GetMainViewPauseButtonIcon() {
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("FlagChallengePauseButtonIcon");
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97,
            "主界面暂停按钮图标路径配置为空 - FlagChallengePauseButtonIcon"), "") : e
    }
    GetMainViewVideoPath() {
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("FlagChallengeMainViewVideoPath");
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97,
            "主界面视频路径配置为空 - FlagChallengeMainViewVideoPath"), "") : e
    }
    GetViewVideoPathByStyle(e) {
        var l = FlagChallengeDefine_1.flagChallengeStyleVideoPath[e];
        return void 0 === l ? (Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "界面视频路径配置为空", [
            "style", e
        ]), "") : l
    }
    GetBuffShowTime() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("FlagChallengeBuffShowTime") ?? 1
    }
}
exports.FlagChallengeConfig = FlagChallengeConfig;
//# sourceMappingURL=FlagChallengeConfig.js.map
