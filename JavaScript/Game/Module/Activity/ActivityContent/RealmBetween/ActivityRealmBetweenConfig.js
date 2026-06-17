"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRealmBetweenConfig = void 0;
const RealmBetweenAreaByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/RealmBetweenAreaByActivityId"),
    RealmBetweenAreaById_1 = require("../../../../../Core/Define/ConfigQuery/RealmBetweenAreaById"),
    RealmBetweenChallengeAll_1 = require("../../../../../Core/Define/ConfigQuery/RealmBetweenChallengeAll"),
    RealmBetweenChallengeById_1 = require("../../../../../Core/Define/ConfigQuery/RealmBetweenChallengeById"),
    RealmBetweenConfigByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/RealmBetweenConfigByActivityId"),
    RealmBetweenLevelExpByActivityId_1 = require(
        "../../../../../Core/Define/ConfigQuery/RealmBetweenLevelExpByActivityId"),
    RealmBetweenLevelExpById_1 = require("../../../../../Core/Define/ConfigQuery/RealmBetweenLevelExpById"),
    RealmBetweenPhantomGainByActivityId_1 = require(
        "../../../../../Core/Define/ConfigQuery/RealmBetweenPhantomGainByActivityId"),
    RealmBetweenPhantomGainById_1 = require("../../../../../Core/Define/ConfigQuery/RealmBetweenPhantomGainById"),
    RealmBetweenTaskByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/RealmBetweenTaskByActivityId"),
    RealmBetweenTaskByTaskId_1 = require("../../../../../Core/Define/ConfigQuery/RealmBetweenTaskByTaskId"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class ActivityRealmBetweenConfig extends ConfigBase_1.ConfigBase {
    GetActivityConfig(e) {
        return RealmBetweenConfigByActivityId_1.configRealmBetweenConfigByActivityId.GetConfig(e)
    }
    GetLevelExpConfig(e) {
        return RealmBetweenLevelExpById_1.configRealmBetweenLevelExpById.GetConfig(e)
    }
    GetAllLevelExpConfig(e) {
        return RealmBetweenLevelExpByActivityId_1.configRealmBetweenLevelExpByActivityId.GetConfigList(e) ?? []
    }
    GetRealmBetweenTaskConfig(e) {
        return RealmBetweenTaskByTaskId_1.configRealmBetweenTaskByTaskId.GetConfig(e)
    }
    GetAllRealmBetweenTaskConfig(e) {
        return RealmBetweenTaskByActivityId_1.configRealmBetweenTaskByActivityId.GetConfigList(e) ?? []
    }
    GetAreaConfig(e) {
        return RealmBetweenAreaById_1.configRealmBetweenAreaById.GetConfig(e)
    }
    GetAllAreaConfig(e) {
        return RealmBetweenAreaByActivityId_1.configRealmBetweenAreaByActivityId.GetConfigList(e) ?? []
    }
    GetPhantomConfig(e) {
        return RealmBetweenPhantomGainById_1.configRealmBetweenPhantomGainById.GetConfig(e)
    }
    GetAllPhantomConfig(e) {
        return RealmBetweenPhantomGainByActivityId_1.configRealmBetweenPhantomGainByActivityId.GetConfigList(
            e) ?? []
    }
    GetAllMotorChallengeConfig() {
        return RealmBetweenChallengeAll_1.configRealmBetweenChallengeAll.GetConfigList() ?? []
    }
    GetMotorChallengeConfig(e) {
        return RealmBetweenChallengeById_1.configRealmBetweenChallengeById.GetConfig(e)
    }
}
exports.ActivityRealmBetweenConfig = ActivityRealmBetweenConfig;
//# sourceMappingURL=ActivityRealmBetweenConfig.js.map
