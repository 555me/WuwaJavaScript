"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityTimePointRewardConfig = void 0;
const TimePointRewardActivityByActivityId_1 = require(
        "../../../../../Core/Define/ConfigQuery/TimePointRewardActivityByActivityId"),
    TimePointRewardActivityById_1 = require("../../../../../Core/Define/ConfigQuery/TimePointRewardActivityById"),
    TimePointRewardConfigByActivityId_1 = require(
        "../../../../../Core/Define/ConfigQuery/TimePointRewardConfigByActivityId"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class ActivityTimePointRewardConfig extends ConfigBase_1.ConfigBase {
    GetTimePointRewardById(i) {
        return TimePointRewardActivityById_1.configTimePointRewardActivityById.GetConfig(i)
    }
    GetConfigByActivityId(i) {
        return TimePointRewardConfigByActivityId_1.configTimePointRewardConfigByActivityId.GetConfig(i)
    }
    GetTimePointRewardListByActivityId(i) {
        return TimePointRewardActivityByActivityId_1.configTimePointRewardActivityByActivityId.GetConfigList(i)
    }
}
exports.ActivityTimePointRewardConfig = ActivityTimePointRewardConfig;
//# sourceMappingURL=ActivityTimePointRewardConfig.js.map
