"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorConfig = void 0;
const CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MotorOnlineBuffById_1 = require("../../../../../Core/Define/ConfigQuery/MotorOnlineBuffById"),
    MotorOnlineRoleSkinByRoleSkinId_1 = require(
        "../../../../../Core/Define/ConfigQuery/MotorOnlineRoleSkinByRoleSkinId"),
    OnlineMotorBroadcastByBroadcastGroup_1 = require(
        "../../../../../Core/Define/ConfigQuery/OnlineMotorBroadcastByBroadcastGroup"),
    OnlineMotorBroadcastById_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorBroadcastById"),
    OnlineMotorGlobalTaskById_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorGlobalTaskById"),
    OnlineMotorLevelAll_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorLevelAll"),
    OnlineMotorLevelById_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorLevelById"),
    OnlineMotorLevelByInstId_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorLevelByInstId"),
    OnlineMotorLevelTaskById_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorLevelTaskById"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase"),
    DEFAULT_EXIT_HANDLE_TIME = 300;
class MultiMotorConfig extends ConfigBase_1.ConfigBase {
    GetAllMotorMultiParkourLevel() {
        return OnlineMotorLevelAll_1.configOnlineMotorLevelAll.GetConfigList()
    }
    GetMotorMultiParkourLevelById(e) {
        return OnlineMotorLevelById_1.configOnlineMotorLevelById.GetConfig(e)
    }
    GetMotorMultiParkourLevelByInstId(e) {
        return OnlineMotorLevelByInstId_1.configOnlineMotorLevelByInstId.GetConfig(e)
    }
    GetMotorLevelTaskByTaskId(e) {
        return OnlineMotorLevelTaskById_1.configOnlineMotorLevelTaskById.GetConfig(e)
    }
    GetMotorGlobalTaskByTaskId(e) {
        return OnlineMotorGlobalTaskById_1.configOnlineMotorGlobalTaskById.GetConfig(e)
    }
    GetMotorBroadcastById(e) {
        return OnlineMotorBroadcastById_1.configOnlineMotorBroadcastById.GetConfig(e)
    }
    GetMotorBroadcastByGroup(e) {
        return OnlineMotorBroadcastByBroadcastGroup_1.configOnlineMotorBroadcastByBroadcastGroup.GetConfigList(
            e)
    }
    GetMotorBuffById(e) {
        return MotorOnlineBuffById_1.configMotorOnlineBuffById.GetConfig(e)
    }
    GetMotorOnlineRoleSkinBySkinId(e) {
        return MotorOnlineRoleSkinByRoleSkinId_1.configMotorOnlineRoleSkinByRoleSkinId.GetConfig(e)
    }
    GetHostExitProtectTime() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("MultiMotorHostExitProtectTime") ??
            DEFAULT_EXIT_HANDLE_TIME
    }
}
exports.MultiMotorConfig = MultiMotorConfig;
//# sourceMappingURL=MultiMotorConfig.js.map
