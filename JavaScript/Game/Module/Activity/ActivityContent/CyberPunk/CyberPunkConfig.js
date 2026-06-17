"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CyberPunkConfig = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    EdgeRunnerById_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerById"),
    EdgeRunnerLordGymByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerLordGymByActivityId"),
    EdgeRunnerLordGymById_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerLordGymById"),
    EdgeRunnerRewardAll_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerRewardAll"),
    EdgeRunnerRewardById_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerRewardById"),
    EdgeRunnerScoreRewardById_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerScoreRewardById"),
    EdgeRunnerTrialByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerTrialByActivityId"),
    EdgeRunnerTrialByCyberPunkActivityId_1 = require(
        "../../../../../Core/Define/ConfigQuery/EdgeRunnerTrialByCyberPunkActivityId"),
    EdgeRunnerTrialById_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerTrialById"),
    EdgeRunnerUnlockAll_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerUnlockAll"),
    EdgeRunnerUnlockById_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerUnlockById"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class CyberPunkConfig extends ConfigBase_1.ConfigBase {
    GetEdgeRunnerUnlockConfigById(e) {
        return EdgeRunnerUnlockById_1.configEdgeRunnerUnlockById.GetConfig(e)
    }
    GetAllEdgeRunnerUnlockConfigList() {
        return EdgeRunnerUnlockAll_1.configEdgeRunnerUnlockAll.GetConfigList() ?? []
    }
    GetEdgeRunnerConfigById(e) {
        return EdgeRunnerById_1.configEdgeRunnerById.GetConfig(e)
    }
    GetEdgeRunnerTrialConfigById(e) {
        return EdgeRunnerTrialById_1.configEdgeRunnerTrialById.GetConfig(e)
    }
    GetEdgeRunnerTrialConfigListByActivityId(e) {
        return EdgeRunnerTrialByActivityId_1.configEdgeRunnerTrialByActivityId.GetConfigList(e) ?? []
    }
    GetEdgeRunnerScoreRewardConfigById(e) {
        return EdgeRunnerScoreRewardById_1.configEdgeRunnerScoreRewardById.GetConfig(e)
    }
    GetEdgeRunnerRewardConfigById(e) {
        return EdgeRunnerRewardById_1.configEdgeRunnerRewardById.GetConfig(e)
    }
    GetAllEdgeRunnerRewardConfigList() {
        return EdgeRunnerRewardAll_1.configEdgeRunnerRewardAll.GetConfigList() ?? []
    }
    GetEdgeRunnerLordGymConfigById(e) {
        return EdgeRunnerLordGymById_1.configEdgeRunnerLordGymById.GetConfig(e)
    }
    GetEdgeRunnerLordGymConfigListByActivityId(e) {
        return EdgeRunnerLordGymByActivityId_1.configEdgeRunnerLordGymByActivityId.GetConfigList(e) ?? []
    }
    GetStageConfig(e) {
        var r = EdgeRunnerLordGymById_1.configEdgeRunnerLordGymById.GetConfig(e);
        if (r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 99, "[AdamSmasherConfig] 找不到关卡配置", ["stageId", e])
    }
    GetStageConfigList(e) {
        return EdgeRunnerLordGymByActivityId_1.configEdgeRunnerLordGymByActivityId.GetConfigList(e)
    }
    GetFirstRewardPreview(e) {
        return this.GetStageConfig(e)
            ?.RewardId ?? 0
    }
    GetTrialRoleListByTrialActivityId(e) {
        return EdgeRunnerTrialByActivityId_1.configEdgeRunnerTrialByActivityId.GetConfigList(e)
    }
    GetTrialRoleListByCyberPunkActivityId(e) {
        return EdgeRunnerTrialByCyberPunkActivityId_1.configEdgeRunnerTrialByCyberPunkActivityId.GetConfigList(
            e)
    }
}
exports.CyberPunkConfig = CyberPunkConfig;
//# sourceMappingURL=CyberPunkConfig.js.map
