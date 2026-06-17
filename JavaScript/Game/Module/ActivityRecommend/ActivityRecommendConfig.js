"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRecommendConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ActivityRecommendAll_1 = require("../../../Core/Define/ConfigQuery/ActivityRecommendAll"),
    ActivityRecommendById_1 = require("../../../Core/Define/ConfigQuery/ActivityRecommendById"),
    ActivityRecommendCurrentAll_1 = require("../../../Core/Define/ConfigQuery/ActivityRecommendCurrentAll"),
    ActivityRecommendCurrentById_1 = require("../../../Core/Define/ConfigQuery/ActivityRecommendCurrentById"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class ActivityRecommendConfig extends ConfigBase_1.ConfigBase {
    GetRecommend(e) {
        return ActivityRecommendById_1.configActivityRecommendById.GetConfig(e)
    }
    GetAllRecommend() {
        return ActivityRecommendAll_1.configActivityRecommendAll.GetConfigList()
    }
    GetRecommendByType(t) {
        return (ActivityRecommendAll_1.configActivityRecommendAll.GetConfigList() ?? [])
            .filter(e => e.Type === t)
    }
    GetRecommendByGroup(t) {
        return (ActivityRecommendAll_1.configActivityRecommendAll.GetConfigList() ?? [])
            .filter(e => e.ActivityGroup === t)
    }
    GetCurrentGroupId() {
        var e = ActivityRecommendCurrentAll_1.configActivityRecommendCurrentAll.GetConfigList();
        return e && 0 !== e.length ? (1 < e.length && Log_1.Log.CheckError() && Log_1.Log.Error(
            "ActivityRecall", 63, "活动推荐->ActivityRecommendCurrent 出现多条配置，仅取首条", ["count", e.length]), e[
            0].ActivityGroup) : 0
    }
    GetCurrentRecord(e) {
        return ActivityRecommendCurrentById_1.configActivityRecommendCurrentById.GetConfig(e)
    }
}
exports.ActivityRecommendConfig = ActivityRecommendConfig;
//# sourceMappingURL=ActivityRecommendConfig.js.map
